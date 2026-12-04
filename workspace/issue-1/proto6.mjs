import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { solve } from '/home/runner/work/konban/konban/node_modules/yalps/dist/index.js';

const db = new DatabaseSync(':memory:');
db.exec(readFileSync('assets/db/recipes.sql', 'utf8'));
const ingBy = new Map();
for (const r of db.prepare('SELECT recipe_id, name FROM ingredients').all()) {
  if (!ingBy.has(r.recipe_id)) ingBy.set(r.recipe_id, []);
  ingBy.get(r.recipe_id).push(String(r.name));
}
const recipes = db.prepare('SELECT * FROM recipes').all().map((r) => ({
  id: String(r.id), mealType: String(r.meal_type), kcal: Number(r.kcal),
  proteinG: Number(r.protein_g), fatG: Number(r.fat_g), carbsG: Number(r.carbs_g),
  ingredients: ingBy.get(String(r.id)) ?? [],
}));
const MEALS = ['breakfast','lunch','dinner','snack'];
const NUTR = ['kcal','proteinG','fatG','carbsG'];
const byType = Object.fromEntries(MEALS.map((t) => [t, recipes.filter((r) => r.mealType === t)]));
const byId = new Map(recipes.map((r) => [r.id, r]));
const env = (k, d) => Number(process.env[k] ?? d);
const target = { kcal: env('TK', 1600), proteinG: env('TP', 60), fatG: env('TF', 50), carbsG: env('TC', 230) };
const W = { kcal: env('WK', 1), proteinG: env('WP', 1), fatG: env('WF', 0.5), carbsG: env('WC', 0.5) };
const WIN = env('WIN', 7), CAP = env('CAP', 1);
const DAYS = env('DAYS', 30), BLOCK = env('BLOCK', 7);
const FIX = process.env.FIX ?? 'band';
const WVAR = env('WVAR', 0), WSHOP = env('WSHOP', 0), BAND = env('BAND', 0), TIE = env('TIE', 0);
const assigned = new Map();
const uses = new Map();
const slotKey = (d, t) => `${d}:${t}`;
const effCap = (t) => Math.max(CAP, Math.ceil(WIN / Math.max(1, byType[t].length)));
function histCount(t, id, from, to) {
  let c = 0;
  for (const [k, v] of assigned) { const [d, tt] = k.split(':'); const dd = Number(d); if (tt === t && v === id && dd >= from && dd <= to) c++; }
  return c;
}
const join = (a, b) => `${a} ${b}`;
function buildBlock(blockDays, targets) {
  const constraints = {}, vars = {}, free = [];
  for (const d of blockDays) for (const t of MEALS) if (!assigned.has(slotKey(d, t))) free.push([d, t]);
  for (const [d, t] of free) constraints[join('slot', `${d} ${t}`)] = { equal: 1 };
  const B = env('BANDTOL', 0);
  for (const d of blockDays) for (const n of NUTR) {
    let fixed = 0;
    for (const t of MEALS) { const id = assigned.get(slotKey(d, t)); if (id) fixed += byId.get(id)[n]; }
    // 目標 ±B の帯は無料、はみ出した分だけスラックで払う
    constraints[join('hi', `${d} ${n}`)] = { max: 1 + B - fixed / targets[d][n] };
    constraints[join('lo', `${d} ${n}`)] = { min: 1 - B - fixed / targets[d][n] };
  }
  for (const [d, t] of free) for (const r of byType[t]) {
    constraints[join('rep', `${d} ${t} ${r.id}`)] = { max: effCap(t) - histCount(t, r.id, d - WIN + 1, d - 1) };
  }
  let idx = 0;
  for (const [d, t] of free) for (const r of byType[t]) {
    const c = { [join('slot', `${d} ${t}`)]: 1 };
    for (const n of NUTR) if (r[n]) { c[join('hi', `${d} ${n}`)] = r[n] / targets[d][n]; c[join('lo', `${d} ${n}`)] = r[n] / targets[d][n]; }
    for (let dd = d; dd <= d + WIN - 1; dd++) { const k = join('rep', `${dd} ${t} ${r.id}`); if (k in constraints) c[k] = 1; }
    if (TIE) c.cost = TIE * ((idx++ % 89) / 89);
    vars[`x ${d} ${t} ${r.id}`] = c;
  }
  for (const d of blockDays) for (const n of NUTR) {
    vars[`over ${d} ${n}`] = { [join('hi', `${d} ${n}`)]: 1, cost: W[n] };
    vars[`under ${d} ${n}`] = { [join('lo', `${d} ${n}`)]: -1, cost: W[n] };
  }
  return { model: { direction: 'minimize', objective: 'cost', constraints, variables: vars }, free };
}
function dayTotals(d, override) {
  const tot = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (const t of MEALS) { const id = override?.[t] ?? assigned.get(slotKey(d, t)); if (!id) continue; const r = byId.get(id); for (const n of NUTR) tot[n] += r[n]; }
  return tot;
}
function dayCost(d, override) {
  const tot = dayTotals(d, override);
  let c = 0;
  for (const n of NUTR) c += W[n] * Math.abs(tot[n] - target[n]) / target[n];
  return c;
}
const targets = {};
for (let d = 0; d < DAYS; d++) targets[d] = { ...target };
let solves = 0, ms = 0;
for (let bs = 0; bs < DAYS; bs += BLOCK) {
  const blockDays = [];
  for (let d = bs; d < Math.min(DAYS, bs + BLOCK); d++) blockDays.push(d);
  const carry = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (let d = 0; d < bs; d++) { const tot = dayTotals(d); for (const n of NUTR) carry[n] += tot[n] - target[n]; }
  const rest = DAYS - bs;
  for (let d = bs; d < DAYS; d++) for (const n of NUTR) targets[d][n] = target[n] + (rest ? carry[n] / rest : 0);
  while (blockDays.some((d) => MEALS.some((t) => !assigned.has(slotKey(d, t))))) {
    const { model } = buildBlock(blockDays, targets);
    const t0 = Date.now();
    const sol = solve(model, { maxPivots: 200000 });
    ms += Date.now() - t0; solves++;
    if (sol.status !== 'optimal') { console.log('STATUS', sol.status, 'block', bs, 'vars', Object.keys(model.variables).length, 'rows', Object.keys(model.constraints).length); process.exit(1); }
    const w = new Map();
    for (const [k, v] of sol.variables) if (k.startsWith('x ')) w.set(k, v);
    const day = blockDays.find((d) => MEALS.some((t) => !assigned.has(slotKey(d, t))));
    const weekIng = new Set();
    for (const dd of blockDays) for (const tt of MEALS) { const id = assigned.get(slotKey(dd, tt)); if (id) for (const i of byId.get(id).ingredients) weekIng.add(i); }
    for (const t of MEALS) {
      if (assigned.has(slotKey(day, t))) continue;
      const eligible = byType[t].filter((r) => histCount(t, r.id, day - WIN + 1, day - 1) < effCap(t));
      const maxW = Math.max(...eligible.map((r) => w.get(`x ${day} ${t} ${r.id}`) ?? 0));
      let pool = eligible.filter((r) => BAND === 0 || (w.get(`x ${day} ${t} ${r.id}`) ?? 0) >= BAND * maxW - 1e-12);
      if (!pool.length) pool = eligible;
      let best = null;
      for (const r of pool) {
        const ww = w.get(`x ${day} ${t} ${r.id}`) ?? 0;
        const score = dayCost(day, { [t]: r.id }) + WVAR * (uses.get(r.id) ?? 0) + WSHOP * r.ingredients.filter((i) => !weekIng.has(i)).length;
        if (!best || score < best.score - 1e-9 || (Math.abs(score - best.score) <= 1e-9 && ww > best.ww)) best = { r, score, ww };
      }
      assigned.set(slotKey(day, t), best.r.id);
      uses.set(best.r.id, (uses.get(best.r.id) ?? 0) + 1);
      for (const i of best.r.ingredients) weekIng.add(i);
    }
  }
}
const devs = []; const usedR = new Set(); const usedIng = new Set();
const tot = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
for (let d = 0; d < DAYS; d++) {
  const t = dayTotals(d);
  for (const n of NUTR) tot[n] += t[n];
  devs.push(Object.fromEntries(NUTR.map((n) => [n, t[n] - target[n]])));
  for (const mt of MEALS) { const r = byId.get(assigned.get(slotKey(d, mt))); usedR.add(r.id); for (const i of r.ingredients) usedIng.add(i); }
}
const abs = (n) => devs.map((x) => Math.abs(x[n])); const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
let capViol = 0;
for (const r of recipes) for (let d = 0; d < DAYS; d++) {
  const c = histCount(r.mealType, r.id, d - WIN + 1, d);
  if (c > effCap(r.mealType)) capViol = Math.max(capViol, c - effCap(r.mealType));
}
console.log(JSON.stringify({
  BLOCK, CAP, BAND, WVAR, WSHOP, solves, ms,
  kcal: [+mean(abs('kcal')).toFixed(1), Math.max(...abs('kcal'))],
  protein: [+mean(abs('proteinG')).toFixed(1), Math.max(...abs('proteinG'))],
  fat: [+mean(abs('fatG')).toFixed(1), Math.max(...abs('fatG'))],
  carbs: [+mean(abs('carbsG')).toFixed(1), Math.max(...abs('carbsG'))],
  period: Object.fromEntries(NUTR.map((n) => [n, +(tot[n] - target[n] * DAYS).toFixed(0)])),
  recipes: usedR.size, ingredients: usedIng.size, capViol,
}));
