import { describe, it } from 'vitest';

import { NUTRIENT_WEIGHTS } from './model';
import { planMeals } from './plan';
import { loadRecipePool } from './testing';
import { NUTRIENTS } from './types';

const RECIPES = loadRecipePool();
const TARGET = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

describe('measure', () => {
  it('deviations', () => {
    const byType = new Map<string, number>();
    for (const recipe of RECIPES) byType.set(recipe.mealType, (byType.get(recipe.mealType) ?? 0) + 1);
    console.log('pool', RECIPES.length, [...byType.entries()]);

    const start = Date.now();
    const result = planMeals({
      recipes: RECIPES,
      profile: { targets: TARGET },
      startDate: '2026-01-05',
      days: 30,
    });
    console.log('elapsed ms', Date.now() - start);

    for (const nutrient of NUTRIENTS) {
      const ratios = result.days.map(
        (day) => Math.abs(day.actual[nutrient] - TARGET[nutrient]) / TARGET[nutrient],
      );
      const mean = ratios.reduce((sum, value) => sum + value, 0) / ratios.length;
      const weighted =
        result.days.reduce(
          (sum, day) =>
            sum +
            (Math.abs(day.actual[nutrient] - TARGET[nutrient]) * NUTRIENT_WEIGHTS[nutrient]) /
              TARGET[nutrient],
          0,
        ) / result.days.length;
      const period =
        Math.abs(result.totals.deviation[nutrient]) / result.totals.target[nutrient];
      console.log(
        nutrient,
        'mean',
        (mean * 100).toFixed(1) + '%',
        'max',
        (Math.max(...ratios) * 100).toFixed(1) + '%',
        'period',
        (period * 100).toFixed(1) + '%',
        'weighted-day-mean',
        weighted.toFixed(3),
      );
    }

    const last = result.days[result.days.length - 1];
    console.log('day30 target kcal', last.target.kcal.toFixed(1), 'protein', last.target.proteinG.toFixed(1));
    console.log(
      'clamped days',
      result.days.filter(
        (day) =>
          day.target.kcal > TARGET.kcal * 1.199 ||
          day.target.proteinG > TARGET.proteinG * 1.199,
      ).length,
    );
  });
});
