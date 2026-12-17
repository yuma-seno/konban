/**
 * プロフィール保存 → 献立生成 → 申告 → 再計算 → 買い物リストの一連
 * (親 Issue §3.1〜§3.4)。
 *
 * 画面はそれぞれ別の PR で入ったが、画面が繋いでいるのは関数の鎖でしかない。鎖の
 * どこか1か所で引数が食い違えば、画面を触るまで気づけない。ここでは画面を通さず、
 * 鎖そのものをプロフィールの保存から買い物リストまで一続きに通す。
 *
 * レシピは同梱の `recipes.db`(52品)ではなく、このファイルの fixture を渡す。実 DB は
 * 品数が多く、どのレシピが選ばれるかで献立が変わるため、「この条件のレシピは出ない」
 * 「この申告はこの枠に入る」を名指しで確かめられない。fixture なら仕込める。
 */
import { describe, expect, it } from 'vitest';

import { buildPlanRequest, buildRecoveryPlanRequest } from '../db/app/planRequest';
import { loadPlan, savePlan, type StoredMealSlot, type StoredPlan } from '../data/plans';
import { loadProfile, saveProfile, type ProfileInput } from '../data/profiles';
import { openTestAppData } from '../data/testing';
import { buildShoppingList, type ShoppingListItem, type ShoppingRange } from '../shopping/list';
import { addDays } from '../solver/model';
import { planMeals } from '../solver/plan';
import type {
  EngineRecipe,
  FixedRecipeMeal,
  MealPlan,
  MealSlot,
  MealType,
} from '../solver/types';
import { declarationFrom, recomputeAndSave } from './declare';
import { FOODS } from './foods';

/** 1日に組む食。間食は買い物リストの重複集計に効かないので3食で足りる。 */
const MEALS: readonly MealType[] = ['breakfast', 'lunch', 'dinner'];

/** 期間の初日(月曜)と日数。 */
const START = '2026-01-05';
const DAYS = 7;

/** 想定利用者(ボディメイク層)の1日ぶんの目安。卵を避け、調理は20分まで。 */
const MAX_PREP_MIN = 20;
const PROFILE: ProfileInput = {
  name: 'ゆうま',
  targets: { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 },
  avoidTags: ['卵'],
  maxPrepMin: MAX_PREP_MIN,
};

/**
 * レシピの fixture。
 *
 * 8品のうち2品は、プロフィールの条件で献立から落ちるようにしてある
 * (`b-toast` は卵、`d-curry` は調理25分)。落ちることを確かめたいので、どちらも
 * その食タイプの他の品と栄養が近い。
 */
