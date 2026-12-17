import { describe, expect, it } from 'vitest';

import type { StoredMealSlot, StoredPlan } from '../data/plans';
import type { EngineRecipe, MealType, NutritionTargets } from '../solver/types';
import {
  calendarWeeks,
  dayCells,
  dayMeals,
  formatDayLabel,
  formatGap,
  formatKcal,
  formatLongDate,
  formatMealMeta,
  formatMealType,
  formatPeriodLabel,
  greetingFor,
  monthWeeks,
} from './view';

const TARGETS: NutritionTargets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

const nutrition = (kcal: number): NutritionTargets => ({
  kcal,
  proteinG: 20,
  fatG: 10,
  carbsG: 40,
});

function slot(
  date: string,
  mealType: MealType,
  recipeId: string | null,
  kcal: number,
  label: string | null = null,
): StoredMealSlot {
  return {
    date,
    mealType,
    recipeId,
    name: label ?? recipeId ?? '外食',
    label,
    nutrition: nutrition(kcal),
    fixed: recipeId === null,
  };
}

function plan(slots: StoredMealSlot[]): StoredPlan {
  return { id: 'plan-1', profileId: 'member-1', startDate: slots[0].date, days: 28, createdAt: '', slots };
}

describe('dayCells', () => {
  it('その日の食事の合計と、素の日次目標との差を出す', () => {
    const cells = dayCells(
      plan([
        slot('2026-01-05', 'breakfast', 'oats', 400),
        slot('2026-01-05', 'dinner', 'chicken', 1200),
        // 申告で 1,000 kcal 食べた日は、レシピの有無によらず合計に入る。
        slot('2026-01-06', 'dinner', null, 1000, 'ラーメン'),
      ]),
      TARGETS,
    );

    expect(cells.map((cell) => cell.date)).toEqual(['2026-01-05', '2026-01-06']);
    expect(cells[0].actual.kcal).toBe(1600);
    expect(cells[0].gap.kcal).toBe(0);
    expect(cells[1].actual.kcal).toBe(1000);
    expect(cells[1].gap.kcal).toBe(-600);
  });

  it('申告した日(レシピを持たない食事のある日)に印を付ける', () => {
    const cells = dayCells(
      plan([
        slot('2026-01-05', 'breakfast', 'oats', 400),
        slot('2026-01-06', 'dinner', null, 1000, '牛丼'),
      ]),
      TARGETS,
    );

    expect(cells.map((cell) => cell.declared)).toEqual([false, true]);
  });
});

describe('dayCells の食事ごとの状態', () => {
  it('朝・昼・夕を、無い/献立/申告に分ける', () => {
    const [cell] = dayCells(
      plan([
        slot('2026-01-05', 'breakfast', 'oats', 400),
        slot('2026-01-05', 'dinner', null, 1000, '牛丼'),
      ]),
      TARGETS,
    );

    expect(cell.meals).toEqual({ breakfast: 'planned', lunch: 'none', dinner: 'declared' });
  });
});

describe('monthWeeks', () => {
  it('月の1日から末日までを日曜始まりで並べ、献立の無い日は印を持たない', () => {
    // 2026年2月1日は日曜。28日まで。
    const cells = dayCells(
      plan([slot('2026-02-10', 'dinner', 'chicken', 600)]),
      TARGETS,
    );
    const weeks = monthWeeks(2026, 2, cells);

    expect(weeks).toHaveLength(4);
    expect(weeks[0][0]).toMatchObject({ date: '2026-02-01', dayOfMonth: 1, cell: null });
    expect(weeks[1][1]).toMatchObject({ date: '2026-02-09', dayOfMonth: 9, cell: null });
    expect(weeks[1][2]).toMatchObject({ date: '2026-02-10', dayOfMonth: 10 });
    expect(weeks[1][2]?.cell?.date).toBe('2026-02-10');
  });

  it('月初の曜日ぶんを空の枠で埋める(水曜始まりの月)', () => {
    // 2026年4月1日は水曜。前を3枠、後ろを2枠ぶん埋める。
    const weeks = monthWeeks(2026, 4, []);
    expect(weeks[0].map((day) => day?.dayOfMonth ?? null)).toEqual([null, null, null, 1, 2, 3, 4]);
    expect(weeks.at(-1)?.map((day) => day?.dayOfMonth ?? null)).toEqual([26, 27, 28, 29, 30, null, null]);
  });
});

describe('calendarWeeks', () => {
  it('日曜始まりの週に並べ、期間の前後は空の枠で埋める', () => {
    // 2026年1月5日は月曜。28日ぶんなので、前を1枠、後ろを6枠ぶん埋める。
    const cells = dayCells(
      plan(
        Array.from({ length: 4 }, (_, week) =>
          slot(`2026-01-${String(5 + week * 7).padStart(2, '0')}`, 'dinner', 'chicken', 600),
        ),
      ),
      TARGETS,
    );

    const weeks = calendarWeeks(cells);
    expect(weeks[0].map((cell) => cell?.dayOfMonth ?? null)).toEqual([
      null,
      5,
      12,
      19,
      26,
      null,
      null,
    ]);
  });

  it('カードが無ければ空(期間のない献立でも落ちない)', () => {
    expect(calendarWeeks([])).toEqual([]);
  });
});

