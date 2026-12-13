import { describe, expect, it } from 'vitest';

import { fillAmounts, zeroAmounts } from './nutrients';
import {
  dailyReferenceOf,
  dailySummary,
  dayIntake,
  emptyDayIntake,
  microPeriod,
  periodSummary,
  periodTotals,
  projectedPercent,
  type DayIntake,
  type SummaryAmounts,
} from './intake';
import { referenceIntakes } from './reference';

const INTAKES = referenceIntakes('female', 34);
const DAILY = dailySummary({ targets: { kcal: 1900, proteinG: 93, fatG: 42, carbsG: 254 }, fiberG: 18, saltG: 6.5 });

/** 同じ値を `days` 日ぶん並べた集計。 */
function repeated(amounts: SummaryAmounts, days: number, micros = zeroAmounts()): DayIntake[] {
  return Array.from({ length: days }, (_, index) =>
    dayIntake(`2025-12-${String(index + 1).padStart(2, '0')}`, amounts, micros),
  );
}

describe('periodSummary', () => {
  it('月の合計は、実績と31日分の目標を並べる(デザイン 09 の「12月の合計」)', () => {
    const days = repeated(DAILY, 12);
    const summary = periodSummary(days, DAILY, 31);

    expect(summary.days).toBe(12);
    expect(summary.totals.kcal).toBe(1900 * 12);
    expect(summary.targets.kcal).toBe(1900 * 31);
    expect(summary.ratios.kcal).toBeCloseTo(12 / 31);
  });

  it('「このペースなら、月末に 93%」は経過日数の目標で見る', () => {
    // 12日で 36% の進み方なら、月末には 36% × 31/12 ≒ 93%。
    const days = repeated(DAILY, 12).map((day) => ({
      ...day,
      summary: { ...day.summary, kcal: 1900 * 0.93 },
    }));
    const summary = periodSummary(days, DAILY, 31);

    expect(summary.ratios.kcal).toBeCloseTo((12 * 0.93) / 31);
    expect(projectedPercent(summary.paceRatios.kcal)).toBe(93);
  });

  it('週は7日ぶんの目標で見る', () => {
    const days = repeated(DAILY, 7);
    const summary = periodSummary(days, DAILY, 7);
    expect(summary.ratios.kcal).toBeCloseTo(1);
  });

  it('実績の無い日は合計に入らない(献立は今日までしか無い)', () => {
    const days = [dayIntake('2025-12-01', DAILY, zeroAmounts()), emptyDayIntake('2025-12-02')];
    const summary = periodSummary(days.slice(0, 1), DAILY, 31);
    expect(summary.days).toBe(1);
    expect(summary.totals.kcal).toBe(1900);
  });

  it('繰り越しはしない。前の日に足りなくても、次の日の目標は減らない', () => {
    const short = { ...DAILY, kcal: 1000 };
    const days = [dayIntake('2025-12-01', short, zeroAmounts()), dayIntake('2025-12-02', DAILY, zeroAmounts())];
    const summary = periodSummary(days, DAILY, 2);

    expect(summary.paceTargets.kcal).toBe(DAILY.kcal * 2);
    expect(summary.paceRatios.kcal).toBeCloseTo((1000 + 1900) / (1900 * 2));
  });
});

describe('periodTotals', () => {
  it('食物繊維と食塩も一緒に足す', () => {
    const day = { ...DAILY, fiberG: 18.2, saltG: 6.4 };
    const total = periodTotals([dayIntake('2025-12-01', day, zeroAmounts())]);
    expect(total.fiberG).toBeCloseTo(18.2);
    expect(total.saltG).toBeCloseTo(6.4);
  });
});

describe('microPeriod', () => {
  const reference = dailyReferenceOf(INTAKES);

  it('ビタミン・ミネラルの月合計は、基準値を31日ぶんに増やして比べる', () => {
    const micros = fillAmounts({ vitaminA: 350, iron: 5.25, calcium: 325 });
    const period = microPeriod(repeated(DAILY, 12, micros), reference, 31);

    expect(period.totals.vitaminA).toBeCloseTo(4200);
    expect(period.targets.vitaminA).toBeCloseTo(700 * 31);
    expect(period.ratios.vitaminA).toBeCloseTo(4200 / (700 * 31));
  });

  it('経過日数で見ると「足りていない栄養素」が分かる', () => {
    const micros = fillAmounts({ vitaminD: 4.2, iron: 7.5, calcium: 480 });
    const period = microPeriod(repeated(DAILY, 12, micros), reference, 31);

    expect(period.paceRatios.vitaminD).toBeCloseTo(4.2 / 8.5);
    expect(period.paceRatios.iron).toBeCloseTo(7.5 / 10.5);
    expect(period.paceRatios.calcium).toBeCloseTo(480 / 650);
    // 期間の目標(31日分)では、同じ実績でもっと小さい割合になる。
    expect(period.ratios.iron).toBeLessThan(period.paceRatios.iron);
  });

  it('集計する日が無ければ 0 のままで、割合も 0(0除算しない)', () => {
    const period = microPeriod([], reference, 31);
    expect(period.totals.vitaminA).toBe(0);
    expect(period.ratios.vitaminA).toBe(0);
  });
});
