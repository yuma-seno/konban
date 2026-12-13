import { describe, expect, it } from 'vitest';

import { listPantry } from '../../data/pantry';
import { listPlans, loadPlan } from '../../data/plans';
import { listProfiles } from '../../data/profiles';
import { openTestAppData } from '../../data/testing';
import { openTestAppDb } from '../testing';
import { readLegacyRows } from './legacy';
import { mealSlots, pantryItems, plans, profiles } from './schema';

/**
 * 移行の入力は、本物の `app.db` の行から作る。列と型が食い違っていると、文書の形に
 * 写したあとで献立やパントリーが開けなくなる。
 */
describe('readLegacyRows', () => {
  it('app.db の行が、移行後の文書で同じ内容として開ける', async () => {
    const { db } = await openTestAppDb();

    const [profile] = await db
      .insert(profiles)
      .values({
        name: 'ゆうま',
        kcalTarget: 1900,
        proteinG: 90,
        fatG: 40,
        carbsG: 250,
        avoidTags: ['卵', '乳'],
        maxPrepMin: 20,
        active: true,
        sex: 'male',
        age: 34,
        heightCm: 172,
        weightKg: 66,
        activity: 'normal',
        goal: 'maintain',
        createdAt: '2026-01-01T00:00:00.000Z',
      })
      .returning();
    const [plan] = await db
      .insert(plans)
      .values({
        profileId: profile.id,
        startDate: '2026-01-05',
        days: 1,
        createdAt: '2026-01-01T00:00:00.000Z',
      })
      .returning();
    await db.insert(mealSlots).values([
      {
        planId: plan.id,
        date: '2026-01-05',
        mealType: 'breakfast',
        recipeId: 'recipe-1',
        name: 'ごはんと味噌汁',
        kcal: 400,
        proteinG: 15,
        fatG: 8,
        carbsG: 65,
        fixed: false,
        label: null,
      },
      {
        planId: plan.id,
        date: '2026-01-05',
        mealType: 'dinner',
        recipeId: null,
        name: '外食',
        kcal: 800,
        proteinG: 30,
        fatG: 25,
        carbsG: 100,
        fixed: true,
        label: '外食',
      },
    ]);
    await db.insert(pantryItems).values([
      {
        name: '卵',
        quantity: 8,
        purchased: 10,
        unit: '個',
        expiresAt: '2026-01-09',
        createdAt: '2026-01-02T00:00:00.000Z',
      },
      {
        name: '牛乳',
        quantity: 800,
        purchased: 1000,
        unit: 'mL',
        expiresAt: '2026-01-08',
        createdAt: '2026-01-02T00:00:00.000Z',
      },
    ]);

    const { data } = openTestAppData({ legacy: await readLegacyRows(db) });

    const [saved] = await listProfiles(data);
    expect(saved).toMatchObject({
      name: 'ゆうま',
      targets: { kcal: 1900, proteinG: 90, fatG: 40, carbsG: 250 },
      avoidTags: ['卵', '乳'],
      maxPrepMin: 20,
      active: true,
      sex: 'male',
      age: 34,
      heightCm: 172,
      weightKg: 66,
      activity: 'normal',
      goal: 'maintain',
    });

    const [summary] = await listPlans(data, saved.id);
    expect(summary).toMatchObject({ startDate: '2026-01-05', days: 1 });
    // 移行した献立は、移行したプロフィールを指す。
    expect(summary.profileId).toBe(saved.id);

    const saved2 = await loadPlan(data, summary.id);
    expect(saved2?.slots).toEqual([
      {
        date: '2026-01-05',
        mealType: 'breakfast',
        recipeId: 'recipe-1',
        name: 'ごはんと味噌汁',
        label: null,
        nutrition: { kcal: 400, proteinG: 15, fatG: 8, carbsG: 65 },
        fixed: false,
      },
      {
        date: '2026-01-05',
        mealType: 'dinner',
        recipeId: null,
        name: '外食',
        label: '外食',
        nutrition: { kcal: 800, proteinG: 30, fatG: 25, carbsG: 100 },
        fixed: true,
      },
    ]);

    // パントリーは買った順のまま。
    expect(await listPantry(data)).toMatchObject([
      { name: '卵', quantity: 8, purchased: 10, unit: '個', expiresAt: '2026-01-09' },
      { name: '牛乳', quantity: 800, purchased: 1000, unit: 'mL', expiresAt: '2026-01-08' },
    ]);
  });
});
