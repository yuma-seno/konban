import { describe, expect, it } from 'vitest';

import { addDays } from '../../solver/model';
import { planMeals } from '../../solver/plan';
import { loadRecipePool } from '../../solver/testing';
import type { FixedExternalMeal, MealPlan, MealSlot } from '../../solver/types';
import { openTestAppDb } from '../testing';
import { buildPlanRequest, buildRecoveryPlanRequest } from './planRequest';
import { loadPlan, savePlan, type StoredPlan } from './plans';
import { loadProfile, saveProfile } from './profiles';

/** レシピはアプリと同じ経路(recipes/*.yaml から作った recipes.db)から読む。 */
const RECIPES = loadRecipePool();
const START = '2026-01-05';
const DAYS = 7;

/** 想定利用者(ボディメイク層)の1日ぶんの目安。卵は避けたい食材として持たせる。 */
const TARGETS = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

/** 保存済みのプロフィールから献立を組み、DB に往復させたところまでを用意する。 */
async function savedPlan() {
  const { db } = await openTestAppDb();
  const profileId = await saveProfile(db, { name: 'ゆうま', targets: TARGETS, avoidTags: ['卵'] });
  const profile = (await loadProfile(db, profileId))!;
  const plan = planMeals(buildPlanRequest({ recipes: RECIPES, profile, startDate: START, days: DAYS }));
  const planId = await savePlan(db, { profileId, plan });
  const stored = (await loadPlan(db, planId))!;
  return { db, profile, plan, stored };
}

const mealsOn = (plan: MealPlan, date: string): MealSlot[] =>
  plan.days.find((day) => day.date === date)!.meals;

/** 固定かどうかは組み直しで変わる(済んだ食事は固定になる)ので、それ以外を比べる。 */
const withoutFixed = ({ fixed: _fixed, ...meal }: MealSlot) => meal;

const meanKcal = (plan: MealPlan, from: number, to: number): number => {
  const days = plan.days.slice(from, to);
  return days.reduce((sum, day) => sum + day.actual.kcal, 0) / days.length;
};

describe('buildPlanRequest', () => {
  it('保存したプロフィールの制約を反映した献立を組み、保存して読み出せる', async () => {
    const { plan, stored } = await savedPlan();

    // 往復しても1食ずつがそのまま戻る(外食の申告だけ `label` が付く)。
    expect(stored.slots).toEqual(
      plan.days
        .flatMap((day) => day.meals)
        .map((meal) => ({ ...meal, label: meal.recipeId === null ? meal.name : null })),
    );
    expect(stored.days).toBe(DAYS);
    expect(stored.startDate).toBe(START);

    // プロフィールの避けたいタグ(卵)がエンジンまで届いている。
    const byId = new Map(RECIPES.map((recipe) => [recipe.id, recipe]));
    for (const slot of stored.slots) {
      expect(byId.get(slot.recipeId!)?.tags).not.toContain('卵');
    }
  });
});

describe('buildRecoveryPlanRequest', () => {
  it('申告した日まではそのまま、翌日以降を組み直す', async () => {
    const { profile, plan, stored } = await savedPlan();
    const declaredOn = addDays(START, 2);
    const declaration: FixedExternalMeal = {
      date: declaredOn,
      mealType: 'dinner',
      nutrition: { kcal: 1500, proteinG: 45, fatG: 55, carbsG: 180 },
      label: '外食(焼肉)',
    };

    const recomputed = planMeals(
      buildRecoveryPlanRequest({ recipes: RECIPES, profile, plan: stored, declarations: [declaration] }),
    );

    // 期間は保存してある献立のまま。
    expect(recomputed.days.map((day) => day.date)).toEqual(plan.days.map((day) => day.date));

    // 申告した日までは、申告した枠以外は動かない(済んだ食事として固定になる)。
    for (const date of [START, addDays(START, 1)]) {
      expect(mealsOn(recomputed, date).map(withoutFixed)).toEqual(
        mealsOn(plan, date).map(withoutFixed),
      );
      for (const meal of mealsOn(recomputed, date)) expect(meal.fixed).toBe(true);
    }
    expect(mealsOn(recomputed, declaredOn)).toEqual(
      mealsOn(plan, declaredOn).map((meal) =>
        meal.mealType === 'dinner'
          ? {
              date: declaration.date,
              mealType: declaration.mealType,
              recipeId: null,
              name: declaration.label,
              nutrition: declaration.nutrition,
              fixed: true,
            }
          : { ...meal, fixed: true },
      ),
    );

    // 残りは解き直され、食べすぎた分だけ翌日以降の量が下がる。
    for (const day of recomputed.days.slice(3)) {
      expect(day.meals).toHaveLength(4);
      for (const meal of day.meals) expect(meal.recipeId).not.toBeNull();
    }
    expect(meanKcal(recomputed, 3, DAYS)).toBeLessThan(meanKcal(plan, 3, DAYS));
  });

  it('申告が空なら、同じ期間を最初から組み直す', async () => {
    const { profile, plan, stored } = await savedPlan();

    const recomputed = planMeals(
      buildRecoveryPlanRequest({ recipes: RECIPES, profile, plan: stored, declarations: [] }),
    );

    expect(recomputed.days).toEqual(plan.days);
  });

  it('プールから消えたレシピの食事も、栄養を保ったまま固定できる', async () => {
    const { profile, plan, stored } = await savedPlan();
    const retired: StoredPlan = {
      ...stored,
      slots: stored.slots.map((slot) =>
        slot.date === START && slot.mealType === 'breakfast'
          ? { ...slot, recipeId: 'retired-recipe' }
          : slot,
      ),
    };

    const recomputed = planMeals(
      buildRecoveryPlanRequest({
        recipes: RECIPES,
        profile,
        plan: retired,
        declarations: [
          {
            date: addDays(START, 2),
            mealType: 'dinner',
            nutrition: { kcal: 900, proteinG: 30, fatG: 35, carbsG: 95 },
            label: '外食(ラーメン)',
          },
        ],
      }),
    );

    // 済んだ食事なので、レシピIDが引けなくても栄養と名前はそのまま残る。
    expect(mealsOn(recomputed, START)[0]).toEqual({
      ...mealsOn(plan, START)[0],
      recipeId: null,
      fixed: true,
    });
  });
});
