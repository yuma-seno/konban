import { describe, it } from 'vitest';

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
      const period = Math.abs(result.totals.deviation[nutrient]) / result.totals.target[nutrient];
      const worst = ratios.indexOf(Math.max(...ratios));
      console.log(
        nutrient.padEnd(9),
        'mean',
        (mean * 100).toFixed(1) + '%',
        'max',
        (Math.max(...ratios) * 100).toFixed(1) + '%',
        'period',
        (period * 100).toFixed(1) + '%',
        'worstDay',
        result.days[worst].date,
        `${result.days[worst].actual[nutrient].toFixed(0)}`,
      );
    }

    // 日ごとの kcal / P と、その日の夕食
    for (const day of result.days) {
      const dinner = day.meals.find((meal) => meal.mealType === 'dinner')!;
      console.log(
        day.date,
        'kcal',
        day.actual.kcal.toFixed(0).padStart(5),
        'P',
        day.actual.proteinG.toFixed(0).padStart(3),
        'F',
        day.actual.fatG.toFixed(0).padStart(3),
        'C',
        day.actual.carbsG.toFixed(0).padStart(4),
        '| target kcal',
        day.target.kcal.toFixed(0).padStart(5),
        'C',
        day.target.carbsG.toFixed(0).padStart(4),
        '|',
        day.meals.map((meal) => `${meal.mealType.slice(0, 2)}:${meal.recipeId}`).join(' '),
      );
    }

    const usage = new Map<string, number>();
    for (const day of result.days) {
      for (const meal of day.meals) {
        const key = `${meal.mealType}:${meal.recipeId ?? meal.name}`;
        usage.set(key, (usage.get(key) ?? 0) + 1);
      }
    }
    console.log([...usage.entries()].sort((a, b) => b[1] - a[1]).map(([id, n]) => `${n}x ${id}`).join('\n'));
  });
});
