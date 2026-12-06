import { describe, it } from 'vitest';

import {
  DAILY_MAX_TOLERANCE_RATIO,
  DAILY_TOLERANCE_RATIO,
  PERIOD_TOLERANCE_RATIO,
} from './model';
import { planMeals } from './plan';
import { loadRecipePool } from './testing';
import { NUTRIENTS, type NutritionTargets } from './types';

const RECIPES = loadRecipePool();
const TARGET: NutritionTargets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

function measure(tune: Record<string, number>) {
  (globalThis as any).__tune = tune;
  const result = planMeals({
    recipes: RECIPES,
    profile: { targets: TARGET },
    startDate: '2026-01-05',
    days: 30,
  });
  (globalThis as any).__tune = {};
  const rows = NUTRIENTS.map((nutrient) => {
    const ratios = result.days.map(
      (day) => Math.abs(day.actual[nutrient] - TARGET[nutrient]) / TARGET[nutrient],
    );
    const mean = ratios.reduce((sum, value) => sum + value, 0) / ratios.length;
    return {
      nutrient,
      mean,
      max: Math.max(...ratios),
      period: Math.abs(result.totals.deviation[nutrient]) / result.totals.target[nutrient],
    };
  });
  const ok =
    rows.every(
      (row) =>
        row.mean <= DAILY_TOLERANCE_RATIO + 1e-9 &&
        row.max <= DAILY_MAX_TOLERANCE_RATIO + 1e-9 &&
        row.period <= PERIOD_TOLERANCE_RATIO + 1e-9,
    );
  return { rows, ok };
}

const pct = (value: number) => (value * 100).toFixed(1).padStart(5);

function line(tune: Record<string, number>) {
  const { rows, ok } = measure(tune);
  const cells = rows
    .map((row) => `${row.nutrient.slice(0, 3)} ${pct(row.mean)}/${pct(row.max)}/${pct(row.period)}`)
    .join('  ');
  return `${ok ? 'PASS' : 'FAIL'} ${JSON.stringify(tune).padEnd(46)} ${cells}`;
}

const GRID: Record<string, number>[] = [{}];
for (const carbsW of [2, 3, 5, 10]) GRID.push({ win: 0.15, carbsW });
for (const fatW of [0.2, 0.35, 0.45]) GRID.push({ win: 0.15, fatW });
for (const fatW of [0.3, 0.45]) GRID.push({ win: 0.15, fatW, carbsW: 0.6 });
for (const kcal of [1.5, 2]) GRID.push({ win: 0.15, kcal });

describe('tune', () => {
  it('grid', () => {
    for (const tune of GRID) console.log(line(tune));
  });
});
