import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { solve } from '/home/runner/work/konban/konban/node_modules/yalps/dist/index.js';

const sql = readFileSync('assets/db/recipes.sql', 'utf8');
const db = new DatabaseSync(':memory:');
db.exec(sql);
const recipeRows = db.prepare('SELECT * FROM recipes').all();
const recipes = recipeRows.map((r) => ({
  id: String(r.id), mealType: String(r.meal_type), kcal: Number(r.kcal),
  proteinG: Number(r.protein_g), fatG: Number(r.fat_g), carbsG: Number(r.carbs_g),
}));
const days = Number(process.env.DAYS ?? 7);
const mealTypes = ['breakfast','lunch','dinner','snack'];
const target = { kcal: 1700, proteinG: 75, fatG: 50, carbsG: 220 };
const W = { kcal: 1, proteinG: 1.2, fatG: 0.6, carbsG: 0.6 };
const win = 7, cap = 2;
const bin = process.env.BIN === '1';
const withY = process.env.Y === '1';
const byType = {};
for (const t of mealTypes) byType[t] = recipes.filter((r) => r.mealType === t);
const constraints = {};
for (let d = 0; d < days; d++) for (const t of mealTypes) constraints[`slot_${d}_${t}`] = { equal: 1 };
for (const t of mealTypes) for (const r of byType[t]) {
  const eff = Math.max(cap, Math.ceil(win / byType[t].length));
  for (let s = 0; s + win <= days; s++) constraints[`rep_${t}_${r.id}_${s}`] = { max: eff };
}
const nutr = ['kcal','proteinG','fatG','carbsG'];
for (let d = 0; d < days; d++) for (const n of nutr) constraints[`nut_${d}_${n}`] = { equal: target[n] };
const vars = {};
const binaries = [];
for (let d = 0; d < days; d++) for (const t of mealTypes) for (const r of byType[t]) {
  const key = `x_${d}_${t}_${r.id}`;
  const c = { [`slot_${d}_${t}`]: 1, cost: 0 };
  for (const n of nutr) if (r[n]) c[`nut_${d}_${n}`] = r[n];
  for (let s = Math.max(0, d - win + 1); s + win <= days && s <= d; s++) c[`rep_${t}_${r.id}_${s}`] = 1;
  vars[key] = c; binaries.push(key);
}
for (let d = 0; d < days; d++) for (const n of nutr) {
  vars[`over_${d}_${n}`] = { [`nut_${d}_${n}`]: 1, cost: W[n]/target[n] };
  vars[`under_${d}_${n}`] = { [`nut_${d}_${n}`]: -1, cost: W[n]/target[n] };
}
const slots = days * mealTypes.length;
if (withY) for (const t of mealTypes) for (const r of byType[t]) {
  const c = { [`div_${r.id}`]: 1, cost: -0.05 };
  for (let d = 0; d < days; d++) c[`x_${d}_${t}_${r.id}`] = -1/slots;
  vars[`y_${r.id}`] = c; binaries.push(`y_${r.id}`);
  constraints[`div_${r.id}`] = { max: 1 };
}
const model = { direction: 'minimize', objective: 'cost', constraints, variables: vars };
if (bin) model.binaries = new Set(binaries);
console.log('vars', Object.keys(vars).length, 'rows', Object.keys(constraints).length);
const t0 = Date.now();
const opts = bin ? { timeout: 30000, maxIterations: 200000 } : { maxPivots: 200000 };
const sol = solve(model, opts);
console.log({ bin, withY }, 'status', sol.status, 'result', sol.result, 'ms', Date.now() - t0);
if (!bin) console.log(sol.variables.filter(([k]) => k.startsWith('x_')).slice(0, 12));
