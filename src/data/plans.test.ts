import { describe, expect, it } from 'vitest';

import type { MealPlan, MealSlot, MealType, NutritionTargets } from '../solver/types';
import { emptyUserData, parseUserData } from './document';
import { listPlans, loadLatestPlan, loadPlan, savePlan } from './plans';
import { saveProfile } from './profiles';
import { openTestAppData } from './testing';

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
  const { data, file } = openTestAppData();
  const profileId = await saveProfile(data, {
    name: 'ゆうま',
    targets: { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 },
  });
  return { data, profileId, file };
}

/** 端末に残った文書を、開き直したデータ層から読む(アプリを立ち上げ直したのと同じ)。 */
function reopen(content: string | null) {
  return openTestAppData({ local: parseUserData(content ?? '') ?? emptyUserData() }).data;
}

describe('plans', () => {
  it('保存→読み出しで献立がそのまま戻る(食タイプの順に並ぶ)', async () => {
    const { data, profileId } = await setup();
    const first = slot('2026-01-05', 'breakfast', 'oats', 300);
    const dinner = slot('2026-01-05', 'dinner', 'salted-salmon-set', 640.5, true);
    const declared = slot('2026-01-06', 'lunch', null, 900, true);

    // 保存する順はばらばらでも、読み出しは日付順・食タイプ順(朝→夕)になる。
    const planId = await savePlan(data, {
      profileId,
      plan: planOf([
        [dinner, first],
        [declared],
      ]),
    });

    const loaded = await loadPlan(data, planId);
    expect(loaded).toMatchObject({ profileId, startDate: '2026-01-05', days: 2 });
    expect(loaded?.slots).toEqual([stored(first), stored(dinner), stored(declared)]);
  });

  it('同じプロフィール・期間の献立は増えない(再計算は同じ献立を書き換える)', async () => {
    const { data, profileId } = await setup();
    const before = planOf([[slot('2026-01-05', 'dinner', 'chicken-curry', 700)]]);
    const after = planOf([
      [slot('2026-01-05', 'lunch', 'oats', 400), slot('2026-01-05', 'dinner', null, 1200, true)],
    ]);

    const planId = await savePlan(data, { profileId, plan: before });
    const [created] = await listPlans(data, profileId);
    expect(await savePlan(data, { profileId, plan: after })).toBe(planId);

    expect(await listPlans(data, profileId)).toHaveLength(1);
    expect((await loadPlan(data, planId))?.slots).toEqual(after.days[0].meals.map(stored));
    // 期間を組み直しても、献立が増えたわけではない。作った時刻は変えない。
    expect((await loadPlan(data, planId))?.createdAt).toBe(created.createdAt);
  });

  it('期間が違えば別の献立。一覧は開始日の新しい順', async () => {
    const { data, profileId } = await setup();
    const later = await savePlan(data, {
      profileId,
      plan: planOf([[slot('2026-02-02', 'dinner', 'chicken-curry', 700)]]),
    });
    const earlier = await savePlan(data, {
      profileId,
      plan: planOf([[slot('2026-01-05', 'dinner', 'chicken-curry', 700)]]),
    });

    expect((await listPlans(data, profileId)).map((plan) => plan.id)).toEqual([later, earlier]);
  });

  it('無い id は null', async () => {
    const { data } = await setup();
    expect(await loadPlan(data, 'いない-id')).toBeNull();
  });

  it('いちばん新しい献立は、そのプロフィールの中から選ぶ', async () => {
    const { data, profileId } = await setup();
    const other = await saveProfile(data, {
      name: 'ゆう',
      targets: { kcal: 2400, proteinG: 90, fatG: 70, carbsG: 300 },
    });

    const mine = await savePlan(data, {
      profileId,
      plan: planOf([[slot('2026-01-05', 'dinner', 'chicken-curry', 700)]]),
    });
    // 別の人の、もっと新しい期間の献立。混ぜて選ぶとこちらが返ってしまう。
    await savePlan(data, {
      profileId: other,
      plan: planOf([[slot('2026-03-02', 'dinner', 'chicken-curry', 700)]]),
    });

    expect((await loadLatestPlan(data, profileId))?.id).toBe(mine);
    expect(await loadLatestPlan(data, other)).toMatchObject({ startDate: '2026-03-02' });
  });

  it('まだ献立が無いプロフィールは null', async () => {
    const { data, profileId } = await setup();
    expect(await loadLatestPlan(data, profileId)).toBeNull();
  });

  it('日数のない献立は保存しない(期間が決まらない)', async () => {
    const { data, profileId } = await setup();
    await expect(
      savePlan(data, { profileId, plan: { ...planOf([]), days: [] } }),
    ).rejects.toThrow('plan.days');
  });

  it('端末に書いた内容は、開き直したデータ層からも同じように読める', async () => {
    const { data, profileId, file } = await setup();
    const meals = [slot('2026-01-05', 'dinner', null, 900, true)];
    const planId = await savePlan(data, { profileId, plan: planOf([meals]) });

    expect(await loadPlan(reopen(file.content), planId)).toMatchObject({
      id: planId,
      profileId,
      startDate: '2026-01-05',
      days: 1,
      slots: [stored(meals[0])],
    });
  });
});
