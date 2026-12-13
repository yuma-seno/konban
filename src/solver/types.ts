import type { NutrientAmounts } from '../nutrition/nutrients';

/**
 * 献立生成エンジンの入出力型。
 *
 * このモジュールは React Native に依存しない。レシピは `recipes.db` から読んだ
 * のと同じ形、プロフィールは将来の入力 UI がそのまま満たせる形で受け取る。
 */

/** 1日の食事枠。献立はこの順で並べる。 */
export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'] as const;
export type MealType = (typeof MEAL_TYPES)[number];

/**
 * 最適化する栄養素。
 *
 * 食物繊維と塩分はレシピ側で任意(欠損あり)なので目的関数に入れない。欠損を 0 と
 * みなすと、値のないレシピが有利になってしまう。
 */
export const NUTRIENTS = ['kcal', 'proteinG', 'fatG', 'carbsG'] as const;
export type Nutrient = (typeof NUTRIENTS)[number];

/** 栄養素ごとの量。日次目標にも実測値にも乖離にも使う。 */
export type NutritionTargets = Record<Nutrient, number>;

/** レシピの食材。買い物の重なりは名前の一致で数える。 */
export interface RecipeIngredient {
  name: string;
  g: number;
}

/**
 * エンジンが受け取るレシピ。`src/db/recipes/schema.ts` の行と同じ項目。
 *
 * `nutrients` はビタミン・ミネラル(#135)。エンジンは最適化に使わないが、栄養画面が
 * 同じレシピの束から充足率を出すので、ここに載せて DB からの読み出しを1回で済ませる。
 */
export interface EngineRecipe {
  id: string;
  name: string;
  /** breakfast / lunch / dinner / snack のいずれか。 */
  mealType: string;
  kcal: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  /** 調理時間(分)。 */
  prepMin: number;
  fiberG?: number | null;
  saltG?: number | null;
  /** ビタミン・ミネラル。食塩は `saltG` が持つのでこちらには入らない。 */
  nutrients?: NutrientAmounts;
  tags: readonly string[];
  ingredients: readonly RecipeIngredient[];
}

/** 個人の栄養設定と制約。入力 UI と保存は後続 Issue。 */
export interface NutritionProfile {
  /** 1日あたりの目標。 */
  targets: NutritionTargets;
  /** 避けたい食材・アレルギー。このタグを持つレシピは献立に入れない。 */
  avoidTags?: readonly string[];
  /** 1食の調理時間の上限(分)。省略時は制限なし。 */
  maxPrepMin?: number;
}

/** 期間内の食事をレシピで固定する(ユーザーが選び直した、冷蔵庫の都合など)。 */
export interface FixedRecipeMeal {
  date: string;
  mealType: MealType;
  recipeId: string;
}

/**
 * レシピにない食事を固定する。外食申告(「ラーメン食べた」)はこれで表す。
 * `nutrition` は申告された実測値で、エンジンは残りの枠だけを最適化する。
 */
export interface FixedExternalMeal {
  date: string;
  mealType: MealType;
  nutrition: NutritionTargets;
  /** 表示用の名前。「外食」など。 */
  label: string;
}

export type FixedMeal = FixedRecipeMeal | FixedExternalMeal;

/** 1回の生成・再計算の入力。 */
export interface PlanRequest {
  recipes: readonly EngineRecipe[];
  profile: NutritionProfile;
  /** 期間の初日。`YYYY-MM-DD`。 */
  startDate: string;
  /** 期間の日数。 */
  days: number;
  /** 1日に組む食事。省略時は4食すべて。 */
  mealTypes?: readonly MealType[];
  /**
   * 固定済みの食事。ここに入れた枠は再計算でも動かさず、残りの枠だけを解き直す。
   * 期間外・対象外の食タイプ・未知の recipeId は `PlanInputError`。
   */
  fixed?: readonly FixedMeal[];
}

/** 献立の1枠。 */
export interface MealSlot {
  date: string;
  mealType: MealType;
  /** 外食などレシピにない固定食は null。 */
  recipeId: string | null;
  name: string;
  nutrition: NutritionTargets;
  fixed: boolean;
}

/** 1日ぶんの献立と、その日の栄養。 */
export interface DayPlan {
  date: string;
  meals: MealSlot[];
  /** その日の食事の合計。 */
  actual: NutritionTargets;
  /** 持ち越し補正を入れた、その日の目標。 */
  target: NutritionTargets;
  /** `actual - target`。 */
  deviation: NutritionTargets;
}

/** 生成結果。 */
export interface MealPlan {
  days: DayPlan[];
  /** 期間合計。`target` は profile の日次目標 × 日数(補正の影響を受けない)。 */
  totals: {
    target: NutritionTargets;
    actual: NutritionTargets;
    deviation: NutritionTargets;
  };
  /**
   * 利用者に伝えるべき点。いまは「固定した食事がプロフィールの条件外」だけ。
   * 空なら通常どおり。
   */
  warnings: string[];
}
