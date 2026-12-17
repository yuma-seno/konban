import { describe, expect, it } from 'vitest';

import { addDays } from '../../solver/model';
import { PlanInputError, planMeals } from '../../solver/plan';
import { loadRecipePool } from '../../solver/testing';
import type {
  FixedExternalMeal,
  FixedRecipeMeal,
  MealPlan,
  MealSlot,
  MealType,
} from '../../solver/types';
import { loadPlan, savePlan, type StoredPlan } from '../../data/plans';
import { loadProfile, saveProfile } from '../../data/profiles';
import { openTestAppData } from '../../data/testing';
import { buildPlanRequest, buildRecoveryPlanRequest } from './planRequest';

/** レシピはアプリと同じ経路(recipes/*.yaml から作った recipes.db)から読む。 */
const RECIPES = loadRecipePool();
const START = '2026-01-05';
const DAYS = 7;

/** 間食なしの3食で組んだ献立。食数の引き継ぎを見るために使う。 */
const THREE_MEALS: readonly MealType[] = ['breakfast', 'lunch', 'dinner'];

/** 想定利用者(ボディメイク層)の1日ぶんの目安。卵は避けたい食材として持たせる。 */
const TARGETS = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

/** 保存済みのプロフィールから献立を組み、DB に往復させたところまでを用意する。 */
async function savedPlan(mealTypes?: readonly MealType[]) {
  const { data } = openTestAppData();
  const profileId = await saveProfile(data, { name: 'ゆうま', targets: TARGETS, avoidTags: ['卵'] });
  const profile = (await loadProfile(data, profileId))!;
  const plan = await planMeals(
    buildPlanRequest({
      recipes: RECIPES,
      profile,
      startDate: START,
      days: DAYS,
      ...(mealTypes === undefined ? {} : { mealTypes }),
    }),
  );
  const planId = await savePlan(data, { profileId, plan });
  const stored = (await loadPlan(data, planId))!;
  return { data, profile, plan, stored };
}

const mealsOn = (plan: MealPlan, date: string): MealSlot[] =>
  plan.days.find((day) => day.date === date)!.meals;

const mealOn = (plan: MealPlan, date: string, mealType: MealType): MealSlot =>
  mealsOn(plan, date).find((meal) => meal.mealType === mealType)!;

/** 固定かどうかは組み直しで変わる(済んだ食事は固定になる)ので、それ以外を比べる。 */
const withoutFixed = ({ fixed: _fixed, ...meal }: MealSlot) => meal;

const meanKcal = (plan: MealPlan, from: number, to: number): number => {
  const days = plan.days.slice(from, to);
  return days.reduce((sum, day) => sum + day.actual.kcal, 0) / days.length;
};

/** 1タップ申告。栄養は申告された実測値(外食1回ぶん)。 */
const eaten = (date: string, mealType: MealType, label: string): FixedExternalMeal => ({
  date,
  mealType,
  nutrition: { kcal: 900, proteinG: 30, fatG: 35, carbsG: 95 },
  label,
});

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

    const recomputed = await planMeals(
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

    const recomputed = await planMeals(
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

    const recomputed = await planMeals(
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

  it('4食未満で組んだ献立は、申告して組み直しても同じ食タイプで組む', async () => {
    const { profile, plan, stored } = await savedPlan(THREE_MEALS);
    const declaredOn = addDays(START, 2);

    const recomputed = await planMeals(
      buildRecoveryPlanRequest({
        recipes: RECIPES,
        profile,
        plan: stored,
        declarations: [eaten(declaredOn, 'dinner', '外食(焼肉)')],
      }),
    );

    // 申告のあとも3食のまま。解き直された日も食タイプは増えない。
    for (const day of recomputed.days) {
      expect(day.meals.map((meal) => meal.mealType)).toEqual(THREE_MEALS);
    }
    // 申告日より前は保存してある献立のまま。食べていない食事は足さない。
    for (const date of [START, addDays(START, 1)]) {
      expect(mealsOn(recomputed, date).map(withoutFixed)).toEqual(
        mealsOn(plan, date).map(withoutFixed),
      );
    }
    for (const meal of recomputed.days.slice(3).flatMap((day) => day.meals)) {
      expect(meal.recipeId).not.toBeNull();
      expect(meal.fixed).toBe(false);
    }
  });

  it('献立にない食タイプの申告は、対象外として弾く', async () => {
    const { profile, stored } = await savedPlan(THREE_MEALS);

    // 食タイプは保存した献立からしか広げない。申告の食タイプまで足すと、間食の枠を
    // 持たない済んだ日が空き枠になり、エンジンが食べていない間食で埋めてしまう。
    await expect(
      planMeals(
        buildRecoveryPlanRequest({
          recipes: RECIPES,
          profile,
          plan: stored,
          declarations: [eaten(addDays(START, 2), 'snack', '間食(プロテイン)')],
        }),
      ),
    ).rejects.toThrow(PlanInputError);
  });

  it('申告日より後に選び直した枠は、組み直しても選んだレシピのまま固定する', async () => {
    const { profile, plan, stored } = await savedPlan();
    const selectedOn = addDays(START, 4);
    const before = mealOn(plan, selectedOn, 'dinner').recipeId;
    // 卵を使わない別の夕食を選び直す。避けたいタグの警告を出さずに済む。
    const picked = RECIPES.find(
      (recipe) =>
        recipe.mealType === 'dinner' && recipe.id !== before && !recipe.tags.includes('卵'),
    )!;
    const selection: FixedRecipeMeal = {
      date: selectedOn,
      mealType: 'dinner',
      recipeId: picked.id,
    };

    const recomputed = await planMeals(
      buildRecoveryPlanRequest({
        recipes: RECIPES,
        profile,
        plan: stored,
        declarations: [eaten(START, 'dinner', '外食(焼肉)')],
        selections: [selection],
      }),
    );

    // 選んだ枠は申告日より後でも動かない。
    expect(mealOn(recomputed, selectedOn, 'dinner')).toEqual({
      date: selectedOn,
      mealType: 'dinner',
      recipeId: picked.id,
      name: picked.name,
      nutrition: {
        kcal: picked.kcal,
        proteinG: picked.proteinG,
        fatG: picked.fatG,
        carbsG: picked.carbsG,
      },
      fixed: true,
    });
    // 同じ日の他の枠は解き直される。
    const others = mealsOn(recomputed, selectedOn).filter((meal) => meal.mealType !== 'dinner');
    for (const meal of others) expect(meal.fixed).toBe(false);
  });

  it('同じ枠に申告と選び直しがあれば、実際に食べた申告を採る', async () => {
    const { profile, plan, stored } = await savedPlan();
    const date = addDays(START, 1);
    const before = mealOn(plan, date, 'dinner').recipeId;
    const picked = RECIPES.find(
      (recipe) =>
        recipe.mealType === 'dinner' && recipe.id !== before && !recipe.tags.includes('卵'),
    )!;

    const recomputed = await planMeals(
      buildRecoveryPlanRequest({
        recipes: RECIPES,
        profile,
        plan: stored,
        declarations: [eaten(date, 'dinner', '外食(焼肉)')],
        selections: [{ date, mealType: 'dinner', recipeId: picked.id }],
      }),
    );

    expect(mealOn(recomputed, date, 'dinner')).toMatchObject({
      recipeId: null,
      name: '外食(焼肉)',
      fixed: true,
    });
  });
});