const RECIPES: readonly EngineRecipe[] = [
  {
    id: 'b-oat',
    name: 'オートミールとヨーグルト',
    mealType: 'breakfast',
    prepMin: 5,
    kcal: 350,
    proteinG: 18,
    fatG: 8,
    carbsG: 50,
    tags: ['乳製品', '洋食'],
    ingredients: [
      { name: 'オートミール', g: 40 },
      { name: 'ヨーグルト', g: 100 },
    ],
  },
  {
    id: 'b-rice',
    name: '納豆ごはんと味噌汁',
    mealType: 'breakfast',
    prepMin: 8,
    kcal: 450,
    proteinG: 20,
    fatG: 8,
    carbsG: 70,
    tags: ['大豆', '和食'],
    ingredients: [
      { name: '白米', g: 150 },
      { name: '納豆', g: 40 },
      { name: '味噌', g: 15 },
    ],
  },
  {
    id: 'b-toast',
    name: '卵トースト',
    mealType: 'breakfast',
    prepMin: 10,
    kcal: 400,
    proteinG: 20,
    fatG: 14,
    carbsG: 45,
    tags: ['卵', '洋食'],
    ingredients: [
      { name: '食パン', g: 60 },
      { name: '卵', g: 50 },
    ],
  },
  {
    id: 'l-chicken',
    name: '鶏むね肉の照り焼きプレート',
    mealType: 'lunch',
    prepMin: 15,
    kcal: 600,
    proteinG: 40,
    fatG: 12,
    carbsG: 75,
    tags: ['鶏肉', '和食'],
    ingredients: [
      { name: '鶏むね肉', g: 120 },
      { name: '白米', g: 150 },
      { name: 'ブロッコリー', g: 60 },
    ],
  },
  {
    id: 'l-saba',
    name: 'さばの塩焼き定食',
    mealType: 'lunch',
    prepMin: 20,
    kcal: 650,
    proteinG: 35,
    fatG: 22,
    carbsG: 80,
    tags: ['魚', '和食'],
    ingredients: [
      { name: 'さば', g: 100 },
      { name: '白米', g: 150 },
      { name: '味噌', g: 15 },
    ],
  },
  {
    id: 'd-pork',
    name: '豚しゃぶサラダ',
    mealType: 'dinner',
    prepMin: 15,
    kcal: 550,
    proteinG: 35,
    fatG: 20,
    carbsG: 45,
    tags: ['豚肉', 'サラダ'],
    ingredients: [
      { name: '豚ロース', g: 120 },
      { name: 'レタス', g: 80 },
      { name: '白米', g: 100 },
    ],
  },
  {
    id: 'd-tofu',
    name: '麻婆豆腐',
    mealType: 'dinner',
    prepMin: 15,
    kcal: 600,
    proteinG: 28,
    fatG: 20,
    carbsG: 70,
    tags: ['大豆', '中華'],
    ingredients: [
      { name: '木綿豆腐', g: 150 },
      { name: '豚ひき肉', g: 60 },
      { name: '白米', g: 150 },
    ],
  },
  {
    id: 'd-curry',
    name: 'チキンカレー',
    mealType: 'dinner',
    prepMin: 25,
    kcal: 700,
    proteinG: 30,
    fatG: 22,
    carbsG: 95,
    tags: ['鶏肉', '洋食'],
    ingredients: [
      { name: '鶏もも肉', g: 100 },
      { name: 'じゃがいも', g: 100 },
      { name: '白米', g: 150 },
    ],
  },
];

const RECIPE_BY_ID = new Map(RECIPES.map((recipe) => [recipe.id, recipe]));

const mealsOf = (plan: MealPlan): MealSlot[] => plan.days.flatMap((day) => day.meals);

const mealOn = (plan: MealPlan, date: string, mealType: MealType): MealSlot =>
  mealsOf(plan).find((meal) => meal.date === date && meal.mealType === mealType)!;

const storedMealOn = (plan: StoredPlan, date: string, mealType: MealType): StoredMealSlot =>
  plan.slots.find((slot) => slot.date === date && slot.mealType === mealType)!;

/** 固定かどうかは組み直しで変わる(済んだ食事は固定になる)ので、それ以外を比べる。 */
const withoutFixed = ({ fixed: _fixed, ...meal }: MealSlot) => meal;

/**
 * 範囲内の献立の食材を、fixture から数え直す。
 *
 * 集計の並び順は `list.test.ts` の担当なので、ここでは名前→グラムの対応だけを作る。
 */
function ingredientsIn(
  meals: readonly StoredMealSlot[],
  range: ShoppingRange,
): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const meal of meals) {
    if (meal.date < range.from || meal.date > range.to) continue;
    const recipe = meal.recipeId === null ? undefined : RECIPE_BY_ID.get(meal.recipeId);
    if (recipe === undefined) continue;
    for (const { name, g } of recipe.ingredients) {
      totals[name] = Math.round(((totals[name] ?? 0) + g) * 10) / 10;
    }
  }
  return totals;
}

const totalsOf = (items: readonly ShoppingListItem[]): Record<string, number> =>
  Object.fromEntries(items.map((item) => [item.name, item.g]));