describe('dayMeals', () => {
  const recipes = new Map<string, EngineRecipe>([
    [
      'chicken',
      {
        id: 'chicken',
        name: '鶏むねの照り焼き',
        mealType: 'dinner',
        kcal: 650,
        proteinG: 40,
        fatG: 20,
        carbsG: 60,
        prepMin: 20,
        tags: [],
        ingredients: [],
      },
    ],
  ]);
  const steps = new Map([['chicken', ['鶏むねを切る', '焼いてたれを絡める']]]);

  it('レシピの食事は保存した名前と、レシピの調理時間・手順を出す', () => {
    // 名前は保存した1食が持つ(レシピDBの版が上がってレシピが消えても表示が残る)。
    const saved = { ...slot('2026-01-05', 'dinner', 'chicken', 650), name: '鶏むねの照り焼き' };
    const [meal] = dayMeals(plan([saved]), '2026-01-05', recipes, steps);

    expect(meal).toMatchObject({
      name: '鶏むねの照り焼き',
      prepMin: 20,
      steps: ['鶏むねを切る', '焼いてたれを絡める'],
      missing: false,
    });
    expect(meal.slot.nutrition.kcal).toBe(650);
  });

  it('申告の食事は label を名前として出し、手順を持たない', () => {
    const [meal] = dayMeals(
      plan([slot('2026-01-06', 'dinner', null, 900, '飲み会')]),
      '2026-01-06',
      recipes,
      steps,
    );

    // 申告はレシピを持たないのが当たり前なので、消えたレシピとは区別する。
    expect(meal).toMatchObject({ name: '飲み会', prepMin: null, steps: [], missing: false });
  });

  it('最新のレシピDBに無いレシピは、名前と栄養だけ残して消えたと伝える', () => {
    const saved = { ...slot('2026-01-05', 'dinner', 'retired', 650), name: '昔の照り焼き' };
    const [meal] = dayMeals(plan([saved]), '2026-01-05', recipes, steps);

    // レシピDBの版が上がってレシピが消えても、保存した献立の表示と栄養は残る。
    expect(meal).toMatchObject({ name: '昔の照り焼き', prepMin: null, steps: [], missing: true });
    expect(meal.slot.nutrition.kcal).toBe(650);
  });

  it('その日の枠だけを返す', () => {
    const meals = dayMeals(
      plan([
        slot('2026-01-05', 'dinner', 'chicken', 650),
        slot('2026-01-06', 'dinner', 'chicken', 650),
      ]),
      '2026-01-05',
      recipes,
      steps,
    );

    expect(meals.map((meal) => meal.slot.date)).toEqual(['2026-01-05']);
  });
});

describe('表記', () => {
  it('日付は月日と曜日で出す', () => {
    expect(formatDayLabel('2026-01-05')).toBe('1月5日(月)');
  });

  it('期間は年が同じなら終わり側の年を省く', () => {
    expect(formatPeriodLabel('2026-01-05', '2026-02-01')).toBe('2026年1月5日 〜 2月1日');
    expect(formatPeriodLabel('2025-12-20', '2026-01-16')).toBe('2025年12月20日 〜 2026年1月16日');
  });

  it('kcal は桁区切り、差は符号つき', () => {
    expect(formatKcal(1580.4)).toBe('1,580');
    expect(formatGap(-20.3)).toBe('-20');
    expect(formatGap(15)).toBe('+15');
    expect(formatGap(0.2)).toBe('±0');
  });

  it('ホームの日付は曜日まで書く', () => {
    expect(formatLongDate('2026-01-05')).toBe('1月5日 月曜日');
  });

  it('食タイプは日本語で出す', () => {
    expect(formatMealType('breakfast')).toBe('朝食');
    expect(formatMealType('snack')).toBe('間食');
  });

  it('挨拶は時間帯で変わる', () => {
    expect(greetingFor(6)).toBe('おはよう');
    expect(greetingFor(12)).toBe('こんにちは');
    expect(greetingFor(21)).toBe('こんばんは');
    // 深夜はまだ前の晩の続きとして扱う。
    expect(greetingFor(2)).toBe('こんばんは');
  });

  it('1食の栄養は1行にまとめ、小数は丸める', () => {
    expect(
      formatMealMeta({ kcal: 900.4, proteinG: 41.6, fatG: 16, carbsG: 71.5 }),
    ).toBe('900 kcal ・ P 42 ・ F 16 ・ C 72');
  });
});
