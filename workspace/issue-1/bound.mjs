// 反復上限(窓7日・cap=ceil(7/pool))のもとで、30日の「平均」栄養を LP で押さえる。
// 窓の制約は「30日で cap*30/7 回まで」に緩和してある(実際より緩い=達成可能な上限)。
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

const meanMin = (n, ratio) => TARGET[n] * (1 - ratio) * DAYS;
const meanMax = (n, ratio) => TARGET[n] * (1 + ratio) * DAYS;

function best({ objective, ratio = 0.1, pRatio = null, cRatio = null }) {
  const constraints = {};
  const variables = {};
  for (let slot = 0; slot < 4; slot++) {
    constraints[`uses ${slot}`] = { equal: DAYS };
    for (let i = 0; i < pools[slot].length; i++) {
      const recipe = pools[slot][i];
      variables[`x ${slot} ${recipe.id}`] = {
        [`uses ${slot}`]: 1,
        [objective]: recipe[objective],
      };
      constraints[`cap ${slot} ${recipe.id}`] = { max: (caps[slot] * DAYS) / WINDOW };
    }
  }
  for (const n of NUTRIENTS) {
    constraints[`mean max ${n}`] = { max: meanMax(n, n === 'proteinG' && pRatio !== null ? pRatio : ratio) };
    constraints[`mean min ${n}`] = { min: meanMin(n, ratio) };
  }
  if (pRatio !== null) constraints['mean max proteinG'] = { max: meanMax('proteinG', pRatio) };
  if (cRatio !== null) constraints['mean min carbsG'] = { min: meanMin('carbsG', cRatio) };

  // 目的: 指定の栄養を最大化する。係数は yalps の目的関数キーに載せる。
  const model = { direction: 'maximize', objective, constraints, variables };
  const solution = solve(model, { includeZeroVariables: true });
  if (solution.status !== 'optimal') return { status: solution.status };
  const totals = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const picked = [];
  for (const [name, value] of solution.variables) {
    const [slot, ...rest] = name.split(' ');
    const recipe = pools[Number(slot)].find((r) => r.id === rest.join(' '));
    if (!recipe || value <= 0) continue;
    picked.push({ id: recipe.id, uses: value });
    for (const n of NUTRIENTS) totals[n] += recipe[n] * value;
  }
  return { status: solution.status, totals, objective: solution.result, picked };
}

const pct = (x) => ((x * 100) / (TARGET[/**/ 'kcal'] * 0)) || 0;

// 1) 平均 P ≤ 66(日次平均の乖離 10%)のもとで、炭水化物はどこまで積めるか。
const capped = best({ objective: 'carbsG', ratio: 0.1, pRatio: 0.1 });
console.log('=== 平均P ≤ +10% のとき、期間で積める炭水化物の上限');
if (capped.status === 'optimal') {
  console.log(
    'mean totals/day:',
    NUTRIENTS.map((n) => `${n}=${(capped.totals[n] / DAYS).toFixed(1)}`).join(' '),
  );
  console.log(
    'dev:',
    NUTRIENTS.map(
      (n) => `${n}=${(((capped.totals[n] / DAYS - TARGET[n]) / TARGET[n]) * 100).toFixed(1)}%`,
    ).join(' '),
  );
  const need = TARGET.carbsG * (1 - 0.05) * DAYS;
  console.log(
    'carbs total',
    capped.totals.carbsG.toFixed(0),
    'need(period<=5%)',
    need.toFixed(0),
    capped.totals.carbsG >= need ? 'FEASIBLE' : 'INFEASIBLE',
  );
} else {
  console.log('infeasible', capped.status);
}

// 2) 逆に、炭水化物を期間 5% 以内に保つとき、タンパク質はどこまで下げられるか。
const protein = best({ objective: 'proteinG', ratio: 0.1, cRatio: 0.05 });
console.log('=== 炭水化物を期間 -5% 以内に保つとき、タンパク質の下限');
if (protein.status === 'optimal') {
  console.log(
    'mean totals/day:',
    NUTRIENTS.map((n) => `${n}=${(protein.totals[n] / DAYS).toFixed(1)}`).join(' '),
  );
  console.log(
    'dev:',
    NUTRIENTS.map(
      (n) => `${n}=${(((protein.totals[n] / DAYS - TARGET[n]) / TARGET[n]) * 100).toFixed(1)}%`,
    ).join(' '),
  );
  const need = TARGET.proteinG * 1.1 * DAYS;
  console.log(
    'protein total',
    protein.totals.proteinG.toFixed(0),
    'limit(mean<=+10%)',
    need.toFixed(0),
    protein.totals.proteinG <= need ? 'FEASIBLE' : 'INFEASIBLE',
  );
} else {
  console.log('infeasible', protein.status);
}

// 3) 両方: 炭水化物 ≥ -5%、タンパク質 ≤ +10%、他の平均を ±10% に収めて実行可能か。
const both = best({ objective: 'carbsG', ratio: 0.1, pRatio: 0.1, cRatio: 0.05 });
console.log('=== 炭水化物 -5% / タンパク質 +10% を同時に満たす割り当て');
console.log('status', both.status);
if (both.status === 'optimal') {
  console.log(
    'dev:',
    NUTRIENTS.map(
      (n) => `${n}=${(((both.totals[n] / DAYS - TARGET[n]) / TARGET[n]) * 100).toFixed(1)}%`,
    ).join(' '),
  );
}
