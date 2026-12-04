// 反復上限を守ったうえで、その日の最良の組み合わせ(整数)と実際の選択を比べる。
// 履歴は実際の献立のものを使う(反実仮想としての下限)。
import { planMeals } from './src/solver/plan.ts';
import { loadRecipePool } from './src/solver/testing.ts';
import { NUTRIENT_WEIGHTS, repeatCap, addDays } from './src/solver/model.ts';

const T = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const NUT = ['kcal','proteinG','fatG','carbsG'];
const RECIPES = loadRecipePool();
const byId = new Map(RECIPES.map((x) => [x.id, x]));
const r = planMeals({ recipes: RECIPES, profile: { targets: T }, startDate: '2026-01-05', days: 30 });
const pools = ['breakfast','lunch','dinner','snack'].map((t) => RECIPES.filter((x) => x.mealType === t));
const cost = (c, target) => NUT.reduce((s, n) => s + NUTRIENT_WEIGHTS[n] * Math.abs(c[n] - target[n]) / target[n], 0);

const rows = [];
for (const [i, day] of r.days.entries()) {
  // 反復上限: 同じ食タイプで、直近6日(当日を含めない)に使われた回数。
  const allowed = pools.map((pool) => {
    const cap = repeatCap(pool.length);
    return pool.filter((recipe) => {
      let used = 0;
      for (let k = Math.max(0, i - 6); k < i; k += 1) {
        const prev = r.days[k].meals.find((m) => m.mealType === recipe.mealType);
        if (prev?.recipeId === recipe.id) used += 1;
      }
      return used < cap;
    });
  });
  let best = Infinity, bestKcal = 0;
  for (const b of allowed[0]) for (const l of allowed[1]) for (const d of allowed[2]) for (const s of allowed[3]) {
    const c = { kcal: b.kcal+l.kcal+d.kcal+s.kcal, proteinG: b.proteinG+l.proteinG+d.proteinG+s.proteinG,
      fatG: b.fatG+l.fatG+d.fatG+s.fatG, carbsG: b.carbsG+l.carbsG+d.carbsG+s.carbsG };
    const v = cost(c, day.target);
    if (v < best) { best = v; bestKcal = c.kcal; }
  }
  rows.push({ date: day.date, chosen: cost(day.actual, day.target), best, bestKcal, targetKcal: day.target.kcal });
}
const gaps = rows.map((x) => x.best - x.chosen);
console.log('mean chosen', (rows.reduce((s,x)=>s+x.chosen,0)/rows.length).toFixed(3), 'mean cap-best', (rows.reduce((s,x)=>s+x.best,0)/rows.length).toFixed(3));
for (const x of rows.slice(0, 30)) console.log(x.date, 'chosen', x.chosen.toFixed(3), 'cap-best', x.best.toFixed(3), 'bestKcal', x.bestKcal, 'targetKcal', x.targetKcal.toFixed(0));