describe('プロフィール保存→献立生成→申告→再計算→買い物リスト', () => {
  it('保存したプロフィールから献立を組み、申告で組み直し、買い物リストまで一続きに通る', async () => {
    const { data } = openTestAppData();

    // 1. プロフィールを保存する(§3.1)。
    const profileId = await saveProfile(data, PROFILE);
    const profile = (await loadProfile(data, profileId))!;
    expect(profile.name).toBe(PROFILE.name);
    expect(profile.targets).toEqual(PROFILE.targets);
    expect(profile.avoidTags).toEqual(['卵']);
    expect(profile.maxPrepMin).toBe(MAX_PREP_MIN);

    // 2. プロフィールから献立を組み、保存する(§3.2)。
    const plan = await planMeals(
      buildPlanRequest({
        recipes: RECIPES,
        profile,
        startDate: START,
        days: DAYS,
        mealTypes: MEALS,
      }),
    );

    const dates = Array.from({ length: DAYS }, (_, index) => addDays(START, index));
    expect(plan.days.map((day) => day.date)).toEqual(dates);
    for (const day of plan.days) {
      expect(day.meals.map((meal) => meal.mealType)).toEqual([...MEALS]);
    }

    // 保存したプロフィールがエンジンまで届いている。避けたいタグと調理時間の上限を
    // 外れたレシピは1枠も出ない。
    const mealRecipeIds = mealsOf(plan).map((meal) => meal.recipeId);
    expect(mealRecipeIds).not.toContain('b-toast');
    expect(mealRecipeIds).not.toContain('d-curry');
    for (const recipeId of mealRecipeIds) {
      const recipe = RECIPE_BY_ID.get(recipeId!)!;
      expect(recipe.tags).not.toContain('卵');
      expect(recipe.prepMin).toBeLessThanOrEqual(MAX_PREP_MIN);
    }

    const planId = await savePlan(data, { profileId, plan });
    const stored = (await loadPlan(data, planId))!;
    expect(stored.startDate).toBe(START);
    expect(stored.days).toBe(DAYS);
    expect(stored.slots).toEqual(
      mealsOf(plan).map((meal) => ({ ...meal, label: meal.recipeId === null ? meal.name : null })),
    );

    // 3. 3日目の夕食に「牛丼」と申告し、5日目の昼を選び直して組み直す(§3.3)。
    //    申告は画面と同じく、食べものの表から選んだ1品で作る。
    const declaredOn = addDays(START, 2);
    const beefBowl = FOODS.find((food) => food.name === '牛丼')!;
    const declaration = declarationFrom({ food: beefBowl, date: declaredOn, mealType: 'dinner' });
    const selectedOn = addDays(START, 4);
    const selection: FixedRecipeMeal = { date: selectedOn, mealType: 'lunch', recipeId: 'l-saba' };

    const recomputed = await planMeals(
      buildRecoveryPlanRequest({
        recipes: RECIPES,
        profile,
        plan: stored,
        declarations: [declaration],
        selections: [selection],
      }),
    );

    // 期間は保存してある献立のまま。申告した日までは済んだ食事として動かさない。
    expect(recomputed.days.map((day) => day.date)).toEqual(dates);
    for (const date of [START, addDays(START, 1)]) {
      expect(recomputed.days.find((day) => day.date === date)!.meals.map(withoutFixed)).toEqual(
        plan.days.find((day) => day.date === date)!.meals.map(withoutFixed),
      );
    }
    for (const day of recomputed.days.slice(0, 3)) {
      for (const meal of day.meals) expect(meal.fixed).toBe(true);
    }

    // 申告した枠は、申告した名前と栄養の外食になる。
    expect(mealOn(recomputed, declaredOn, 'dinner')).toEqual({
      date: declaredOn,
      mealType: 'dinner',
      recipeId: null,
      name: declaration.label,
      nutrition: declaration.nutrition,
      fixed: true,
    });

    // 選び直した枠は、選んだレシピのまま残る。
    const selected = RECIPE_BY_ID.get('l-saba')!;
    expect(mealOn(recomputed, selectedOn, 'lunch')).toEqual({
      date: selectedOn,
      mealType: 'lunch',
      recipeId: selected.id,
      name: selected.name,
      nutrition: {
        kcal: selected.kcal,
        proteinG: selected.proteinG,
        fatG: selected.fatG,
        carbsG: selected.carbsG,
      },
      fixed: true,
    });

    // 申告日より後の残りの枠は解き直され、レシピが入る。
    for (const day of recomputed.days.slice(3)) {
      for (const meal of day.meals) {
        if (meal.date === selectedOn && meal.mealType === 'lunch') continue;
        expect(meal.recipeId).not.toBeNull();
        expect(meal.fixed).toBe(false);
      }
    }

    // 同じ期間の献立は作り直され、増えない(画面が開いている献立を見失わない)。
    const recomputedId = await savePlan(data, { profileId, plan: recomputed });
    expect(recomputedId).toBe(planId);
    const afterDeclaration = (await loadPlan(data, planId))!;
    expect(afterDeclaration.slots).toEqual(
      mealsOf(recomputed).map((meal) => ({
        ...meal,
        label: meal.recipeId === null ? meal.name : null,
      })),
    );

    // 4. もう一度組み直す。画面が使う入口(§3.3 の1タップ申告と選び直し)そのものを
    //    通し、前の申告・前の選び直しが解き直しに戻らないことを見る。
    const reselectedOn = addDays(START, 5);
    const again = await recomputeAndSave({
      data,
      recipes: RECIPES,
      profile,
      plan: afterDeclaration,
      selections: [{ date: reselectedOn, mealType: 'dinner', recipeId: 'd-pork' }],
    });
    expect(again.plan.id).toBe(planId);
    expect(again.warnings).toEqual([]);
    // 引き継いだ申告は外食のまま、引き継いだ選び直しもそのレシピのまま。
    expect(storedMealOn(again.plan, declaredOn, 'dinner').recipeId).toBeNull();
    expect(storedMealOn(again.plan, declaredOn, 'dinner').name).toBe(beefBowl.name);
    expect(storedMealOn(again.plan, selectedOn, 'lunch').recipeId).toBe('l-saba');
    // 今回選び直した枠が反映される。
    expect(storedMealOn(again.plan, reselectedOn, 'dinner').recipeId).toBe('d-pork');

    // 5. 買い物リスト(§3.4)。組み直したあとの献立から、選んだ範囲の食材を集計する。
    const finalSlots = again.plan.slots;
    const wholePeriod: ShoppingRange = { from: START, to: addDays(START, DAYS - 1) };
    const week = buildShoppingList({
      meals: finalSlots,
      range: wholePeriod,
      recipes: RECIPES,
    });
    expect(totalsOf(week)).toEqual(ingredientsIn(finalSlots, wholePeriod));

    // 申告した食事はレシピを持たないので、買い物には入らない。その日の一覧は
    // 朝・昼の2食ぶんだけになる。
    const declaredDay: ShoppingRange = { from: declaredOn, to: declaredOn };
    const dayItems = buildShoppingList({
      meals: finalSlots,
      range: declaredDay,
      recipes: RECIPES,
    });
    expect(totalsOf(dayItems)).toEqual(ingredientsIn(finalSlots, declaredDay));
    expect(totalsOf(dayItems)).not.toEqual(
      ingredientsIn(
        stored.slots.filter((slot) => slot.date === declaredOn),
        { from: declaredOn, to: declaredOn },
      ),
    );

    // 同じ食材は範囲のあいだで足し合わされる(1日ぶんの量を下回らない)。
    const weekTotals = totalsOf(week);
    for (const [name, g] of Object.entries(totalsOf(dayItems))) {
      expect(weekTotals[name]).toBeGreaterThanOrEqual(g);
    }

    // 選び直したレシピの食材は、買い物リストまで届いている。
    expect(weekTotals['さば']).toBeGreaterThan(0);
    expect(weekTotals['豚ロース']).toBeGreaterThan(0);

    // 期間を越えた範囲でも、期間内の食材しか出てこない。
    const beyondPeriod: ShoppingRange = { from: START, to: addDays(START, DAYS + 6) };
    expect(
      totalsOf(buildShoppingList({ meals: finalSlots, range: beyondPeriod, recipes: RECIPES })),
    ).toEqual(weekTotals);
  });
});
