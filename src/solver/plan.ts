/**
 * 献立生成エンジン本体。1日ぶんの LP を日付順に解き、丸めながら確定していく。
 *
 * ## なぜ1日ずつ解くか
 *
 * YALPS は連続 LP のソルバーで、整数変数を持たない。期間全体を1つのモデルにすると
 * (30日 × 4食 × 20品 = 2400変数+スラック) 現実的な時間で解けず、実際に 7日ブロック
 * (196変数・224制約)でもピボット上限に達して `cycled` を返した。そこで
 *
 * 1. 日ごとに、空いている枠とスラックだけの小さな LP を解く(緩和解)。
 * 2. 緩和解の狙いに沿う整数解(枠ごとに1品)を選ぶ(決定的な丸め)。
 * 3. その日を確定し、目標との差を翌日以降の目標に持ち越す。
 *
 * という順で進める。日をまたぐ「帳尻合わせ」(親 Issue §3.3)は、この持ち越し補正が
 * 担う。厳密な大域最適ではなく、端末で数十ミリ秒に収まることを優先した近似である。
 *
 * 再計算は同じ入口で表す。`fixed` に固定したい枠を渡すと、その枠は LP の変数から
 * 外れて栄養だけが与えられ、残りの枠が解き直される。
 */
import { solve, type Constraint, type Model } from 'yalps';

import {
  INGREDIENT_REUSE_BONUS,
  NUTRIENT_WEIGHTS,
  REPEAT_DISCOURAGE,
  REPEAT_WINDOW_DAYS,
  addDays,
  adjustTargets,
  nutritionOf,
  repeatCap,
  subtractNutrition,
  zeroNutrition,
} from './model';
import {
  MEAL_TYPES,
  NUTRIENTS,
  type DayPlan,
  type EngineRecipe,
  type FixedMeal,
  type MealPlan,
  type MealSlot,
  type MealType,
  type NutritionProfile,
  type NutritionTargets,
  type PlanRequest,
} from './types';

/** 入力が前提を満たしていない。呼び出し側の直し方がメッセージに入る。 */
export class PlanInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PlanInputError';
  }
}

/** 目的関数のキー。yalps はこのキーの係数を目的関数として読む。 */
const OBJECTIVE = 'cost';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

interface SlotKey {
  date: string;
  mealType: MealType;
}

const slotKey = ({ date, mealType }: SlotKey) => `${date}:${mealType}`;

/** 献立に置いた1食。反復回数・食材の重なりの計算に使う。 */
interface PlacedMeal extends SlotKey {
  recipe: EngineRecipe;
}

/** その日の候補と、栄養以外の嗜好(反復の抑制・食材の重なり)。 */
interface Candidate {
  recipe: EngineRecipe;
  /** 小さいほど選ばれやすい。LP の係数と同点の判定に同じ値を使う。 */
  preference: number;
}

interface DayInput {
  date: string;
  freeTypes: MealType[];
  /** その日に置けるレシピ。反復上限で弾かれたものは含まない。 */
  candidates: Map<MealType, Candidate[]>;
  target: NutritionTargets;
}

/** 1日ぶん進むたびに呼ばれる。`done` は組み終えた日数、`total` は全日数。 */
export type PlanProgress = (done: number, total: number) => void;

/** JS スレッドを一度空け、描画やタイマーに順番を回す。 */
const yieldToEventLoop = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

/**
 * 28日ぶんの計算は同期で続けると描画を止めるので、1日ごとに `await` で区切る。
 * 結果は同期版と同じで、区切りは計算の順序を変えない。
 */
