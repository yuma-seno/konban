import { describe, expect, it } from 'vitest';

import type { MealPlan, MealSlot, NutritionTargets } from '../../solver/types';
import { openTestAppDb } from '../testing';
import { addPantryItem, listPantry } from './pantry';
import { listPlans, savePlan } from './plans';
import { listProfiles, saveProfile } from './profiles';
import { clearAppData } from './reset';

const TARGETS: NutritionTargets = { kcal: 1900, proteinG: 90, fatG: 40, carbsG: 250 };

function slot(date: string, recipeId: string | null, kcal: number): MealSlot {
  return {
    date,
    mealType: 'dinner',
    recipeId,
    name: recipeId ?? '外食(ラーメン)',
    nutrition: { kcal, proteinG: 20, fatG: 10, carbsG: 40 },
    fixed: recipeId === null,
  };
}

/** 保存が読むのは `date` と `meals` だけ。合計は解き直しで決まる値なので置かない。 */
function planOf(meals: MealSlot[]): MealPlan {
  const zero: NutritionTargets = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  return {
    days: [{ date: meals[0].date, meals, actual: zero, target: zero, deviation: zero }],
    totals: { target: zero, actual: zero, deviation: zero },
    warnings: [],
  };
}

describe('clearAppData', () => {
  it('献立・食事・プロフィールを全部消す(初期設定からやり直せる状態にする)', async () => {
    const { db } = await openTestAppDb();
    const profileId = await saveProfile(db, { name: 'ゆうま', targets: TARGETS, goal: 'lose' });
    await savePlan(db, {
      profileId,
      plan: planOf([slot('2025-12-01', 'teriyaki-chicken-set', 600)]),
    });

    await clearAppData(db);

    expect(await listProfiles(db)).toEqual([]);
    expect(await listPlans(db, profileId)).toEqual([]);
  });

  it('家にあるものも消す(次にプロフィールを作ったとき、前の食材と期限が並ばない)', async () => {
    const { db } = await openTestAppDb();
    // パントリーはプロフィールを外部キーで参照しない。消し忘れても制約に当たらず、
    // 初期設定をやり直した画面に前の人の食材がそのまま残る。
    await addPantryItem(db, {
      name: 'しょうゆ',
      quantity: 90,
      purchased: 500,
      unit: 'mL',
      expiresAt: '2026-03-31',
    });

    await clearAppData(db);

    expect(await listPantry(db)).toEqual([]);
  });

  it('何も無い状態でも落ちない', async () => {
    const { db } = await openTestAppDb();
    await expect(clearAppData(db)).resolves.toBeUndefined();
  });
});
