// 真の反復上限(7日窓・cap)のもとでの30日割り当ての LP 緩和。整数制約を外した上限。
import { DatabaseSync } from 'node:sqlite';
import { solve } from 'yalps';

const DB = '/home/runner/work/konban/konban/assets/db/recipes.db';
const NUTRIENTS = ['kcal', 'proteinG', 'fatG', 'carbsG'];
const TARGET = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];
const DAYS = 30;
const WINDOW = 7;

const db = new DatabaseSync(DB);
const recipes = db
  .prepare('SELECT id, meal_type, kcal, protein_g, fat_g, carbs_g FROM recipes ORDER BY id')
  .all()
  .map((r) => ({
    id: r.id,
    mealType: r.meal_type,
    kcal: r.kcal,
    proteinG: r.protein_g,
    fatG: r.fat_g,
    carbsG: r.carbs_g,
  }));
db.close();

const pools = TYPES.map((t) => recipes.filter((r) => r.mealType === t));
const caps = pools.map((p) => Math.max(1, Math.ceil(WINDOW / p.length)));

function solveRelaxation({ objective, meanBounds }) {
  const constraints = {};
  const variables = {};
  for (const n of NUTRIENTS) {
    const [lo, hi] = meanBounds[n];
    constraints[`mean ${n}`] = { min: TARGET[n] * (1 + lo) * DAYS, max: TARGET[n] * (1 + hi) * DAYS };
  }
  for (let day = 0; day < DAYS; day++) {
    for (let slot = 0; slot < 4; slot++) {
      constraints[`slot ${day} ${slot}`] = { equal: 1 };
      for (const recipe of pools[slot]) {
        variables[`y ${day} ${slot} ${recipe.id}`] = {
          [`slot ${day} ${slot}`]: 1,
          [objective]: recipe[objective],
        };
        for (const n of NUTRIENTS) {
          variables[`y ${day} ${slot} ${recipe.id}`][`mean ${n}`] = recipe[n];
        }
      }
    }
    for (let slot = 0; slot < 4; slot++) {
      for (const recipe of pools[slot]) {
        for (let from = Math.max(0, day - WINDOW + 1); from <= Math.min(day, DAYS - WINDOW); from++) {
          const key = `window ${slot} ${from} ${recipe.id}`;
          constraints[key] ??= { max: caps[slot] };
          variables[`y ${day} ${slot} ${recipe.id}`][key] = 1;
        }
      }
    }
  }
  const model = { direction: 'maximize', objective, constraints, variables };
  const solution = solve(model, { includeZeroVariables: false });
  const totals = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  if (solution.status === 'optimal') {
    for (const [name, value] of solution.variables) {
      if (value <= 0) continue;
      const [, , slot, ...rest] = name.split(' ');
      const recipe = pools[Number(slot)].find((r) => r.id === rest.join(' '));
      if (!recipe) continue;
      for (const n of NUTRIENTS) totals[n] += recipe[n] * value;
    }
  }
  return { status: solution.status, totals, variables: Object.keys(variables).length, constraints: Object.keys(constraints).length };
}

const fmt = (totals) =>
  NUTRIENTS.map((n) => `${n}=${(totals[n] / DAYS).toFixed(1)}`).join(' ');
const dev = (totals) =>
  NUTRIENTS.map((n) => `${n}=${(((totals[n] / DAYS - TARGET[n]) / TARGET[n]) * 100).toFixed(1)}%`).join(' ');

console.log('--- 炭水化物の上限(他の平均は ±10%)');
let r = solveRelaxation({
  objective: 'carbsG',
  meanBounds: { kcal: [-0.1, 0.1], proteinG: [-0.1, 0.1], fatG: [-0.1, 0.1], carbsG: [-0.1, 0.1] },
});
console.log(r.status, r.variables, 'vars', r.constraints, 'cons', fmt(r.totals), '|', dev(r.totals));
if (r.status === 'optimal') {
  console.log(
    'carbs total',
    r.totals.carbsG.toFixed(0),
    'need(<=-5%)',
    (TARGET.carbsG * 0.95 * DAYS).toFixed(0),
    r.totals.carbsG >= TARGET.carbsG * 0.95 * DAYS ? 'FEASIBLE' : 'INFEASIBLE',
  );
}

console.log('--- タンパク質の下限(炭水化物は -5% 以上)');
r = solveRelaxation({
  objective: 'proteinG',
  meanBounds: { kcal: [-0.1, 0.1], proteinG: [-0.1, 0.1], fatG: [-0.1, 0.1], carbsG: [-0.05, 0.1] },
});
console.log(r.status, fmt(r.totals), '|', dev(r.totals));
