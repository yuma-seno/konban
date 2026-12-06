// 反復上限を「7日ブロック×4」に緩めた LP(真の問題より緩い=達成可能な上限)で、
// 平均の制約のもと炭水化物をどこまで積めるかを見る。
import { DatabaseSync } from 'node:sqlite';
import { solve } from 'yalps';

const DB = '/home/runner/work/konban/konban/assets/db/recipes.db';
const NUTRIENTS = ['kcal', 'proteinG', 'fatG', 'carbsG'];
const TARGET = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];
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

function weekRelaxation({ objective, direction = 'maximize', bounds }) {
  const constraints = {};
  const variables = {};
  for (const n of NUTRIENTS) {
    const [lo, hi] = bounds[n];
    if (lo === null && hi === null) continue;
    constraints[`mean ${n}`] = {};
    if (lo !== null) constraints[`mean ${n}`].min = TARGET[n] * (1 + lo) * WINDOW;
    if (hi !== null) constraints[`mean ${n}`].max = TARGET[n] * (1 + hi) * WINDOW;
  }
  for (let slot = 0; slot < 4; slot++) {
    constraints[`uses ${slot}`] = { equal: WINDOW };
    for (const recipe of pools[slot]) {
      variables[`x ${slot} ${recipe.id}`] = {
        [`uses ${slot}`]: 1,
        [objective]: recipe[objective],
      };
      for (const n of NUTRIENTS) variables[`x ${slot} ${recipe.id}`][`mean ${n}`] = recipe[n];
      constraints[`cap ${slot} ${recipe.id}`] = { max: caps[slot] };
    }
  }
  const solution = solve({ direction, objective, constraints, variables }, { includeZeroVariables: false });
  const totals = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  if (solution.status !== 'optimal') return { status: solution.status };
  for (const [name, value] of solution.variables) {
    if (value <= 0) continue;
    const [, slot, ...rest] = name.split(' ');
    const recipe = pools[Number(slot)].find((r) => r.id === rest.join(' '));
    if (!recipe) continue;
    for (const n of NUTRIENTS) totals[n] += recipe[n] * value;
  }
  return { status: solution.status, totals };
}

const perDay = (totals) =>
  NUTRIENTS.map((n) => `${n.slice(0, 3)}=${(totals[n] / WINDOW).toFixed(1)}`).join(' ');
const devOf = (totals) =>
  NUTRIENTS.map((n) => `${(((totals[n] / WINDOW - TARGET[n]) / TARGET[n]) * 100).toFixed(1)}%`).join(' ');


const cases = [
  ['caps only', { kcal: [null, null], proteinG: [null, null], fatG: [null, null], carbsG: [null, null] }],
  ['kcal ±10%', { kcal: [-0.1, 0.1], proteinG: [null, null], fatG: [null, null], carbsG: [null, null] }],
  ['kcal ±10% + P<=+10%', { kcal: [-0.1, 0.1], proteinG: [null, 0.1], fatG: [null, null], carbsG: [null, null] }],
  ['kcal ±10% + P<=+15%', { kcal: [-0.1, 0.1], proteinG: [null, 0.15], fatG: [null, null], carbsG: [null, null] }],
  ['kcal ±10% + F ±10%', { kcal: [-0.1, 0.1], proteinG: [null, null], fatG: [-0.1, 0.1], carbsG: [null, null] }],
  ['kcal ±10% + C>=-5%', { kcal: [-0.1, 0.1], proteinG: [null, null], fatG: [null, null], carbsG: [-0.05, null] }],
  ['kcal ±10% + C>=-10%', { kcal: [-0.1, 0.1], proteinG: [null, null], fatG: [null, null], carbsG: [-0.1, null] }],
  ['kcal ±10% + P<=+10% + F ±10%', { kcal: [-0.1, 0.1], proteinG: [null, 0.1], fatG: [-0.1, 0.1], carbsG: [null, null] }],
];
for (const [label, bounds] of cases) {
  const r = weekRelaxation({ objective: 'carbsG', bounds });
  console.log(label.padEnd(30), r.status === 'optimal' ? `C=${(r.totals.carbsG / WINDOW).toFixed(1)} g/日  ${perDay(r.totals)} | ${devOf(r.totals)}` : r.status);
}
