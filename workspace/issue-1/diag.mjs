import { planMeals } from './src/solver/plan.ts';
import { loadRecipePool } from './src/solver/testing.ts';
import { DAILY_TOLERANCE_RATIO, DAILY_MAX_TOLERANCE_RATIO, PERIOD_TOLERANCE_RATIO } from './src/solver/model.ts';

const RECIPES = loadRecipePool();
const targets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const r = planMeals({ recipes: RECIPES, profile: { targets }, startDate: '2026-01-05', days: 30 });
for (const n of ['kcal','proteinG','fatG','carbsG']) {
  const ratios = r.days.map((d) => Math.abs(d.actual[n] - targets[n]) / targets[n]);
  const mean = ratios.reduce((a,b)=>a+b,0)/ratios.length;
  console.log(n, 'mean', mean.toFixed(4), 'max', Math.max(...ratios).toFixed(4), 'period', (Math.abs(r.totals.deviation[n])/r.totals.target[n]).toFixed(4));
}
const poolByType = {};
for (const rec of RECIPES) (poolByType[rec.mealType] ??= []).push(rec.kcal);
for (const [k,v] of Object.entries(poolByType)) console.log(k, v.length, 'kcal range', Math.min(...v), Math.max(...v));
console.log('warnings', r.warnings);
