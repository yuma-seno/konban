/**
 * 申告の導線(親 Issue §3.3)。検索で選んだ食べものとレシピの選び直しを、再計算と保存に
 * つなぐ。
 *
 * 画面はここだけを通して献立を組み直す。`buildRecoveryPlanRequest` → `planMeals` →
 * `savePlan` の3手を画面ごとに書くと、片方の画面だけが選び直しを渡し忘れ、申告の
 * たびに選び直しが解き直しへ戻る。再計算に何を渡すかの決め方もここに1か所だけ置く。
 */
import type { AppData } from '../data/app';
import { loadPlan, savePlan, type StoredPlan } from '../data/plans';
import type { StoredProfile } from '../data/profiles';
import { buildRecoveryPlanRequest } from '../db/app/planRequest';
import { planMeals, type PlanProgress } from '../solver/plan';
import type {
  EngineRecipe,
  FixedExternalMeal,
  FixedRecipeMeal,
  MealType,
} from '../solver/types';
import type { Food } from './foods';
import { formatMealType } from './view';

/** 申告の経路。献立の枠を置き換えるか、間食として足すか。 */
export type DeclarePath = 'replace' | 'add';

/** 検索欄の下にずっと置く一文。どの食べものを選んでも申告は成り立つ。 */
export const DECLARE_HELP = '近いもので大丈夫。だいたいで足ります。';

/**
 * 経路から、申告を置く枠を決める。
 *
 * 「献立と違うものを食べた」は開いた枠の代わりなので、その枠の食タイプに入れる。
 * 「献立にないものを追加で食べた」は献立の枠に居ないので、間食の枠に入れる
 * (`ensurePlanForDate` は4食で組むので、どの日にも間食の枠がある)。
 */
/**
 * 申告を入れる枠。「追加で食べた」は間食の枠へ入れる。
 *
 * 枠は日付と食タイプで1つしかないので、追加は「その日の間食を置き換える」形になる。
 * 献立に間食が組んであった場合、その分は献立から消える(申告したものだけが残る)。
 * 追加を「足す」形にするには、1つの枠に複数の食べものを入れる必要があり、DB の形から
 * 変えることになる。いまは置き換えで通す。画面も「間食と置き換わります」と書いて、
 * 記録が間食を置き換えることを先に伝える。
 */
export function declareTarget(
  path: DeclarePath,
  mealType: MealType,
): { mealType: MealType; label: string } {
  if (path === 'add') return { mealType: 'snack', label: formatMealType('snack') };
  return { mealType, label: formatMealType(mealType) };
}

/** 検索で選んだ食べものを、その枠の固定の食事にする。 */
export function declarationFrom(input: {
  food: Pick<Food, 'name' | 'nutrition'>;
  date: string;
  mealType: MealType;
}): FixedExternalMeal {
  return {
    date: input.date,
    mealType: input.mealType,
    nutrition: { ...input.food.nutrition },
    label: input.food.name,
  };
}

/** 記録したあと、1日詳細の帯に出す1行目。 */
export function recordedMessage(path: DeclarePath, mealType: MealType): string {
  return `${declareTarget(path, mealType).label}を記録しました`;
}

/** 組み直したときに帯へ添える2行。買い物の済んだ分に触れないことを伝える。 */
export const RECOMPUTED_LINES = ['献立を組み直しました。', '買い物が済んだ分は、そのまま使います。'];

/**
 * 選び直しの候補。その食タイプのレシピだけを、プールの並びで返す。
 *
 * プロフィールの条件(避けたいタグ・調理時間の上限)では絞らない。絞ると、条件から
 * 外れるレシピを選びたい利用者には「候補が無い」ことしか伝わらない。選んだあとに
 * 条件外なら、エンジンが `warnings` に残すので、画面はそれを淡く出せばよい。
 */
export function replaceableRecipes(
  recipes: readonly EngineRecipe[],
  mealType: MealType,
): EngineRecipe[] {
  return recipes.filter((recipe) => recipe.mealType === mealType);
}

/** 保存してある献立が「動かさない」と記録している枠。 */
export interface CarriedFixed {
  declarations: FixedExternalMeal[];
  selections: FixedRecipeMeal[];
}