export async function planMeals(
  request: PlanRequest,
  onProgress?: PlanProgress,
): Promise<MealPlan> {
  const { recipes, profile, startDate, days } = request;
  const mealTypes = request.mealTypes ?? MEAL_TYPES;

  if (!DATE_PATTERN.test(startDate)) {
    throw new PlanInputError(`startDate は YYYY-MM-DD で指定してください: ${startDate}`);
  }
  if (!Number.isInteger(days) || days < 1) {
    throw new PlanInputError(`days は 1 以上の整数で指定してください: ${days}`);
  }
  for (const nutrient of NUTRIENTS) {
    if (!(profile.targets[nutrient] > 0)) {
      throw new PlanInputError(`目標 ${nutrient} は 0 より大きい値にしてください`);
    }
  }

  const warnings: string[] = [];
  const pools = buildPools(recipes, profile, mealTypes);
  const byId = new Map(recipes.map((recipe) => [recipe.id, recipe]));
  const fixedBySlot = indexFixed(
    request.fixed ?? [],
    byId,
    mealTypes,
    profile,
    startDate,
    days,
    warnings,
  );
  const dates = Array.from({ length: days }, (_, index) => addDays(startDate, index));

  const placed: PlacedMeal[] = [];
  const usage = new Map<string, number>();
  const carry = zeroNutrition();
  const dayPlans: DayPlan[] = [];

  for (const [index, date] of dates.entries()) {
    const fixed = mealTypes
      .map((mealType) => fixedBySlot.get(slotKey({ date, mealType })))
      .filter((slot): slot is MealSlot => slot !== undefined);
    const fixedTotals = sumSlots(fixed);
    const freeTypes = mealTypes.filter((mealType) => !fixedBySlot.has(slotKey({ date, mealType })));

    const target = adjustTargets(profile.targets, carry, dates.length - index);
    const candidates = freeTypes.length
      ? pickCandidates({ date, freeTypes, pools, placed, usage })
      : new Map<MealType, Candidate[]>();
    const chosen = freeTypes.length
      ? solveDay({ date, freeTypes, candidates, target }, fixedTotals, profile.targets)
      : [];

    const meals = [...fixed, ...chosen].sort(
      (a, b) => MEAL_TYPES.indexOf(a.mealType) - MEAL_TYPES.indexOf(b.mealType),
    );
    const actual = sumSlots(meals);

    for (const meal of meals) {
      const recipe = meal.recipeId ? byId.get(meal.recipeId) : undefined;
      if (recipe) {
        placed.push({ date, mealType: meal.mealType, recipe });
        usage.set(recipe.id, (usage.get(recipe.id) ?? 0) + 1);
      }
    }
    // 帳尻合わせは補正後の目標ではなく素の日次目標に対して数える。補正は翌日以降に
    // 配る「借金」なので、基準を動かすと借金が消えてしまう。
    for (const nutrient of NUTRIENTS) {
      carry[nutrient] += profile.targets[nutrient] - actual[nutrient];
    }

    dayPlans.push({
      date,
      meals,
      actual,
      target,
      deviation: subtractNutrition(actual, target),
    });
    onProgress?.(index + 1, dates.length);
    await yieldToEventLoop();
  }

  const totalTarget = scaleTargets(profile.targets, days);
  const actual = sumSlots(dayPlans.flatMap((day) => day.meals));

  return {
    days: dayPlans,
    totals: { target: totalTarget, actual, deviation: subtractNutrition(actual, totalTarget) },
    warnings,
  };
}

/** 食タイプごとの、使ってよいレシピ。タグ除外と調理時間の上限をここで落とす。 */
function buildPools(
  recipes: readonly EngineRecipe[],
  profile: NutritionProfile,
  mealTypes: readonly MealType[],
): Map<MealType, EngineRecipe[]> {
  const avoidTags = new Set(profile.avoidTags ?? []);
  const pools = new Map<MealType, EngineRecipe[]>();

  for (const mealType of mealTypes) {
    const pool = recipes.filter(
      (recipe) =>
        recipe.mealType === mealType && !violatesProfile(recipe, profile, avoidTags),
    );
    if (pool.length === 0) {
      throw new PlanInputError(
        `${mealType} に使えるレシピがありません(避けたいタグと調理時間の上限を確認してください)`,
      );
    }
    // 丸めは入力順に依存させない。同じ入力からは同じ献立が出るようにする。
    pools.set(mealType, [...pool].sort((a, b) => a.id.localeCompare(b.id)));
  }
  return pools;
}

