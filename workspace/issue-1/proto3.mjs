import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { solve } from '/home/runner/work/konban/konban/node_modules/yalps/dist/index.js';

const sql = readFileSync('assets/db/recipes.sql', 'utf8');
const db = new DatabaseSync(':memory:');
db.exec(sql);
const ingRows = db.prepare('SELECT recipe_id, name FROM ingredients').all();
const ingBy = new Map();
for (const r of ingRows) {
  if (!ingBy.has(r.recipe_id)) ingBy.set(r.recipe_id, []);
  ingBy.get(r.recipe_id).push(String(r.name));
}
const recipes = db.prepare('SELECT * FROM recipes').all().map((r) => ({
  id: String(r.id), mealType: String(r.meal_type), kcal: Number(r.kcal),
  proteinG: Number(r.protein_g), fatG: Number(r.fat_g), carbsG: Number(r.carbs_g),
  ingredients: ingBy.get(String(r.id)) ?? [],
}));
const mealTypes = ['breakfast','lunch','dinner','snack'];
const byType = Object.fromEntries(mealTypes.map((t) => [t, recipes.filter((r) => r.mealType === t)]));
const target = { kcal: 1700, proteinG: 75, fatG: 50, carbsG: 220 };
const W = { kcal: 1, proteinG: 1.2, fatG: 0.6, carbsG: 0.6 };
const nutr = ['kcal','proteinG','fatG','carbsG'];
const win = 7, cap = 2;
const days = Number(process.env.DAYS ?? 4);
const BIN = process.env.BIN === '1';
const Y = process.env.Y !== '0';
const Z = process.env.Z !== '0';
const wDiv = Number(process.env.WDIV ?? 0.5);
const wIng = Number(process.env.WING ?? 0.02);

const constraints = {}; const vars = {}; const binaries = [];
for (let d = 0; d < days; d++) for (const t of mealTypes) constraints[`slot_${d}_${t}`] = { equal: 1 };
const slots = days * mealTypes.length;
const ingSet = new Set(recipes.flatMap((r) => r.ingredients.filter((i) => byType.dinner.some((r) => r.ingredients.includes(i)) || true)));
for (let d = 0; d < days; d++) for (const n of nutr) constraints[`nut_${d}_${n}`] = { equal: target[n] };
for (const t of mealTypes) for (const r of byType[t]) {
  const eff = Math.max(cap, Math.ceil(win / Math.max(1, byType[t].length)));
  for (let d = 0; d < days; d++) constraints[`rep_${t}_${r.id}_${d}`] = { max: eff };
}
for (let d = 0; d < days; d++) for (const t of mealTypes) for (const r of byType[t]) {
  const key = `x_${d}_${t}_${r.id}`;
  const c = { [`slot_${d}_${t}`]: 1 };
  for (const n of nutr) c[`nut_${d}_${n}`] = r[n];
  for (let d2 = 0; d2 <= d; d2++) c[`rep_${t}_${r.id}_${d2}`] = 1;
  vars[key] = c; binaries.push(key);
}
for (let d = 0; d < days; d++) for (const n of nutr) {
  vars[`over_${d}_${n}`] = { [`nut_${d}_${n}`]: 1, cost: W[n]/target[n] };
  vars[`under_${d}_${n}`] = { [`nut_${d}_${n}`]: -1, cost: W[n]/target[n] };
}
if (Y) for (const t of mealTypes) for (const r of byType[t]) {
  const c = { [`use_${r.id}`]: 1, cost: -wDiv/Math.max(1, Object.values(byType).flat().length) };
  for (let d = 0; d < days; d++) c[`x_${d}_${t}_${r.id}`] = -1/slots;
  vars[`y_${r.id}`] = c; constraints[`use_${r.id}`] = { max: 1 };
  if (BIN) binaries.push(`y_${r.id}`);
}
if (Z) for (const i of ingSet) {
  const c = { [`have_${i}`]: 1, cost: wIng/Math.max(1, ingSet.size) };
  let any = false;
  for (let d = 0; d < days; d++) for (const t of mealTypes) for (const r of byType[t]) {
    if (r.ingredients.includes(i)) { c[`x_${d}_${t}_${r.id}`] = -1/slots; any = true; }
  }
  if (any) { vars[`z_${i}`] = c; if (BIN) binaries.push(`z_${i}`); }
}
const model = { direction: 'minimize', objective: 'cost', constraints, variables: vars };
if (BIN) model.binaries = new Set(binaries);
const t0 = Date.now();
const sol = solve(model, BIN ? { timeout: 20000, maxIterations: 50000 } : { maxPivots: 200000 });
const ms = Date.now() - t0;
const asg = {};
for (const [k, v] of sol.variables) if (k.startsWith('x_') && v > 0.5) { const [, d, t, id] = k.split(/_(.*)/s)[0].includes('x_') ? k.split('_') : []; }
// simpler parse
for (const [k, v] of sol.variables) {
  const m = /^x_(\d+)_(breakfast|lunch|dinner|snack)_(.+)$/.exec(k);
  if (m && v > 0.5) asg[`${m[1]}:${m[2]}`] = [m[3], v];
}
console.log(JSON.stringify({ days, BIN, Y, Z, wDiv, wIng, status: sol.status, result: Number(sol.result?.toFixed?.(4)), ms, assigned: Object.keys(asg).length, xs: sol.variables.filter(([k]) => /^x_/.test(k)).length, vars: Object.keys(vars).length, rows: Object.keys(constraints).length }));
if (sol.status === 'optimal' || sol.status === 'timedout') {
  const rows = [];
  for (let d = 0; d < days; d++) {
    const ids = mealTypes.map((t) => asg[`${d}:${t}`]?.[0] ?? '-');
    const tot = mealTypes.reduce((a, t) => { const id = asg[`${d}:${t}`]?.[0]; const r = recipes.find((r) => r.id === id); return a + (r?.kcal ?? 0); }, 0);
    rows.push(`${d}: ${ids.join(' / ')} => ${tot} kcal (${(tot-target.kcal).toFixed(0)})`);
  }
  console.log(rows.join('\n'));
}
