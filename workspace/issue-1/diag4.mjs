// 丸め(roundSlot)の影響を測る: ある日の全組み合わせのうち最良の加重乖離と、
// 実際に選ばれた組み合わせの乖離を比べる。cap は考えず、候補の存在だけ見る。
import { planMeals } from './src/solver/plan.ts';
import { loadRecipePool } from './src/solver/testing.ts';
import { NUTRIENT_WEIGHTS } from './src/solver/model.ts';

const T = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const NUT = ['kcal','proteinG','fatG','carbsG'];
const RECIPES = loadRecipePool();
const r = planMeals({ recipes: RECIPES, profile: { targets: T }, startDate: '2026-01-05', days: 30 });
const byType = (t) => RECIPES.filter((x) => x.mealType === t);
const pools = ['breakfast','lunch','dinner','snack'].map(byType);
const cost = (c) => NUT.reduce((s, n) => s + NUTRIENT_WEIGHTS[n] * Math.abs(c[n] - T[n]) / T[n], 0);

let worst = 0, improved = [];
for (const day of r.days) {
  const chosen = NUT.reduce((a, n) => ({ ...a, [n]: day.actual[n] }), {});
  let best = null, bestCost = Infinity;
  for (const b of pools[0]) for (const l of pools[1]) for (const d of pools[2]) for (const s of pools[3]) {
    const c = { kcal: b.kcal+l.kcal+d.kcal+s.kcal, proteinG: b.proteinG+l.proteinG+d.proteinG+s.proteinG,
      fatG: b.fatG+l.fatG+d.fatG+s.fatG, carbsG: b.carbsG+l.carbsG+d.carbsG+s.carbsG };
    const v = cost(c);
    if (v < bestCost) { bestCost = v; best = c; }
  }
  const chosenCost = cost(chosen);
  const gap = chosenCost - bestCost;
  if (gap > 0.05) improved.push({ date: day.date, chosenCost: chosenCost.toFixed(3), bestCost: bestCost.toFixed(3), gap: gap.toFixed(3), bestKcal: best.kcal, bestP: best.proteinG.toFixed(1) });
  worst = Math.max(worst, gap);
}
console.log('days with gap>0.05:', improved.length, 'of', r.days.length, 'worst gap', worst.toFixed(3));
for (const x of improved.slice(0, 12)) console.log(' ', x.date, 'chosen', x.chosenCost, 'unconstrained-best', x.bestCost, 'kcal', x.bestKcal, 'P', x.bestP);
