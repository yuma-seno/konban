/**
 * 献立画面が開ける献立を用意する(親 Issue §3.2 の初回生成)。
 *
 * 表示できる献立があるかどうかは「今日が期間に入っているか」で決める。期間を過ぎた
 * 献立は残っていても今日の献立ではないので、今日から組み直して保存する。組む道は
 * `buildPlanRequest` → `planMeals` → `savePlan` の1本で、申告からの再計算(§3.3)も
 * 同じ `savePlan` を同じ期間に対して通る。
 */
import { addDays } from '../solver/model';
import { planMeals, type PlanProgress } from '../solver/plan';
import type { EngineRecipe } from '../solver/types';
import type { AppData } from '../data/app';
import { listPlans, loadPlan, savePlan, type PlanSummary, type StoredPlan } from '../data/plans';
import type { StoredProfile } from '../data/profiles';
import { buildPlanRequest } from '../db/app/planRequest';

/**
 * 初回に組む期間(日)。
 *
 * 月間の帳尻合わせが効く長さで、画面のカレンダーが4週で収まる。4週ちょうどにすると
 * 週の途中で終わらないので、月間俯瞰が「欠けた月」に見えない。
 */
export const DEFAULT_PLAN_DAYS = 28;

export interface EnsurePlanInput {
  data: AppData;
  /** `recipes.db` から読んだレシピプール。 */
  recipes: readonly EngineRecipe[];
  profile: StoredProfile;
  /** 今日。`YYYY-MM-DD`。 */
  today: string;
  /** 期間の日数。省略時は `DEFAULT_PLAN_DAYS`。 */
  days?: number;
}

export interface EnsuredPlan {
  plan: StoredPlan;
  /**
   * いま組んだときの注意書き(プロフィールの条件外の固定)。
   *
   * 保存しない値なので、保存済みの献立を開いたときは空になる。初回生成では固定が
   * 無いので、実際にも空になる。
   */
  warnings: string[];
}

/** 今日を含む献立があれば読み出し、無ければ今日から組んで保存する。 */
export async function ensurePlanForDate(input: EnsurePlanInput): Promise<EnsuredPlan> {
  const existing = findPlanForDate(await listPlans(input.data, input.profile.id), input.today);
  if (existing) {
    const plan = await loadPlan(input.data, existing.id);
    if (plan) return { plan, warnings: [] };
  }

  return generateAndSavePlan(input);
}

/**
 * 今日から組んで保存し、読み出す。同じ期間の献立があれば差し替わる(`savePlan`)。
 * `onProgress` には組み終えた日数が1日ごとに届く。
 */
export async function generateAndSavePlan(
  input: EnsurePlanInput,
  onProgress?: PlanProgress,
): Promise<EnsuredPlan> {
  const days = input.days ?? DEFAULT_PLAN_DAYS;
  const generated = await planMeals(
    buildPlanRequest({
      recipes: input.recipes,
      profile: input.profile,
      startDate: input.today,
      days,
    }),
    onProgress,
  );
  const planId = await savePlan(input.data, { profileId: input.profile.id, plan: generated });
  const plan = await loadPlan(input.data, planId);
  if (!plan) throw new Error('保存した献立を読み出せませんでした');
  return { plan, warnings: generated.warnings };
}

/** その日を含む献立。無ければ null。同じ日を含むものが複数あれば、開始日の新しいもの。 */
export function findPlanForDate(
  plans: readonly PlanSummary[],
  date: string,
): PlanSummary | null {
  return (
    plans.find(
      (plan) => plan.startDate <= date && date <= addDays(plan.startDate, plan.days - 1),
    ) ?? null
  );
}

/**
 * 端末の今日(`YYYY-MM-DD`)。
 *
 * `planMeals` の `startDate` は端末の見ている日付で決める。UTC に寄せると、日本では
 * 朝9時まで前日が「今日」になり、起動した日が月間俯瞰に出てこない。
 */
export function todayDate(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}
