import { planMeals } from './src/solver/plan.ts';
import { loadRecipePool } from './src/solver/testing.ts';

const RECIPES = loadRecipePool();
const targets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const r = planMeals({ recipes: RECIPES, profile: { targets }, startDate: '2026-01-05', days: 30 });
for (const d of r.days) {
  const pdev = (d.actual.proteinG - 60) / 60;
  console.log(
    d.date,
    'kcal', d.actual.kcal, 'P', d.actual.proteinG.toFixed(1), '(' + (pdev*100).toFixed(0) + '%)',
    'F', d.actual.fatG.toFixed(1), 'C', d.actual.carbsG.toFixed(1),
    '|', d.meals.map((m) => m.name).join(' / '),
  );
}
