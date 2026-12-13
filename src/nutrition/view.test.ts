import { describe, expect, it } from 'vitest';

import type { StoredMealSlot, StoredPlan } from '../data/plans';
import type { EngineRecipe } from '../solver/types';
import { fillAmounts } from './nutrients';
import { fiberTargetG, referenceIntakes } from './reference';
import {
  monthResultView,
  monthView,
  nutritionInput,
  todayDate,
  todayView,
  weekRange,
  weekView,
  type NutritionInput,
} from './view';

const TARGETS = { kcal: 1900, proteinG: 93, fatG: 42, carbsG: 254 };

/** レシピ1品。栄養素は「1食で 1/3 日ぶん」程度の値にしてある。 */
function recipe(id: string, overrides: Partial<EngineRecipe> = {}): EngineRecipe {
  return {
    id,
    name: id,
    mealType: 'dinner',
    kcal: 633,
    proteinG: 31,
    fatG: 14,
    carbsG: 85,
    prepMin: 20,
    fiberG: 6,
    saltG: 2.1,
    tags: [],
    ingredients: [],
    ...overrides,
  };
}

const RECIPES = new Map<string, EngineRecipe>([
  ['r1', recipe('r1', { nutrients: fillAmounts({ vitaminA: 350, iron: 5, calcium: 300, salt: 2.1 }) })],
  ['r2', recipe('r2', { nutrients: fillAmounts({ vitaminA: 350, iron: 5, calcium: 300, salt: 2.1 }) })],
  ['r3', recipe('r3', { nutrients: fillAmounts({ vitaminA: 350, iron: 5, calcium: 300, salt: 2.1 }) })],
]);

/** 1日3食。申告(`recipeId: null`)を混ぜられる。 */
function daySlots(date: string, declaredNutrition = false): StoredMealSlot[] {
  const mealTypes = ['breakfast', 'lunch', 'dinner'] as const;
  return mealTypes.map((mealType, index) => ({
    date,
    mealType,
    recipeId: declaredNutrition ? null : `r${index + 1}`,
    name: declaredNutrition ? '外食' : `r${index + 1}`,
    nutrition: { kcal: 633, proteinG: 31, fatG: 14, carbsG: 85 },
    fixed: false,
    label: declaredNutrition ? '外食' : null,
  }));
}

/** 今日を 12月12日(木)とした献立。1日から今日まで。 */
function plan(days: number, options: { declaredDays?: number[] } = {}): StoredPlan {
  const slots: StoredMealSlot[] = [];
  for (let day = 1; day <= days; day += 1) {
    const date = `2025-12-${String(day).padStart(2, '0')}`;
    slots.push(...daySlots(date, options.declaredDays?.includes(day) ?? false));
  }
  return { id: 'plan-1', profileId: 'member-1', startDate: '2025-12-01', days, createdAt: '2025-12-01T00:00:00Z', slots };
}

const TODAY = '2025-12-12';

function input(options: { declaredDays?: number[] } = {}): NutritionInput {
  return {
    plan: plan(28, options),
    recipes: RECIPES,
    targets: TARGETS,
    fiberG: fiberTargetG('female', 34),
    saltG: 6.5,
    reference: referenceIntakes('female', 34),
  };
}

describe('nutritionInput', () => {
  const profile = { sex: 'female' as const, age: 34, targets: TARGETS };

  it('年齢と性別がそろっていれば、基準値を引いた入力を返す', () => {
    const built = nutritionInput({ profile, plan: plan(3), recipes: RECIPES });

    expect(built).not.toBeNull();
    expect(built?.reference.iron.amount).toBe(10.5);
    expect(built?.saltG).toBe(6.5);
    expect(built?.fiberG).toBe(fiberTargetG('female', 34));
  });

  it('性別か年齢が無ければ null(既定値で基準値を偽らない)', () => {
    expect(nutritionInput({ profile: { ...profile, sex: null }, plan: plan(3), recipes: RECIPES })).toBeNull();
    expect(nutritionInput({ profile: { ...profile, age: null }, plan: plan(3), recipes: RECIPES })).toBeNull();
  });
});

describe('todayDate', () => {
  it('端末の年月日を YYYY-MM-DD で返す(UTC に寄せない)', () => {
    expect(todayDate(new Date(2025, 11, 12, 23, 30))).toBe('2025-12-12');
  });
});

