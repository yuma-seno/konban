import { describe, expect, it } from 'vitest';

import {
  DAILY_MAX_TOLERANCE_RATIO,
  DAILY_TOLERANCE_RATIO,
  PERIOD_TOLERANCE_RATIO,
  REPEAT_WINDOW_DAYS,
  addDays,
  repeatCap,
} from './model';
import { PlanInputError, planMeals } from './plan';
import { loadRecipePool } from './testing';
import {
  MEAL_TYPES,
  NUTRIENTS,
  type FixedMeal,
  type MealPlan,
  type NutritionProfile,
  type PlanRequest,
} from './types';

/**
 * レシピはアプリと同じ経路(recipes/*.yaml から作った recipes.db)から読む。
 * `npm test` の pretest が DB を作り直す。
 */
const RECIPES = loadRecipePool();
const START = '2026-01-05';

/**
 * テスト用の栄養プロフィール。想定利用者(ボディメイク層)の1日ぶんの目安。
 *
 * 目標はプールの品揃えからではなく利用者から決める。下の日次・期間の乖離テストが、
 * このプールでこの目標にどこまで寄せられるかを測る。
 */
const PROFILE: NutritionProfile = {
  targets: { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 },
};

function plan(overrides: Partial<PlanRequest> = {}): Promise<MealPlan> {
  return planMeals({ recipes: RECIPES, profile: PROFILE, startDate: START, days: 30, ...overrides });
}

const recipeOf = (recipeId: string | null) => RECIPES.find((recipe) => recipe.id === recipeId);

const relative = (value: number, target: number) => Math.abs(value) / target;

const recipeIds = (result: MealPlan) =>
  result.days.flatMap((day) => day.meals.map((meal) => meal.recipeId));

