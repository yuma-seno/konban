import { DatabaseSync } from 'node:sqlite';
import { solve } from 'yalps';
const DB = '/home/runner/work/konban/konban/assets/db/recipes.db';
const NUTRIENTS = ['kcal','proteinG','fatG','carbsG'];
const TARGET = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const TYPES = ['breakfast','lunch','dinner','snack'];
const DAYS = 30, WINDOW = 7;
const db = new DatabaseSync(DB);
const recipes = db.prepare('SELECT id, meal_type, kcal, protein_g, fat_g, carbs_g FROM recipes ORDER BY id').all()
  .map(r => ({ id: r.id, mealType: r.meal_type, kcal: r.kcal, proteinG: r.protein_g, fatG: r.fat_g, carbsG: r.carbs_g }));
db.close();
const pools = TYPES.map(t => recipes.filter(r => r.mealType === t));
const caps = pools.map(p => Math.max(1, Math.ceil(WINDOW / p.length)));

function run(label, extra) {
  const constraints = {}; const variables = {};
  for (let slot = 0; slot < 4; slot++) {
    constraints[`uses ${slot}`] = { equal: DAYS };
    for (const recipe of pools[slot]) {
      variables[`x ${slot} ${recipe.id}`] = { [`uses ${slot}`]: 1, obj: recipe.carbsG };
      constraints[`cap ${slot} ${recipe.id}`] = { max: (caps[slot] * DAYS) / WINDOW };
    }
  }
  Object.assign(constraints, extra);
  const model = { direction: 'maximize', objective: 'obj', constraints, variables };
  const solution = solve(model, { includeZeroVariables: true });
  console.log(label, solution.status, solution.result);
  if (solution.status !== 'optimal') return;
  const totals = { kcal:0, proteinG:0, fatG:0, carbsG:0 };
  for (const [name, value] of solution.variables) {
    const [slot, ...rest] = name.split(' ');
    const recipe = pools[Number(slot)].find(r => r.id === rest.join(' '));
    if (!recipe || value <= 0) continue;
    for (const n of NUTRIENTS) totals[n] += recipe[n] * value;
  }
  console.log('  per day', NUTRIENTS.map(n => `${n}=${(totals[n]/DAYS).toFixed(1)}`).join(' '));
}
run('free', {});
run('P <= 66/day', { pMax: { max: 66*DAYS } });