describe('todayView', () => {
  it('その日の3食を合計し、目標との差を残りとして出す', () => {
    const view = todayView(input(), TODAY);

    expect(view.energy).toEqual({ actual: 633 * 3, target: 1900, remaining: 1900 - 633 * 3 });
    expect(view.macros.map((row) => row.label)).toEqual(['たんぱく質', '脂質', '炭水化物']);
    expect(view.macros[0]).toMatchObject({ actual: 93, target: 93 });
  });

  it('ビタミンとミネラルは充足率の行になり、食塩は上限として扱う', () => {
    const view = todayView(input(), TODAY);

    expect(view.vitamins).toHaveLength(8);
    expect(view.minerals).toHaveLength(13);
    const calcium = view.minerals.find((row) => row.nutrient === 'calcium');
    expect(calcium).toMatchObject({ actual: 900, reference: 650 });
    expect(view.minerals.find((row) => row.nutrient === 'salt')?.kind).toBe('limit');
  });

  it('申告した食事はビタミン・ミネラルが 0 として足される(PFC だけ数える)', () => {
    const declared = todayView(input({ declaredDays: [12] }), TODAY);

    expect(declared.energy.actual).toBe(633 * 3);
    expect(declared.vitamins[0].actual).toBe(0);
  });
});

describe('weekRange', () => {
  it('月曜始まりの週を返す(デザイン 05 の棒グラフの並び)', () => {
    // 2025-12-12 は金曜。
    expect(weekRange('2025-12-12')).toEqual({ start: '2025-12-08', end: '2025-12-14' });
    expect(weekRange('2025-12-08')).toEqual({ start: '2025-12-08', end: '2025-12-14' });
    // 日曜は前の週の月曜から。
    expect(weekRange('2025-12-14')).toEqual({ start: '2025-12-08', end: '2025-12-14' });
  });
});

describe('weekView', () => {
  const view = weekView(input(), TODAY);

  it('月〜日の7本の棒を、今日までの実績と先の日の空きで返す', () => {
    expect(view.days.map((day) => day.label)).toEqual(['月', '火', '水', '木', '金', '土', '日']);
    expect(view.remainingDays).toBe(2);
    expect(view.days.filter((day) => !day.future)).toHaveLength(5);
  });

  it('充足率は今日までの実績と、その日数ぶんの目標で見る', () => {
    // 12月8日〜12日までの5日ぶん。1日 1,899 kcal に対して目標 1,900 kcal。
    expect(view.summary.days).toBe(5);
    expect(view.rows[0]).toMatchObject({ label: 'エネルギー', actual: 633 * 3 * 5 });
    expect(view.rows[0].ratio).toBeCloseTo((633 * 3 * 5) / (1900 * 5));
  });

  it('7日の合計は、経過日数の目標との差を kcal で出す', () => {
    expect(view.totalGapKcal).toBe(633 * 3 * 5 - 1900 * 5);
  });
});

describe('monthView', () => {
  const view = monthView(input(), TODAY);

  it('月の合計は、実績と31日分の目標を並べる', () => {
    expect(view.daysInMonth).toBe(31);
    expect(view.elapsedDays).toBe(12);
    expect(view.summary.totals.kcal).toBe(633 * 3 * 12);
    expect(view.summary.targets.kcal).toBe(1900 * 31);
    expect(view.summary.ratios.kcal).toBeCloseTo((633 * 3 * 12) / (1900 * 31));
  });

  it('このペースなら月末に何%かを出す', () => {
    expect(view.projectionPercent).toBe(Math.round(((633 * 3) / 1900) * 100));
  });

  it('ビタミン・ミネラルも31日分の目標で並べる', () => {
    const calcium = view.microRows.find((row) => row.key === 'calcium');
    expect(calcium).toMatchObject({ target: 650 * 31 });
    expect(calcium?.actual).toBeCloseTo(900 * 12);
  });

  it('少なめのものは、経過日数の目標に対して足りない順に3つ', () => {
    // この献立の栄養素はビタミンA・鉄・カルシウムしか値を持たない。残りは 0 なので、
    // 足りない側に並ぶ。割合が小さい順で、8割未満だけが3つまで出る。
    expect(view.lowRows).toHaveLength(3);
    for (const row of view.lowRows) {
      expect(row.ratio).toBeLessThan(0.8);
    }
    const ratios = view.lowRows.map((row) => row.ratio);
    expect(ratios).toEqual([...ratios].sort((a, b) => a - b));
  });
});

describe('monthResultView', () => {
  it('月を通した割合を出し、足りない栄養素を名指しする', () => {
    const result = monthResultView(input(), TODAY);

    // 12日分の実績を12日分の目標で割る(月末に開けば31日分どうしになる)。
    expect(result.percent).toBe(Math.round(((633 * 3) / 1900) * 100));
    expect(result.basisDays).toBe(12);
    expect(result.rows.map((row) => row.label)).toEqual([
      'エネルギー',
      'たんぱく質',
      '脂質',
      '炭水化物',
      '食物繊維',
      '食塩相当量',
    ]);
    expect(result.shortfalls).toHaveLength(3);
    for (const row of result.shortfalls) {
      expect(row.kind).toBe('target');
      expect(row.ratio).toBeLessThan(0.8);
    }
  });
});