describe('planMeals', () => {
  it('レシピプールから30日×4食を組み切る', async () => {
    const result = await plan();

    expect(result.days).toHaveLength(30);
    expect(result.warnings).toEqual([]);
    for (const day of result.days) {
      // 食タイプの一致で朝・昼・夕・間食の構造を担保する。
      expect(day.meals.map((meal) => meal.mealType)).toEqual([...MEAL_TYPES]);
      for (const meal of day.meals) {
        expect(recipeOf(meal.recipeId)?.mealType).toBe(meal.mealType);
      }
    }
  });

  it('日次の栄養乖離が設計の許容内に収まる', async () => {
    const result = await plan();

    for (const nutrient of NUTRIENTS) {
      const ratios = result.days.map((day) =>
        relative(day.actual[nutrient] - PROFILE.targets[nutrient], PROFILE.targets[nutrient]),
      );
      const mean = ratios.reduce((sum, value) => sum + value, 0) / ratios.length;

      expect(mean).toBeLessThanOrEqual(DAILY_TOLERANCE_RATIO);
      expect(Math.max(...ratios)).toBeLessThanOrEqual(DAILY_MAX_TOLERANCE_RATIO);
    }
    // 期間合計では帳尻が合っている(親 Issue §3.3 の「月単位の総合帳尻合わせ」)。
    for (const nutrient of NUTRIENTS) {
      expect(
        relative(result.totals.deviation[nutrient], result.totals.target[nutrient]),
      ).toBeLessThanOrEqual(PERIOD_TOLERANCE_RATIO);
    }
  });

  it('避けたいタグのレシピは献立に入らない', async () => {
    const avoidTags = ['魚', '牛肉'];
    const accepted = await plan({ profile: { ...PROFILE, avoidTags } });
    const baseline = new Set(recipeIds(await plan()).filter((id) => id !== null));
    // 除外が効いていることを確かめられるよう、除外しない場合にそのタグを使うこと。
    expect([...baseline].some((id) => recipeOf(id)?.tags.some((tag) => avoidTags.includes(tag)))).toBe(
      true,
    );

    for (const meal of accepted.days.flatMap((day) => day.meals)) {
      expect((recipeOf(meal.recipeId)?.tags ?? []).some((tag) => avoidTags.includes(tag))).toBe(false);
    }
  });

  it('同じレシピは短期間(7日)に上限回数までしか出ない', async () => {
    const result = await plan();

    for (const mealType of MEAL_TYPES) {
      const poolSize = RECIPES.filter((recipe) => recipe.mealType === mealType).length;
      const cap = repeatCap(poolSize);
      const dates = result.days.map((day) => day.date);
      for (let from = 0; from + 7 <= dates.length; from += 1) {
        const window = dates.slice(from, from + 7);
        const counts = new Map<string, number>();
        for (const date of window) {
          const meal = result.days
            .find((day) => day.date === date)!
            .meals.find((item) => item.mealType === mealType)!;
          counts.set(meal.recipeId ?? meal.name, (counts.get(meal.recipeId ?? meal.name) ?? 0) + 1);
        }
        expect(Math.max(...counts.values())).toBeLessThanOrEqual(cap);
      }
    }
  });

  it('どの食タイプも、1週間に必要な数より品数が多い', async () => {
    // プールが窓の日数より少ないと反復上限が2回以上になり、少ない顔ぶれを毎週
    // 回すことになる。38件プールの間食4品(上限2)がそれで、栄養の偏った
    // boiled-egg-snack が毎週必ず入り、日次タンパク質が 28% ずれた(#20)。
    // 品数を減らすと日次乖離のテストが理由を言わずに落ちる。
    for (const mealType of MEAL_TYPES) {
      const poolSize = RECIPES.filter((recipe) => recipe.mealType === mealType).length;
      expect(poolSize).toBeGreaterThan(REPEAT_WINDOW_DAYS);
    }
  });

  it('調理時間の上限はプロフィール由来の任意制約として効く', async () => {
    const result = await plan({ profile: { ...PROFILE, maxPrepMin: 20 } });

    for (const meal of result.days.flatMap((day) => day.meals)) {
      expect(recipeOf(meal.recipeId)?.prepMin).toBeLessThanOrEqual(20);
    }
    // 上限が実際に候補を削っていること(削らなくても満たせる設定ではないこと)。
    expect(RECIPES.filter((recipe) => recipe.mealType === 'dinner' && recipe.prepMin > 20)).not.toHaveLength(0);
  });

  it('固定した食事は再計算でも動かず、残りは解き直される', async () => {
    const fixed: FixedMeal[] = [
      { date: addDays(START, 3), mealType: 'dinner', recipeId: 'salted-salmon-set' },
      {
        date: addDays(START, 9),
        mealType: 'lunch',
        nutrition: { kcal: 900, proteinG: 30, fatG: 35, carbsG: 95 },
        label: '外食(ラーメン)',
      },
    ];
    const result = await plan({ fixed });

    const dinner = result.days[3].meals.find((meal) => meal.mealType === 'dinner')!;
    expect(dinner).toMatchObject({ recipeId: 'salted-salmon-set', fixed: true, name: '鮭の塩焼き定食' });

    const lunch = result.days[9].meals.find((meal) => meal.mealType === 'lunch')!;
    expect(lunch).toMatchObject({ recipeId: null, name: '外食(ラーメン)', fixed: true });
    expect(lunch.nutrition.kcal).toBe(900);
    expect(result.days[9].actual.kcal).toBeGreaterThanOrEqual(900);

    for (const day of result.days) expect(day.meals).toHaveLength(4);
    expect(result.warnings).toEqual([]);
  });

  it('固定がプロフィールの条件外なら warnings に残したうえで採用する', async () => {
    const result = await plan({
      profile: { ...PROFILE, maxPrepMin: 20 },
      fixed: [
        { date: START, mealType: 'dinner', recipeId: 'chicken-curry' },
      ],
    });

    expect(recipeOf('chicken-curry')?.prepMin).toBeGreaterThan(20);
    expect(result.days[0].meals.find((meal) => meal.mealType === 'dinner')).toMatchObject({
      recipeId: 'chicken-curry',
      fixed: true,
    });
    expect(result.warnings).toHaveLength(1);
  });

  it('外食の申告のあとは、次の1週間で帳尻を合わせる', async () => {
    const baseline = await plan();
    const splurge = await plan({
      fixed: [
        {
          date: addDays(START, 2),
          mealType: 'dinner',
          nutrition: { kcal: 1500, proteinG: 45, fatG: 55, carbsG: 180 },
          label: '外食(焼肉)',
        },
      ],
    });

    const nextWeek = (result: MealPlan) => result.days.slice(3, 10);
    const meanKcal = (result: MealPlan) =>
      nextWeek(result).reduce((sum, day) => sum + day.actual.kcal, 0) / nextWeek(result).length;

    // 食べすぎた分だけ、翌日以降の目標が下がる。
    expect(splurge.days[3].target.kcal).toBeLessThan(baseline.days[3].target.kcal);
    expect(meanKcal(splurge)).toBeLessThan(meanKcal(baseline));
  });

  it('同じ入力からは同じ献立が出る', async () => {
    expect(recipeIds(await plan())).toEqual(recipeIds(await plan()));
  });

  it('前提を満たさない入力は PlanInputError で落とす', async () => {
    await expect(
      plan({ fixed: [{ date: '2025-12-31', mealType: 'dinner', recipeId: 'carbonara' }] }),
    ).rejects.toThrow(PlanInputError);
    await expect(
      plan({ fixed: [{ date: START, mealType: 'dinner', recipeId: 'no-such-recipe' }] }),
    ).rejects.toThrow(PlanInputError);
    // 間食が乳タグのレシピだけなら、乳を除くと間食の候補が無くなる。
    const dairySnackPool = [
      ...RECIPES.filter((recipe) => recipe.mealType !== 'snack'),
      ...RECIPES.filter((recipe) => recipe.mealType === 'snack' && recipe.tags.includes('乳')),
    ];
    expect(dairySnackPool.filter((recipe) => recipe.mealType === 'snack')).not.toHaveLength(0);
    await expect(
      plan({ recipes: dairySnackPool, profile: { ...PROFILE, avoidTags: ['乳'] } }),
    ).rejects.toThrow(PlanInputError);
  });
});
