/**
 * 保存してあるデータから、献立生成エンジンの入力(`PlanRequest`)を組み立てる。
 *
 * 画面もリカバリーも、エンジンを呼ぶ前にここを通す。プロフィールの変換
 * (`toNutritionProfile`)と固定の組み立てを1か所に集めておくと、避けたいタグや
 * 調理時間の上限が抜けたまま生成されることがない。
 */
import type {
  EngineRecipe,
  FixedExternalMeal,
  FixedMeal,
  MealType,
  PlanRequest,
} from '../../solver/types';
import type { StoredMealSlot, StoredPlan } from './plans';
import { toNutritionProfile, type StoredProfile } from './profiles';

/** 新しく献立を組むときの入力。 */
export interface NewPlanRequestInput {
  /** `recipes.db` から読んだレシピプール。 */
  recipes: readonly EngineRecipe[];
  profile: StoredProfile;
  /** 期間の初日。`YYYY-MM-DD`。 */
  startDate: string;
  days: number;
  /** 1日に組む食事。省略時は4食すべて。 */
  mealTypes?: readonly MealType[];
}

/** レシピプールとプロフィールから、新規生成の入力を組み立てる。 */
export function buildPlanRequest(input: NewPlanRequestInput): PlanRequest {
  return {
    recipes: input.recipes,
    profile: toNutritionProfile(input.profile),
    startDate: input.startDate,
    days: input.days,
    ...(input.mealTypes === undefined ? {} : { mealTypes: input.mealTypes }),
  };
}

/** 保存してある献立に、新しい申告を足して組み直すときの入力。 */
export interface RecoveryPlanRequestInput {
  recipes: readonly EngineRecipe[];
  profile: StoredProfile;
  /** いま画面に出ている献立。 */
  plan: StoredPlan;
  /** 利用者が1タップで申告した食事(「ラーメン食べた」「飲み会だった」)。 */
  declarations: readonly FixedExternalMeal[];
}

/**
 * 既存の献立に申告を足して、再計算用の入力を組み立てる(親 Issue §3.3)。
 *
 * 期間は保存してある献立のまま(開始日と日数)にする。期間全体を渡すのは、固定した
 * 日々の過不足をエンジンが翌日以降へ持ち越すため。期間を「明日から」に縮めると、
 * 今日までの帳尻が消えて、申告した分がどこにも効かなくなる。
 *
 * 固定するのは「最後に申告した日まで」の食事と、申告そのもの。そこまでは済んだ
 * こととして動かさず、その日より後の日を解き直す。申告が空なら何も固定せず、
 * 同じ期間を最初から組み直す。
 */
export function buildRecoveryPlanRequest(input: RecoveryPlanRequestInput): PlanRequest {
  const { recipes, plan, declarations } = input;
  const lastDeclaredDate = declarations.reduce(
    (latest, declaration) => (declaration.date > latest ? declaration.date : latest),
    '',
  );
  const declared = new Set(declarations.map(slotKey));
  const knownRecipes = new Set(recipes.map((recipe) => recipe.id));

  const fixed: FixedMeal[] = [];
  for (const slot of plan.slots) {
    if (slot.date > lastDeclaredDate) continue;
    // 同じ枠に申告があれば、そちらがその枠の食事になる。
    if (!declared.has(slotKey(slot))) fixed.push(toFixedMeal(slot, knownRecipes));
  }
  fixed.push(...declarations);

  return {
    recipes,
    profile: toNutritionProfile(input.profile),
    startDate: plan.startDate,
    days: plan.days,
    fixed,
  };
}

function slotKey(slot: { date: string; mealType: MealType }): string {
  return `${slot.date}:${slot.mealType}`;
}

/**
 * 保存してある1食を、再計算で動かさない食事にする。
 *
 * レシピがプールに残っていればレシピで固定する。残っていない場合(アプリの更新で
 * `recipes.db` の版が上がり、そのレシピが消えた)は、保存してある栄養と名前で
 * 外食と同じ扱いにする。済んだ食事の栄養だけが要るので、レシピの同一性は失っても
 * 再計算は成り立つ。レシピIDを渡してしまうとエンジンは `PlanInputError` で落ちる。
 */
function toFixedMeal(slot: StoredMealSlot, knownRecipes: ReadonlySet<string>): FixedMeal {
  if (slot.recipeId !== null && knownRecipes.has(slot.recipeId)) {
    return { date: slot.date, mealType: slot.mealType, recipeId: slot.recipeId };
  }
  return {
    date: slot.date,
    mealType: slot.mealType,
    nutrition: { ...slot.nutrition },
    label: slot.label ?? slot.name,
  };
}