/**
 * 固定済みの食事を枠の位置で引けるようにする。入力の矛盾はここで落とす。
 *
 * 固定は利用者の明示的な選択なので、タグ除外や調理時間の上限より優先する。外食の
 * 申告で期間の栄養が大きく動いても、その食事自体を組み替えては意味がない。
 * 条件から外れた固定だけ `warnings` に残し、残りの枠の最適化で帳尻を合わせる。
 */
function indexFixed(
  fixed: readonly FixedMeal[],
  byId: ReadonlyMap<string, EngineRecipe>,
  mealTypes: readonly MealType[],
  profile: NutritionProfile,
  startDate: string,
  days: number,
  warnings: string[],
): Map<string, MealSlot> {
  const avoidTags = new Set(profile.avoidTags ?? []);
  const periodEnd = addDays(startDate, days - 1);
  const indexed = new Map<string, MealSlot>();

  for (const meal of fixed) {
    if (!DATE_PATTERN.test(meal.date) || meal.date < startDate || meal.date > periodEnd) {
      throw new PlanInputError(
        `固定した食事の日付 ${meal.date} が期間 ${startDate}〜${periodEnd} の外です`,
      );
    }
    if (!mealTypes.includes(meal.mealType)) {
      throw new PlanInputError(`${meal.date} の ${meal.mealType} はこの献立の対象外です`);
    }
    const key = slotKey(meal);
    if (indexed.has(key)) {
      throw new PlanInputError(`${meal.date} の ${meal.mealType} が2回固定されています`);
    }

    if ('recipeId' in meal) {
      const recipe = byId.get(meal.recipeId);
      if (!recipe) {
        throw new PlanInputError(`固定したレシピ ${meal.recipeId} がレシピプールにありません`);
      }
      if (violatesProfile(recipe, profile, avoidTags)) {
        warnings.push(
          `${meal.date} の ${meal.mealType} に固定された ${recipe.id} はプロフィールの条件外ですが、指定どおり採用しました`,
        );
      }
      indexed.set(key, {
        date: meal.date,
        mealType: meal.mealType,
        recipeId: recipe.id,
        name: recipe.name,
        nutrition: nutritionOf(recipe),
        fixed: true,
      });
    } else {
      indexed.set(key, {
        date: meal.date,
        mealType: meal.mealType,
        recipeId: null,
        name: meal.label,
        nutrition: { ...meal.nutrition },
        fixed: true,
      });
    }
  }
  return indexed;
}

function violatesProfile(
  recipe: EngineRecipe,
  profile: NutritionProfile,
  avoidTags: ReadonlySet<string>,
): boolean {
  if (recipe.tags.some((tag) => avoidTags.has(tag))) return true;
  return profile.maxPrepMin !== undefined && recipe.prepMin > profile.maxPrepMin;
}

/**
 * その日の候補。反復上限に触れたレシピを外す。
 *
 * 上限は窓の日数から自動で決まる(`repeatCap`)。プールが窓より小さければ上限も
 * 大きくなるので、候補が空になることはない。
 */
function pickCandidates(args: {
  date: string;
  freeTypes: readonly MealType[];
  pools: ReadonlyMap<MealType, EngineRecipe[]>;
  placed: readonly PlacedMeal[];
  usage: ReadonlyMap<string, number>;
}): Map<MealType, Candidate[]> {
  const { date, freeTypes, pools, placed, usage } = args;
  const candidates = new Map<MealType, Candidate[]>();

  for (const mealType of freeTypes) {
    const pool = pools.get(mealType) ?? [];
    const cap = repeatCap(pool.length);
    candidates.set(
      mealType,
      pool
        .filter((recipe) => countInWindow(placed, mealType, recipe.id, date) < cap)
        .map((recipe) => ({
          recipe,
          preference:
            REPEAT_DISCOURAGE * (usage.get(recipe.id) ?? 0) -
            INGREDIENT_REUSE_BONUS * overlapCount(placed, recipe, date),
        })),
    );
  }
  return candidates;
}

