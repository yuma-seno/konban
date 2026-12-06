/**
 * 保存してあるデータから、献立生成エンジンの入力(`PlanRequest`)を組み立てる。
 *
 * 画面もリカバリーも、エンジンを呼ぶ前にここを通す。プロフィールの変換
 * (`toNutritionProfile`)と固定の組み立てを1か所に集めておくと、避けたいタグや
 * 調理時間の上限が抜けたまま生成されることがない。
 */
import {
  MEAL_TYPES,
  type EngineRecipe,
  type FixedExternalMeal,
  type FixedMeal,
  type FixedRecipeMeal,
  type MealType,
  type PlanRequest,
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
  /**
   * 利用者が選び直した枠と、選んだレシピ。申告日より後の枠もここに入れて渡す。
   *
   * 保存はしない(`app.db` のスキーマは選び直しを持たない)ので、呼び出し側が毎回
   * 渡す。同じ枠に申告があれば、実際に食べた申告のほうを採る。
   */
  selections?: readonly FixedRecipeMeal[];
}

/**
 * 既存の献立に申告を足して、再計算用の入力を組み立てる(親 Issue §3.3)。
 *
 * 期間は保存してある献立のまま(開始日と日数)にする。期間全体を渡すのは、固定した
 * 日々の過不足をエンジンが翌日以降へ持ち越すため。期間を「明日から」に縮めると、
 * 今日までの帳尻が消えて、申告した分がどこにも効かなくなる。
 *
 * 固定するのは「最後に申告した日まで」の食事、申告そのもの、利用者が選び直した枠。
 * そこまでは済んだこととして動かさず、その日より後の日を解き直す。申告が空なら
 * 選び直した枠だけを固定して、同じ期間を最初から組み直す。
 *
 * 1日に組む食タイプは保存してある献立から引き継ぐ。渡さないとエンジンの既定(4食)に
 * なり、3食で組んだ献立が申告のたびに4食へ増える。
 */
export function buildRecoveryPlanRequest(input: RecoveryPlanRequestInput): PlanRequest {
  const { recipes, plan, declarations, selections = [] } = input;
  const lastDeclaredDate = declarations.reduce(
    (latest, declaration) => (declaration.date > latest ? declaration.date : latest),
    '',
  );
  const knownRecipes = new Set(recipes.map((recipe) => recipe.id));

  // 同じ枠を2回固定するとエンジンは `PlanInputError` で落ちる。1枠に1つだけ残す。
  // 実際に食べた申告 > 選び直し > 保存してある食事、の順で優先する。
  const chosen = new Map<string, FixedMeal>();
  for (const selection of selections) chosen.set(slotKey(selection), selection);
  for (const declaration of declarations) chosen.set(slotKey(declaration), declaration);

  const eaten = plan.slots
    .filter((slot) => slot.date <= lastDeclaredDate && !chosen.has(slotKey(slot)))
    .map((slot) => toFixedMeal(slot, knownRecipes));
  const fixed: FixedMeal[] = [...eaten, ...chosen.values()];

  const mealTypes = carriedMealTypes(plan.slots, declarations);

  return {
    recipes,
    profile: toNutritionProfile(input.profile),
    startDate: plan.startDate,
    days: plan.days,
    ...(mealTypes === undefined ? {} : { mealTypes }),
    fixed,
  };
}

/**
 * 組み直しでも同じ食タイプで組むために、保存してある献立から食タイプを拾う。
 *
 * エンジンに渡せる `mealTypes` は期間共通の1本なので、日によって食タイプが違う献立は
 * すべての日の和集合を採る。積集合にすると、ある日だけにある食タイプ——そこに載って
 * いる済んだ食事や申告——が対象外になり、`PlanInputError` で落ちる。
 *
 * 申告の食タイプも足す。3食の献立に「間食を食べた」と申告できるようにするため。
 * 献立に1枠もないときは、引き継ぐものが無いので既定(4食)に任せる。
 */
function carriedMealTypes(
  slots: readonly StoredMealSlot[],
  declarations: readonly FixedExternalMeal[],
): MealType[] | undefined {
  const carried = new Set<MealType>([
    ...slots.map((slot) => slot.mealType),
    ...declarations.map((declaration) => declaration.mealType),
  ]);
  if (carried.size === 0) return undefined;
  return MEAL_TYPES.filter((mealType) => carried.has(mealType));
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
