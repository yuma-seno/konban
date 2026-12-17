import { beforeAll, describe, expect, it } from 'vitest';

import { addDays } from '../solver/model';
import { planMeals } from '../solver/plan';
import { loadRecipePool } from '../solver/testing';
import type { EngineRecipe, RecipeIngredient } from '../solver/types';
import { ShoppingInputError, buildShoppingList, type ShoppingMeal } from './list';

/** 集計の性質だけを見るための小さなレシピ。栄養とタグは集計に関係しない。 */
function recipe(id: string, ingredients: RecipeIngredient[]): EngineRecipe {
  return {
    id,
    name: id,
    mealType: 'dinner',
    kcal: 500,
    proteinG: 20,
    fatG: 10,
    carbsG: 60,
    prepMin: 10,
    tags: [],
    ingredients,
  };
}

const POOL = [
  recipe('a', [
    { name: '玉ねぎ', g: 30 },
    { name: '豚こま切れ肉', g: 100 },
  ]),
  recipe('b', [
    { name: '玉ねぎ', g: 120 },
    { name: '豚こま切れ肉', g: 200 },
    { name: 'にんじん', g: 50 },
  ]),
];

const meals = (...pairs: [string, string | null][]): ShoppingMeal[] =>
  pairs.map(([date, recipeId]) => ({ date, recipeId }));

describe('buildShoppingList', () => {
  it('食材名が一致するものは、レシピをまたいで合計する', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-05', 'a'], ['2026-01-06', 'b']),
      range: { from: '2026-01-05', to: '2026-01-06' },
      recipes: POOL,
    });

    // 玉ねぎ 30g + 120g、豚こま切れ肉 100g + 200g が1品ずつにまとまる。
    expect(list).toEqual([
      { name: '豚こま切れ肉', g: 300 },
      { name: '玉ねぎ', g: 150 },
      { name: 'にんじん', g: 50 },
    ]);
  });

  it('範囲の両端は含み、外の日は集計しない', () => {
    const list = buildShoppingList({
      meals: meals(
        ['2026-01-04', 'a'], // 範囲の前日
        ['2026-01-05', 'a'], // 初日
        ['2026-01-07', 'b'], // 最終日
        ['2026-01-08', 'b'], // 翌日
      ),
      range: { from: '2026-01-05', to: '2026-01-07' },
      recipes: POOL,
    });

    expect(list).toEqual([
      { name: '豚こま切れ肉', g: 300 },
      { name: '玉ねぎ', g: 150 },
      { name: 'にんじん', g: 50 },
    ]);
  });

  it('空の範囲(from が to より後)は空の一覧を返す', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-05', 'a'], ['2026-01-06', 'b']),
      range: { from: '2026-01-07', to: '2026-01-05' },
      recipes: POOL,
    });

    expect(list).toEqual([]);
  });

  it('1日だけの範囲はその日の食事だけを集計する', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-05', 'a'], ['2026-01-06', 'b']),
      range: { from: '2026-01-05', to: '2026-01-05' },
      recipes: POOL,
    });

    expect(list).toEqual([
      { name: '豚こま切れ肉', g: 100 },
      { name: '玉ねぎ', g: 30 },
    ]);
  });

  it('範囲内に食事がない日(と食事が1つもない献立)は、何も足さない', () => {
    const sparse = buildShoppingList({
      meals: meals(['2026-01-05', 'a']),
      range: { from: '2026-01-05', to: '2026-01-11' },
      recipes: POOL,
    });
    expect(sparse).toEqual([
      { name: '豚こま切れ肉', g: 100 },
      { name: '玉ねぎ', g: 30 },
    ]);

    expect(
      buildShoppingList({ meals: [], range: { from: '2026-01-05', to: '2026-01-11' }, recipes: POOL }),
    ).toEqual([]);
  });

  it('外食(recipeId が null)は食材を持たないので飛ばす', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-05', null], ['2026-01-06', 'a']),
      range: { from: '2026-01-05', to: '2026-01-06' },
      recipes: POOL,
    });

    expect(list).toEqual([
      { name: '豚こま切れ肉', g: 100 },
      { name: '玉ねぎ', g: 30 },
    ]);
  });

  it('範囲内のレシピ id がレシピデータにない場合は落とす', () => {
    expect(() =>
      buildShoppingList({
        meals: meals(['2026-01-05', 'no-such-recipe']),
        range: { from: '2026-01-05', to: '2026-01-11' },
        recipes: POOL,
      }),
    ).toThrow(ShoppingInputError);
    // どの食事のレシピかをメッセージで辿れること。
    expect(() =>
      buildShoppingList({
        meals: meals(['2026-01-05', 'no-such-recipe']),
        range: { from: '2026-01-05', to: '2026-01-11' },
        recipes: POOL,
      }),
    ).toThrow(/no-such-recipe.*2026-01-05/);
  });

  it('範囲外のレシピ id は集計の対象外なので検査しない', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-12', 'no-such-recipe'], ['2026-01-05', 'a']),
      range: { from: '2026-01-05', to: '2026-01-06' },
      recipes: POOL,
    });

    expect(list).toEqual([
      { name: '豚こま切れ肉', g: 100 },
      { name: '玉ねぎ', g: 30 },
    ]);
  });

  it('同じレシピが複数日に出れば、その回数ぶん足す', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-05', 'a'], ['2026-01-06', 'a'], ['2026-01-07', 'a']),
      range: { from: '2026-01-05', to: '2026-01-07' },
      recipes: POOL,
    });

    expect(list).toEqual([
      { name: '豚こま切れ肉', g: 300 },
      { name: '玉ねぎ', g: 90 },
    ]);
  });

  it('量の多い順に並べ、同量は名前の符号位置順で決める', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-05', 'salad'], ['2026-01-06', 'stew']),
      range: { from: '2026-01-05', to: '2026-01-06' },
      recipes: [
        recipe('salad', [
          { name: 'トマト', g: 100 },
          { name: 'レタス', g: 100 },
        ]),
        recipe('stew', [{ name: 'じゃがいも', g: 250 }]),
      ],
    });

    expect(list).toEqual([
      { name: 'じゃがいも', g: 250 },
      { name: 'トマト', g: 100 },
      { name: 'レタス', g: 100 },
    ]);
  });

  it('0.1g 刻みの和を浮動小数の誤差なく返す', () => {
    const list = buildShoppingList({
      meals: meals(['2026-01-05', 'x'], ['2026-01-06', 'y']),
      range: { from: '2026-01-05', to: '2026-01-06' },
      recipes: [recipe('x', [{ name: '青のり', g: 0.1 }]), recipe('y', [{ name: '青のり', g: 0.2 }])],
    });

    expect(list).toEqual([{ name: '青のり', g: 0.3 }]);
  });

  it('日付の形式が違う範囲は落とす', () => {
    expect(() =>
      buildShoppingList({
        meals: [],
        range: { from: '2026/01/05', to: '2026-01-11' },
        recipes: POOL,
      }),
    ).toThrow(ShoppingInputError);
  });
});