/** その日までの窓に入っている、同じ食タイプ・同じレシピの回数。 */
function countInWindow(
  placed: readonly PlacedMeal[],
  mealType: MealType,
  recipeId: string,
  date: string,
  window: number = REPEAT_WINDOW_DAYS,
): number {
  const from = addDays(date, -(window - 1));
  return placed.filter(
    (meal) =>
      meal.mealType === mealType &&
      meal.recipe.id === recipeId &&
      meal.date >= from &&
      meal.date <= date,
  ).length;
}

/** 直近の献立と食材が重なる数。買い物の重複を減らす項の入力。 */
function overlapCount(placed: readonly PlacedMeal[], recipe: EngineRecipe, date: string): number {
  const from = addDays(date, -(REPEAT_WINDOW_DAYS - 1));
  const recent = new Set<string>();
  for (const meal of placed) {
    if (meal.date < from || meal.date > date) continue;
    for (const ingredient of meal.recipe.ingredients) recent.add(ingredient.name);
  }
  return recipe.ingredients.filter((ingredient) => recent.has(ingredient.name)).length;
}

/**
 * その日の空き枠を LP で決めて、丸めた1品ずつを返す。
 *
 * 固定済みの食事は変数にせず、栄養だけを制約の右辺から引く。スラック(`over` /
 * `under`)が常に実行可能なので、目標を満たせない日でも解は返る。
 */
function solveDay(
  day: DayInput,
  fixedTotals: NutritionTargets,
  targets: NutritionTargets,
): MealSlot[] {
  const variables: Record<string, Record<string, number>> = {};
  const constraints: Record<string, Constraint> = {};

  for (const mealType of day.freeTypes) {
    constraints[`slot ${mealType}`] = { equal: 1 };
  }
  for (const nutrient of NUTRIENTS) {
    constraints[`nutrient ${nutrient}`] = { equal: day.target[nutrient] - fixedTotals[nutrient] };
  }

  for (const mealType of day.freeTypes) {
    for (const { recipe, preference } of day.candidates.get(mealType) ?? []) {
      // 反復の抑制と食材の重なりは、その日の履歴だけで決まる定数。LP では
      // レシピ変数の係数になる(- は食材の重なりへの加点)。
      const coefficients: Record<string, number> = {
        [`slot ${mealType}`]: 1,
        [OBJECTIVE]: preference,
      };
      for (const nutrient of NUTRIENTS) coefficients[`nutrient ${nutrient}`] = recipe[nutrient];
      variables[`x ${mealType} ${recipe.id}`] = coefficients;
    }
  }
  for (const nutrient of NUTRIENTS) {
    // 正規化した重み。kcal 1600 とタンパク質 60g を同じ尺度で比べる。
    const weight = NUTRIENT_WEIGHTS[nutrient] / targets[nutrient];
    variables[`over ${nutrient}`] = { [`nutrient ${nutrient}`]: -1, [OBJECTIVE]: weight };
    variables[`under ${nutrient}`] = { [`nutrient ${nutrient}`]: 1, [OBJECTIVE]: weight };
  }

  const model: Model = { direction: 'minimize', objective: OBJECTIVE, constraints, variables };
  const solution = solve(model, { includeZeroVariables: true });

  if (solution.status !== 'optimal') {
    // 1日ぶんの LP はこの規模なら必ず解ける(30日×4食で測って 20ms 程度)。解けない
    // ならモデルの組み立ての不具合なので、献立をでっち上げずに落とす。
    throw new Error(`献立の LP が解けませんでした(status: ${solution.status})`);
  }

  const weights = new Map(solution.variables);
  const chosen = roundDay(
    day,
    (mealType, recipe) => weights.get(`x ${mealType} ${recipe.id}`) ?? 0,
    fixedTotals,
    targets,
  );
  return day.freeTypes.map((mealType, index) => toSlot(day.date, mealType, chosen[index]));
}