/**
 * 保存してある献立から、再計算に引き継ぐ固定を拾う。
 *
 * `app.db` のスキーマは選び直しの列を持たないが、`savePlan` は1食ずつを `fixed` ごと
 * 保存する。だから選び直した枠も申告した枠も、次の再計算の入力にそのまま戻せる。
 * 拾わずに今回の申告だけを渡すと、申告の無い期間では固定が1つも無くなり、2回目の
 * 再計算で選び直しが解き直しに戻る。
 *
 * レシピプールから消えた枠は選び直しとして戻さない。`FixedRecipeMeal` はレシピIDを
 * エンジンが引くので、戻すと `PlanInputError` になり、申告そのものが通らなくなる。
 * 済んだ食事なら `buildRecoveryPlanRequest` が栄養と名前で固定するので、表示も
 * 栄養も残る。
 */
export function carriedFixed(plan: StoredPlan, recipes: readonly EngineRecipe[]): CarriedFixed {
  const known = new Set(recipes.map((recipe) => recipe.id));
  const declarations: FixedExternalMeal[] = [];
  const selections: FixedRecipeMeal[] = [];

  for (const slot of plan.slots) {
    if (!slot.fixed) continue;
    if (slot.recipeId === null) {
      declarations.push({
        date: slot.date,
        mealType: slot.mealType,
        nutrition: { ...slot.nutrition },
        label: slot.label ?? slot.name,
      });
    } else if (known.has(slot.recipeId)) {
      selections.push({ date: slot.date, mealType: slot.mealType, recipeId: slot.recipeId });
    }
  }

  return { declarations, selections };
}

export interface RecomputeInput {
  data: AppData;
  /** `recipes.db` から読んだレシピプール。 */
  recipes: readonly EngineRecipe[];
  profile: StoredProfile;
  /** いま画面に出ている献立。 */
  plan: StoredPlan;
  /** この操作で申告した食事。 */
  declarations?: readonly FixedExternalMeal[];
  /** この操作で選び直した枠。 */
  selections?: readonly FixedRecipeMeal[];
  /** 組み直しの進み具合(組み終えた日数)。作り直し中の画面が使う。 */
  onProgress?: PlanProgress;
}

export interface RecomputedPlan {
  /** 保存して読み出した、差し替え後の献立。 */
  plan: StoredPlan;
  /** 組み直したときの注意書き(プロフィールの条件外の固定)。 */
  warnings: string[];
}

/**
 * 申告・選び直しを受けて、同じ期間を組み直し、保存して読み出す。
 *
 * 保存してある献立が記録している固定を毎回引き継ぐので、再計算を何度続けても選び直しは
 * 解き直しに戻らない。この操作で選んだ枠は、引き継いだ固定より優先する(前に申告した枠を
 * 選び直したとき、残った申告が勝って選んだレシピが黙って消えるのを避ける)。
 *
 * 入力が前提を満たさないときは `planMeals` の `PlanInputError` をそのまま投げる。
 * 保存は組み直しが通ってからなので、そこで止まったときは何も書かれず、画面に出ている
 * 献立は前のまま残る。
 */
export async function recomputeAndSave(input: RecomputeInput): Promise<RecomputedPlan> {
  const carried = carriedFixed(input.plan, input.recipes);
  const declared = input.declarations ?? [];
  const selected = input.selections ?? [];
  // この操作が選んだ枠は、保存してある献立の記録より優先する。
  const replaced = new Set([...declared, ...selected].map(slotKey));
  const keepCarried = <T extends { date: string; mealType: MealType }>(items: readonly T[]) =>
    items.filter((item) => !replaced.has(slotKey(item)));

  const plan = await planMeals(
    buildRecoveryPlanRequest({
      recipes: input.recipes,
      profile: input.profile,
      plan: input.plan,
      declarations: [...keepCarried(carried.declarations), ...declared],
      selections: [...keepCarried(carried.selections), ...selected],
    }),
    input.onProgress,
  );

  const planId = await savePlan(input.data, { profileId: input.profile.id, plan });
  const stored = await loadPlan(input.data, planId);
  if (!stored) throw new Error('保存した献立を読み出せませんでした');
  return { plan: stored, warnings: plan.warnings };
}

/**
 * 組み直しに失敗したときの、画面に出す案内。
 *
 * エンジンのメッセージは枠の名前とレシピIDで書いてある。そのまま出すと「何を選び直せば
 * よいか」ではなく「何かが壊れた」と読めるので、まず献立が無事であることを伝え、理由は
 * 添えるだけにする。
 */
export function recoveryMessage(error: unknown): string {
  const detail = error instanceof Error ? error.message : String(error);
  return `組み直せませんでした。献立は前のままです。もう一度選び直せます。(${detail})`;
}

function slotKey(slot: { date: string; mealType: MealType }): string {
  return `${slot.date}:${slot.mealType}`;
}
