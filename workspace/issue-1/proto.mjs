import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { solve } from '/home/runner/work/konban/konban/node_modules/yalps/dist/index.js';

const sql = readFileSync('assets/db/recipes.sql', 'utf8');
const db = new DatabaseSync(':memory:');
db.exec(sql);
const recipeRows = db.prepare('SELECT * FROM recipes').all();
const ingRows = db.prepare('SELECT recipe_id, name FROM ingredients').all();
const ingBy = new Map();
for (const r of ingRows) {
  if (!ingBy.has(r.recipe_id)) ingBy.set(r.recipe_id, []);
  ingBy.get(r.recipe_id).push(String(r.name));
}
const recipes = recipeRows.map((r) => ({
  id: String(r.id), mealType: String(r.meal_type), kcal: Number(r.kcal),
  proteinG: Number(r.protein_g), fatG: Number(r.fat_g), carbsG: Number(r.carbs_g),
  prepMin: Number(r.prep_min), ingredients: ingBy.get(String(r.id)) ?? [],
}));
console.log('recipes', recipes.length, 'byType', recipes.reduce((a,r)=>(a[r.mealType]=(a[r.mealType]??0)+1,a),{}));
const ingSet = new Set(recipes.flatMap((r) => r.ingredients));
console.log('distinct ingredients', ingSet.size);

const days = Number(process.env.DAYS ?? 30);
const mealTypes = ['breakfast','lunch','dinner','snack'];
const target = { kcal: 1700, proteinG: 75, fatG: 50, carbsG: 220 };
const W = { kcal: 1, proteinG: 1.2, fatG: 0.6, carbsG: 0.6 };
const win = 7, cap = 2;

const variables = {};
const constraints = {};
const binaries = [];

const byType = {};
for (const t of mealTypes) byType[t] = recipes.filter((r) => r.mealType === t);

// slot constraints
for (let d = 0; d < days; d++) for (const t of mealTypes) if (byType[t].length) constraints[`slot_${d}_${t}`] = { equal: 1 };

// repetition windows
for (const t of mealTypes) for (const r of byType[t]) {
  const eff = Math.max(cap, Math.ceil(win / byType[t].length));
  for (let s = 0; s + win <= days; s++) constraints[`rep_${t}_${r.id}_${s}`] = { max: eff };
}

// nutrition
const nutr = ['kcal','proteinG','fatG','carbsG'];
for (let d = 0; d < days; d++) for (const n of nutr) constraints[`nut_${d}_${n}`] = { equal: target[n] };

for (let d = 0; d < days; d++) for (const t of mealTypes) for (const r of byType[t]) {
  const key = `x_${d}_${t}_${r.id}`;
  const coeffs = { [`slot_${d}_${t}`]: 1 };
  for (const n of nutr) if (r[n]) coeffs[`nut_${d}_${n}`] = r[n];
  for (let s = Math.max(0, d - win + 1); s + win <= days && s <= d; s++) coeffs[`rep_${t}_${r.id}_${s}`] = 1;
  variables[key] = coeffs;
  binaries.push(key);
}
// slacks
for (let d = 0; d < days; d++) for (const n of nutr) {
  variables[`over_${d}_${n}`] = { [`nut_${d}_${n}`]: 1 };
  variables[`under_${d}_${n}`] = { [`nut_${d}_${n}`]: -1 };
}
const objective = {};
// normalized slack penalties
const penalty = {};
for (let d = 0; d < days; d++) for (const n of nutr) {
  penalty[`over_${d}_${n}`] = W[n] / target[n];
  penalty[`under_${d}_${n}`] = W[n] / target[n];
}
// diversity y[r]: y >= (1/slots) sum x
const slots = days * mealTypes.length;
for (const t of mealTypes) for (const r of byType[t]) {
  const coeffs = { [`div_${r.id}`]: 1 };
  for (let d = 0; d < days; d++) coeffs[`x_${d}_${t}_${r.id}`] = -1 / slots;
  variables[`y_${r.id}`] = coeffs;
  binaries.push(`y_${r.id}`);
  penalty[`y_${r.id}`] = -0.05;
}
// ingredient z[i] >= (1/slots) sum x
for (const i of ingSet) {
  const coeffs = { [`ing_${i}`]: 1 };
  let any = false;
  for (let d = 0; d < days; d++) for (const t of mealTypes) for (const r of byType[t]) {
    if (r.ingredients.includes(i)) { coeffs[`x_${d}_${t}_${r.id}`] = -1/slots; any = true; }
  }
  if (!any) continue;
  variables[`z_${i}`] = coeffs;
  binaries.push(`z_${i}`);
  penalty[`z_${i}`] = 0.02;
}
// objective: penalties on slack vars
const objCoeffs = {};
for (const k of Object.keys(penalty)) {
  // variables need an objective constraint row
  objCoeffs[k] = penalty[k];
}

const vars2 = {};
for (const [k, c] of Object.entries(variables)) {
  vars2[k] = { ...c, cost: penalty[k] ?? 0 };
}
const model = { direction: 'minimize', objective: 'cost', constraints, variables: vars2, binaries: new Set(binaries) };
console.log('vars', Object.keys(vars2).length, 'rows', Object.keys(constraints).length, 'binaries', binaries.length);
const t0 = Date.now();
const sol = solve(model, { timeout: 60000, maxIterations: 100000, tolerance: 0.02, maxPivots: 200000, checkCycles: true });
console.log('status', sol.status, 'result', sol.result, 'ms', Date.now() - t0);
console.log('non-zero bin vars', sol.variables.filter(([k]) => k.startsWith('x_')).length);