/** 1日の整数解を総当たりする組み合わせ数の上限。超えたら枠ごとの候補を絞る。 */
const MAX_COMBINATIONS = 20_000;

/** 重み付き乖離の比較の許容。同点は列挙の順(重み→嗜好→id)で決める。 */
const SCORE_EPSILON = 1e-9;

/**
 * その日の整数解を選ぶ。枠ごとに1品ずつ選び、LP が最小化している栄養の
 * 重み付き乖離を、選んだ組み合わせの上でそのまま最小化する。
 *
 * 枠ごとに緩和重みが最大の1品を取るだけだと、1品ずつは LP の狙いに近くても、
 * 日の栄養合計が狙いからずれる。候補が増えて LP が複数品に重みを配るように
 * なると、このずれが積もって日次目標そのものを押し上げてしまう。
 *
 * 同点は列挙の順で決める。候補は LP の重みが大きい順、次に嗜好項の小さい順、
 * 最後に id 順に並べてあるので、同じ入力からは同じ献立が出る。
 */
function roundDay(
  day: DayInput,
  weightOf: (mealType: MealType, recipe: EngineRecipe) => number,
  fixedTotals: NutritionTargets,
  targets: NutritionTargets,
): EngineRecipe[] {
  const lists = day.freeTypes.map((mealType) =>
    (day.candidates.get(mealType) ?? [])
      .map(({ recipe, preference }) => ({ recipe, preference, weight: weightOf(mealType, recipe) }))
      .sort(
        (a, b) =>
          b.weight - a.weight ||
          a.preference - b.preference ||
          (a.recipe.id < b.recipe.id ? -1 : a.recipe.id > b.recipe.id ? 1 : 0),
      ),
  );

  // 候補の総当たりは枠の数の積で増える。上限を超えるときだけ、LP の重みが大きい順に
  // 枠あたりの候補を絞る。重み0のレシピは LP がその日の狙いに要らないと判断したもの。
  const total = lists.reduce((product, list) => product * list.length, 1);
  const perSlot = Math.max(2, Math.floor(MAX_COMBINATIONS ** (1 / lists.length)));
  const search = total <= MAX_COMBINATIONS ? lists : lists.map((list) => list.slice(0, perSlot));

  const chosen: EngineRecipe[] = [];
  const sum = zeroNutrition();
  let best: EngineRecipe[] = [];
  let bestScore = Number.POSITIVE_INFINITY;

  const walk = (index: number): void => {
    if (index === search.length) {
      let score = 0;
      for (const nutrient of NUTRIENTS) {
        score +=
          (Math.abs(sum[nutrient] + fixedTotals[nutrient] - day.target[nutrient]) *
            NUTRIENT_WEIGHTS[nutrient]) /
          targets[nutrient];
      }
      if (score < bestScore - SCORE_EPSILON) {
        bestScore = score;
        best = [...chosen];
      }
      return;
    }
    for (const { recipe } of search[index]) {
      chosen.push(recipe);
      for (const nutrient of NUTRIENTS) sum[nutrient] += recipe[nutrient];
      walk(index + 1);
      for (const nutrient of NUTRIENTS) sum[nutrient] -= recipe[nutrient];
      chosen.pop();
    }
  };
  walk(0);
  return best;
}

function toSlot(date: string, mealType: MealType, recipe: EngineRecipe): MealSlot {
  return {
    date,
    mealType,
    recipeId: recipe.id,
    name: recipe.name,
    nutrition: nutritionOf(recipe),
    fixed: false,
  };
}

function sumSlots(slots: readonly MealSlot[]): NutritionTargets {
  const total = zeroNutrition();
  for (const slot of slots) {
    for (const nutrient of NUTRIENTS) total[nutrient] += slot.nutrition[nutrient];
  }
  return total;
}

function scaleTargets(targets: NutritionTargets, factor: number): NutritionTargets {
  return {
    kcal: targets.kcal * factor,
    proteinG: targets.proteinG * factor,
    fatG: targets.fatG * factor,
    carbsG: targets.carbsG * factor,
  };
}
