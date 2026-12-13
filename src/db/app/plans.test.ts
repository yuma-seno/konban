import { describe, expect, it } from 'vitest';

import type { MealPlan, MealSlot, MealType, NutritionTargets } from '../../solver/types';
import { openTestAppDb } from '../testing';
import { listPlans, loadLatestPlan, loadPlan, savePlan } from './plans';
import { saveProfile } from './profiles';

const nutrition = (kcal: number): NutritionTargets => ({ kcal, proteinG: 20, fatG: 10, carbsG: 40 });

function slot(
  date: string,
  mealType: MealType,
  recipeId: string | null,
  kcal: number,
  fixed = false,
): MealSlot {
  return {
    date,
    mealType,
    recipeId,
    name: recipeId ?? '外食(ラーメン)',
    nutrition: nutrition(kcal),
    fixed,
  };
}

/**
 * 献立のうち保存が読むのは `date` と `meals` だけ。日次・期間の合計は解き直しで
 * 決まる値なので、ここでは保管の対象にならない。
 */
function planOf(days: MealSlot[][]): MealPlan {
  return {
    days: days.map((meals) => ({
      date: meals[0].date,
      meals,
      actual: nutrition(0),
      target: nutrition(0),
      deviation: nutrition(0),
    })),
    totals: { target: nutrition(0), actual: nutrition(0), deviation: nutrition(0) },
    warnings: [],
  };
}

/** 保存した1食は、外食の申告だけ `label` に申告名が入って戻る。 */
const stored = (meal: MealSlot) => ({ ...meal, label: meal.recipeId === null ? meal.name : null });

async function setup() {
  const { db, sqlite } = await openTestAppDb();
  const profileId = await saveProfile(db, {
    name: 'ゆうま',
    targets: { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 },
  });
  return { db, sqlite, profileId };
}

describe('plans', () => {
  it('保存→読み出しで献立がそのまま戻る(食タイプの順に並ぶ)', async () => {
    const { db, profileId } = await setup();
    const first = slot('2026-01-05', 'breakfast', 'oats', 300);
    const dinner = slot('2026-01-05', 'dinner', 'salted-salmon-set', 640.5, true);
    const declared = slot('2026-01-06', 'lunch', null, 900, true);

    // 保存する順はばらばらでも、読み出しは日付順・食タイプ順(朝→夕)になる。
    const planId = await savePlan(db, {
      profileId,
      plan: planOf([
        [dinner, first],
        [declared],
      ]),
    });

    const loaded = await loadPlan(db, planId);
    expect(loaded).toMatchObject({ profileId, startDate: '2026-01-05', days: 2 });
    expect(loaded?.slots).toEqual([stored(first), stored(dinner), stored(declared)]);
  });

  it('同じプロフィール・期間の献立は増えない(再計算は同じ献立を書き換える)', async () => {
    const { db, profileId } = await setup();
    const before = planOf([[slot('2026-01-05', 'dinner', 'chicken-curry', 700)]]);
    const after = planOf([
      [slot('2026-01-05', 'lunch', 'oats', 400), slot('2026-01-05', 'dinner', null, 1200, true)],
    ]);

    const planId = await savePlan(db, { profileId, plan: before });
    expect(await savePlan(db, { profileId, plan: after })).toBe(planId);

    expect(await listPlans(db, profileId)).toHaveLength(1);
    expect((await loadPlan(db, planId))?.slots).toEqual(after.days[0].meals.map(stored));
  });

  it('期間が違えば別の献立。一覧は開始日の新しい順', async () => {
    const { db, profileId } = await setup();
    const later = await savePlan(db, {
      profileId,
      plan: planOf([[slot('2026-02-02', 'dinner', 'chicken-curry', 700)]]),
    });
    const earlier = await savePlan(db, {
      profileId,
      plan: planOf([[slot('2026-01-05', 'dinner', 'chicken-curry', 700)]]),
    });

    expect((await listPlans(db, profileId)).map((plan) => plan.id)).toEqual([later, earlier]);
  });

  it('プロフィールを消すと、献立と1食ずつも消える', async () => {
    const { db, sqlite, profileId } = await setup();
    const planId = await savePlan(db, {
      profileId,
      plan: planOf([[slot('2026-01-05', 'dinner', 'chicken-curry', 700)]]),
    });

    sqlite.exec(`DELETE FROM profiles WHERE id = ${profileId}`);

    expect(await loadPlan(db, planId)).toBeNull();
    expect(sqlite.prepare('SELECT count(*) AS n FROM meal_slots').get()).toEqual({ n: 0 });
  });

  it('無い id は null', async () => {
    const { db } = await setup();
    expect(await loadPlan(db, 42)).toBeNull();
  });

  it('いちばん新しい献立は、そのプロフィールの中から選ぶ', async () => {
    const { db, profileId } = await setup();
    const other = await saveProfile(db, {
      name: 'ゆう',
      targets: { kcal: 2400, proteinG: 90, fatG: 70, carbsG: 300 },
    });

    const mine = await savePlan(db, {
      profileId,
      plan: planOf([[slot('2026-01-05', 'dinner', 'chicken-curry', 700)]]),
    });
    // 別の人の、もっと新しい期間の献立。混ぜて選ぶとこちらが返ってしまう。
    await savePlan(db, {
      profileId: other,
      plan: planOf([[slot('2026-03-02', 'dinner', 'chicken-curry', 700)]]),
    });

    expect((await loadLatestPlan(db, profileId))?.id).toBe(mine);
    expect(await loadLatestPlan(db, other)).toMatchObject({ startDate: '2026-03-02' });
  });

  it('まだ献立が無いプロフィールは null', async () => {
    const { db, profileId } = await setup();
    expect(await loadLatestPlan(db, profileId)).toBeNull();
  });
});