/**
 * 献立生成との結合。レシピはアプリと同じ経路(recipes/*.yaml から作った recipes.db)、
 * 献立は `planMeals` が出したものをそのまま渡す。
 */
describe('buildShoppingList(planMeals の献立)', () => {
  const RECIPES = loadRecipePool();
  const START = '2026-01-05';
  let plannedMeals: ShoppingMeal[] = [];
  beforeAll(async () => {
    const plan = await planMeals({
      recipes: RECIPES,
      profile: { targets: { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 } },
      startDate: START,
      days: 7,
    });
    // MealSlot は date と recipeId を持つので、そのまま ShoppingMeal として渡せる。
    plannedMeals = plan.days.flatMap((day) => day.meals);
  });
  const byId = new Map(RECIPES.map((item) => [item.id, item]));

  const gramsOf = (meal: ShoppingMeal) =>
    byId.get(meal.recipeId ?? '')?.ingredients.reduce((sum, item) => sum + item.g, 0) ?? 0;

  it('献立の範囲ぶんの食材を、レシピデータから取りこぼしなく集計する', () => {
    const list = buildShoppingList({
      meals: plannedMeals,
      range: { from: START, to: addDays(START, 6) },
      recipes: RECIPES,
    });

    // 合計は「範囲内の食事 × レシピの食材」の総和と一致する(二重計上も抜けもない)。
    const expected = plannedMeals.reduce((sum, meal) => sum + gramsOf(meal), 0);
    const actual = list.reduce((sum, item) => sum + item.g, 0);
    // 1品あたり最大 0.05g の丸めが乗る。
    expect(Math.abs(actual - expected)).toBeLessThanOrEqual(list.length * 0.05);

    // 食材名は一覧で一意。
    expect(new Set(list.map((item) => item.name)).size).toBe(list.length);
    expect(list.length).toBeGreaterThan(0);
  });

  it('範囲を縮めると、含まれる食材は減り、量は増えない', () => {
    const week = buildShoppingList({
      meals: plannedMeals,
      range: { from: START, to: addDays(START, 6) },
      recipes: RECIPES,
    });
    const twoDays = buildShoppingList({
      meals: plannedMeals,
      range: { from: START, to: addDays(START, 1) },
      recipes: RECIPES,
    });

    for (const item of twoDays) {
      const inWeek = week.find((candidate) => candidate.name === item.name);
      expect(inWeek).toBeDefined();
      expect(item.g).toBeLessThanOrEqual(inWeek!.g);
    }
    // 範囲を縮めたぶん、実際に量が減る食材がある(範囲外を無視していない証拠)。
    expect(twoDays.some((item) => item.g < week.find((c) => c.name === item.name)!.g)).toBe(true);
  });
});
