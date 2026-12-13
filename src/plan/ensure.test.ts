import { describe, expect, it } from 'vitest';

import { loadPlan, listPlans } from '../data/plans';
import { loadProfile, saveProfile } from '../data/profiles';
import { openTestAppData } from '../data/testing';
import type { EngineRecipe, NutritionTargets } from '../solver/types';
import { DEFAULT_PLAN_DAYS, ensurePlanForDate, findPlanForDate, todayDate } from './ensure';

const TARGETS: NutritionTargets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

function recipe(id: string, mealType: string, kcal: number, proteinG: number): EngineRecipe {
  return {
    id,
    name: id,
    mealType,
    kcal,
    proteinG,
    fatG: kcal * 0.05,
    carbsG: kcal * 0.15,
    prepMin: 10,
    tags: [],
    ingredients: [],
  };
}

/**
 * 食タイプごとに2品ずつ。反復上限は窓(7日)より品数が少ないぶん緩むので、
 * 28日を組める最小限のプール。
 */
const RECIPES: EngineRecipe[] = [
  recipe('oats', 'breakfast', 350, 12),
  recipe('toast', 'breakfast', 300, 8),
  recipe('rice-bowl', 'lunch', 500, 20),
  recipe('soba', 'lunch', 450, 18),
  recipe('chicken', 'dinner', 650, 40),
  recipe('salmon', 'dinner', 600, 35),
  recipe('yogurt', 'snack', 150, 10),
  recipe('nuts', 'snack', 200, 6),
];

async function setup() {
  const { data } = openTestAppData();
  const profileId = await saveProfile(data, { name: 'ゆうま', targets: TARGETS });
  const profile = await loadProfile(data, profileId);
  if (!profile) throw new Error('プロフィールを保存できませんでした');
  return { data, profile };
}

describe('ensurePlanForDate', () => {
  it('初回は今日から既定の日数を組み、保存して読み出せる', async () => {
    const { data, profile } = await setup();

    const { plan, warnings } = await ensurePlanForDate({
      data,
      recipes: RECIPES,
      profile,
      today: '2026-01-05',
    });

    expect(plan.startDate).toBe('2026-01-05');
    expect(plan.days).toBe(DEFAULT_PLAN_DAYS);
    // 4食ぶんの枠が全日に埋まる。
    expect(plan.slots).toHaveLength(DEFAULT_PLAN_DAYS * 4);
    expect(plan.slots[0].date).toBe('2026-01-05');
    expect(plan.slots[plan.slots.length - 1].date).toBe('2026-02-01');
    // 固定した食事は無いので、注意書きも無い。
    expect(warnings).toEqual([]);

    // 保存されていて、読み直しても同じ献立が返る。
    expect((await listPlans(data, profile.id)).map((saved) => saved.id)).toEqual([plan.id]);
    expect(await loadPlan(data, plan.id)).toStrictEqual(plan);
  });

  it('今日が期間に入っていれば組み直さない', async () => {
    const { data, profile } = await setup();
    const first = await ensurePlanForDate({
      data,
      recipes: RECIPES,
      profile,
      today: '2026-01-05',
    });

    const again = await ensurePlanForDate({
      data,
      recipes: RECIPES,
      profile,
      today: '2026-01-20',
    });

    expect(again.plan.id).toBe(first.plan.id);
    expect(again.warnings).toEqual([]);
    expect(await listPlans(data, profile.id)).toHaveLength(1);
  });

  it('期間が過ぎていれば、今日から組み直して別の献立として残す', async () => {
    const { data, profile } = await setup();
    const first = await ensurePlanForDate({
      data,
      recipes: RECIPES,
      profile,
      today: '2026-01-05',
    });

    // 1月5日から28日は 2月1日まで。その翌日は期間外。
    const next = await ensurePlanForDate({
      data,
      recipes: RECIPES,
      profile,
      today: '2026-02-02',
    });

    expect(next.plan.id).not.toBe(first.plan.id);
    expect(next.plan.startDate).toBe('2026-02-02');
    expect((await listPlans(data, profile.id)).map((saved) => saved.startDate)).toEqual([
      '2026-02-02',
      '2026-01-05',
    ]);
  });
});

describe('findPlanForDate', () => {
  const plans = [
    { id: 'plan-2', profileId: 'member-1', startDate: '2026-01-05', days: 28, createdAt: '' },
    { id: 'plan-1', profileId: 'member-1', startDate: '2025-12-01', days: 28, createdAt: '' },
  ];

  it('期間の初日と末日を含む', () => {
    expect(findPlanForDate(plans, '2026-01-05')?.id).toBe('plan-2');
    expect(findPlanForDate(plans, '2026-02-01')?.id).toBe('plan-2');
  });

  it('期間の外は null', () => {
    expect(findPlanForDate(plans, '2026-02-02')).toBeNull();
    expect(findPlanForDate(plans, '2025-11-30')).toBeNull();
  });
});

describe('todayDate', () => {
  it('端末のローカル日付を返す(UTC に寄せない)', () => {
    // 日本では 1月5日の 23:30。UTC では同日 14:30 だが、端末の日付は 1月5日。
    expect(todayDate(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
    // 1月1日の 08:00 は UTC では前年 12月31日。端末の日付は 1月1日。
    expect(todayDate(new Date(2026, 0, 1, 8, 0))).toBe('2026-01-01');
  });
});
