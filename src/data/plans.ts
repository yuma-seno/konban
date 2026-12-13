/**
 * 献立の読み書き(決定文書 §1・§2)。
 *
 * `MealPlan`(ソルバーの出力)を文書の1食ずつに開いて持ち、読み出しで `MealSlot` に
 * 戻す。日ごとの `target`(持ち越し補正つき)や `warnings` は解き直しで決まる値なので
 * 保存しない。保存するのは「どの日に何を食べるか」と栄養だけで、再計算の入力
 * (`buildRecoveryPlanRequest`)はそこから組み立てる。
 *
 * 画面の形(`StoredPlan` は1食を平らな `slots` で持つ)と文書の形(`SavedPlan` は
 * `meals`)の変換は、このファイルの `toSavedPlan` / `toStoredPlan` の2つだけ。
 */
import { MEAL_TYPES, type MealPlan, type MealSlot } from '../solver/types';
import type { AppData } from './app';
import type { SavedMeal, SavedPlan } from './document';

/** 保存した献立のメタデータ。 */
export interface PlanSummary {
  id: string;
  profileId: string;
  /** 期間の初日。`YYYY-MM-DD`。 */
  startDate: string;
  /** 期間の日数。 */
  days: number;
  createdAt: string;
}

/**
 * 保存から読み出した1食。`label` は外食などの申告名で、レシピの食事は null。
 * 申告だったことが `recipeId`(null)だけでなく申告した名前でも分かる。
 */
export interface StoredMealSlot extends MealSlot {
  label: string | null;
}

/** 読み出した献立。 */
export interface StoredPlan extends PlanSummary {
  /** 日付順、同じ日は食タイプの順(`MEAL_TYPES`)。 */
  slots: StoredMealSlot[];
}

export interface SavePlanInput {
  profileId: string;
  plan: MealPlan;
}

/**
 * 献立を保存し、その id を返す。
 *
 * 同じプロフィール・開始日・日数の献立は1つだけ持つ。申告による再計算
 * (親 Issue §3.3)は同じ期間を組み直した結果なので、保存のたびに献立が増えると
 * 一覧が同じ期間の写しで埋まる。既にその期間の献立があれば1食ずつを差し替え、
 * id は変えない(画面が開いている献立を見失わない)。
 */
export async function savePlan(data: AppData, input: SavePlanInput): Promise<string> {
  const dates = input.plan.days.map((day) => day.date);
  const startDate = dates[0];
  if (startDate === undefined) {
    throw new Error('日数のない献立は保存できません(plan.days が空です)');
  }

  const saved = await plansOf(data);
  const existing = saved.find(
    (plan) =>
      plan.profileId === input.profileId &&
      plan.startDate === startDate &&
      plan.days === dates.length,
  );
  const plan: SavedPlan = {
    id: existing?.id ?? data.newId(),
    profileId: input.profileId,
    startDate,
    days: dates.length,
    // 期間を組み直しても、献立が増えたわけではない。作った時刻は変えない。
    createdAt: existing?.createdAt ?? data.now(),
    meals: input.plan.days.flatMap((day) => day.meals).map(toSavedMeal),
  };

  await data.write('plans', {
    plans:
      existing === undefined
        ? [...saved, plan]
        : saved.map((candidate) => (candidate.id === plan.id ? plan : candidate)),
  });
  return plan.id;
}

/** 献立のメタデータを、期間の新しい順に返す。 */
export async function listPlans(data: AppData, profileId: string): Promise<PlanSummary[]> {
  const saved = await plansOf(data);
  return saved
    .filter((plan) => plan.profileId === profileId)
    .map(toSummary)
    .sort(
      (a, b) =>
        (a.startDate < b.startDate ? 1 : a.startDate > b.startDate ? -1 : 0) ||
        (a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0),
    );
}

/**
 * そのプロフィールの、いちばん新しい期間の献立。まだ作っていなければ null。
 *
 * 買い物リストはこれを使う。家族ぶんの献立から新しいものを選ぶと、切り替えた相手では
 * ない人の献立でリストを作ってしまう。
 */
export async function loadLatestPlan(
  data: AppData,
  profileId: string,
): Promise<StoredPlan | null> {
  const [latest] = await listPlans(data, profileId);
  return latest === undefined ? null : loadPlan(data, latest.id);
}

/** 1件読み出す。見つからなければ null。 */
export async function loadPlan(data: AppData, planId: string): Promise<StoredPlan | null> {
  const saved = (await plansOf(data)).find((plan) => plan.id === planId);
  return saved === undefined ? null : toStoredPlan(saved);
}

async function plansOf(data: AppData): Promise<SavedPlan[]> {
  return (await data.read()).sections.plans.value.plans;
}

function toSummary(plan: SavedPlan): PlanSummary {
  return {
    id: plan.id,
    profileId: plan.profileId,
    startDate: plan.startDate,
    days: plan.days,
    createdAt: plan.createdAt,
  };
}

/**
 * 1食を保存する形にする。レシピにない食事(外食の申告)は `label` に表示名を入れ、
 * 読み出したときに申告だったことが分かるようにする。
 */
function toSavedMeal(slot: MealSlot): SavedMeal {
  return { ...slot, label: slot.recipeId === null ? slot.name : null };
}

function toStoredPlan(plan: SavedPlan): StoredPlan {
  // 食タイプの並びは `MEAL_TYPES` で決める。文字列順は breakfast / dinner / lunch /
  // snack になり、食の順にならない。
  const slots = plan.meals
    .map(toStoredMeal)
    .sort(
      (a, b) =>
        (a.date < b.date ? -1 : a.date > b.date ? 1 : 0) ||
        MEAL_TYPES.indexOf(a.mealType) - MEAL_TYPES.indexOf(b.mealType),
    );
  return { ...toSummary(plan), slots };
}

function toStoredMeal(meal: SavedMeal): StoredMealSlot {
  return {
    date: meal.date,
    mealType: meal.mealType,
    recipeId: meal.recipeId,
    name: meal.name,
    label: meal.label,
    nutrition: { ...meal.nutrition },
    fixed: meal.fixed,
  };
}
