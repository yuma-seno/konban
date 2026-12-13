import { describe, expect, it } from 'vitest';

import { openTestAppDb } from '../testing';
import { clearAppData } from './reset';
import { mealSlots, pantryItems, plans, profiles } from './schema';

/**
 * 消す前の行を、テーブルへ直接置く。
 *
 * 画面はもう `app.db` を書かないので、行を作る道は移行(#148 第4段)だけ。ここでは
 * 移行が置いたのと同じ形の行を仕込んで、消す側だけを見る。
 */
async function seed(db: Awaited<ReturnType<typeof openTestAppDb>>['db']) {
  const [profile] = await db
    .insert(profiles)
    .values({
      name: 'ゆうま',
      kcalTarget: 1900,
      proteinG: 90,
      fatG: 40,
      carbsG: 250,
      avoidTags: ['卵'],
      active: true,
      createdAt: '2025-12-01T00:00:00.000Z',
    })
    .returning({ id: profiles.id });
  const [plan] = await db
    .insert(plans)
    .values({
      profileId: profile.id,
      startDate: '2025-12-01',
      days: 1,
      createdAt: '2025-12-01T00:00:00.000Z',
    })
    .returning({ id: plans.id });
  await db.insert(mealSlots).values({
    planId: plan.id,
    date: '2025-12-01',
    mealType: 'dinner',
    recipeId: 'teriyaki-chicken-set',
    name: '照り焼きチキン定食',
    kcal: 600,
    proteinG: 20,
    fatG: 10,
    carbsG: 40,
    fixed: false,
    label: null,
  });
  await db.insert(pantryItems).values({
    name: 'しょうゆ',
    quantity: 90,
    purchased: 500,
    unit: 'mL',
    expiresAt: '2026-03-31',
    createdAt: '2025-12-01T00:00:00.000Z',
  });
}

/** 4つのテーブルの行数。 */
function counts(sqlite: Awaited<ReturnType<typeof openTestAppDb>>['sqlite']) {
  const count = (table: string) =>
    (sqlite.prepare(`SELECT count(*) AS n FROM ${table}`).get() as { n: number }).n;
  return {
    profiles: count('profiles'),
    plans: count('plans'),
    meal_slots: count('meal_slots'),
    pantry_items: count('pantry_items'),
  };
}

describe('clearAppData', () => {
  it('献立・食事・プロフィール・家にあるものを全部消す(初期設定からやり直せる状態にする)', async () => {
    const { db, sqlite } = await openTestAppDb();
    await seed(db);
    expect(counts(sqlite)).toEqual({ profiles: 1, plans: 1, meal_slots: 1, pantry_items: 1 });

    await clearAppData(db);

    expect(counts(sqlite)).toEqual({ profiles: 0, plans: 0, meal_slots: 0, pantry_items: 0 });
  });

  it('何も無い状態でも落ちない', async () => {
    const { db } = await openTestAppDb();
    await expect(clearAppData(db)).resolves.toBeUndefined();
  });
});
