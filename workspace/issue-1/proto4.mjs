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
  prepMin: Number(r.prep_min), ingredients: ingBy.get(String(r.id)) ?? [],
}));
const mealTypes = ['breakfast','lunch','dinner','snack'];
const nutr = ['kcal','proteinG','fatG','carbsG'];
const byType = Object.fromEntries(mealTypes.map((t) => [t, recipes.filter((r) => r.mealType === t)]));
const target = { kcal: Number(process.env.TK ?? 1700), proteinG: Number(process.env.TP ?? 75), fatG: Number(process.env.TF ?? 50), carbsG: Number(process.env.TC ?? 220) };
const W = { kcal: 1, proteinG: 1.2, fatG: 0.6, carbsG: 0.6 };
const win = 7, cap = Number(process.env.CAP ?? 1);
const days = Number(process.env.DAYS ?? 30);
const blockDays = Number(process.env.BLOCK ?? 7);
const BINYZ = process.env.BINYZ === '1';
const NOYZ = process.env.NOYZ === '1';
const W_DIV = Number(process.env.WDIV ?? 0.5);
const W_ING = Number(process.env.WING ?? 0.05);
const FIXSTYLE = process.env.FIX ?? 'weight';

const allIds = recipes.map((r) => r.id);
const ingSet = [...new Set(recipes.flatMap((r) => r.ingredients))];
const byId = new Map(recipes.map((r) => [r.id, r]));

// assignments: Map "day:type" -> recipeId|null ; declared nutrition map
const assigned = new Map();
let solveMs = 0, solveCount = 0;

function historyCount(type, id, from, to) {
  let c = 0;
  for (const [k] of assigned) {
    const [d, t] = k.split(':');
    const dd = Number(d);
    if (t === type && dd >= from && dd <= to && assigned.get(k) === id) c++;
  }
  return c;
}
const key = (d, t) => `${d}:${t}`;

function buildBlock(blockDaysList, targetsByDay) {
  const constraints = {}, vars = {}, binaries = [];
  const freeSlots = [];
  for (const d of blockDaysList) for (const t of mealTypes) if (!assigned.has(key(d, t))) freeSlots.push([d, t]);
  // slot rows
  for (const [d, t] of freeSlots) constraints[`slot_${d}_${t}`] = { equal: 1 };
  // nutrition rows: constants from assigned meals
  for (const d of blockDaysList) {
    let fixedKcal = 0;
    for (const t of mealTypes) {
      const a = assigned.get(key(d, t));
      if (a && !freeSlots.some(([fd, ft]) => fd === d && ft === t)) fixedKcal += byId.get(a)?.kcal ?? 0;
    }
    for (const n of nutr) {
      let fixed = 0;
      for (const t of mealTypes) {
        const a = assigned.get(key(d, t));
        if (a && !freeSlots.some(([fd, ft]) => fd === d && ft === t)) fixed += byId.get(a)?.[n] ?? 0;
      }
      constraints[`nut_${d}_${n}`] = { equal: targetsByDay[d][n] - fixed };
    }
  }
  // cap rows: prefix over block days
  const blockStart = blockDaysList[0];
  for (const [d, t] of freeSlots) {
    for (const r of byType[t]) {
      const hist = historyCount(t, r.id, d - win + 1, d - 1);
      const eff = Math.max(cap, Math.ceil(win / Math.max(1, byType[t].length)));
      constraints[`rep_${d}_${t}_${r.id}`] = { max: eff - hist };
    }
  }
  // x vars
  for (const [d, t] of freeSlots) {
    for (const r of byType[t]) {
      const c = { [`slot_${d}_${t}`]: 1 };
      for (const n of nutr) if (r[n]) c[`nut_${d}_${n}`] = r[n];
      for (let dd = d; dd <= d + win - 1; dd++) { const k = `rep_${dd}_${t}_${r.id}`; if (k in constraints) c[k] = 1; }
      vars[`x_${d}_${t}_${r.id}`] = c;
    }
  }
  // slacks
  for (const d of blockDaysList) for (const n of nutr) {
    vars[`over_${d}_${n}`] = { [`nut_${d}_${n}`]: 1, cost: W[n]/target[n] };
    vars[`under_${d}_${n}`] = { [`nut_${d}_${n}`]: -1, cost: W[n]/target[n] };
  }
  const slotsCount = freeSlots.length || 1;
  if (!NOYZ) {
    for (const t of mealTypes) for (const r of byType[t]) {
      const used = freeSlots.some(([d, tt]) => tt === t);
      if (!used) continue;
      const c = { [`use_${r.id}`]: 1, cost: -W_DIV };
      for (const [d, tt] of freeSlots) if (tt === t) c[`x_${d}_${tt}_${r.id}`] = -1;
      vars[`y_${r.id}`] = c;
      constraints[`use_${r.id}`] = { max: 1 };
      if (BINYZ) binaries.push(`y_${r.id}`);
    }
    for (const i of ingSet) {
      const c = { [`have_${i}`]: 1, cost: W_ING };
      let any = false;
      for (const [d, t] of freeSlots) for (const r of byType[t]) {
        if (r.ingredients.includes(i)) { c[`x_${d}_${t}_${r.id}`] = -1; any = true; }
      }
      if (!any) continue;
      vars[`z_${i}`] = c;
      constraints[`have_${i}`] = { max: 1 };
      if (BINYZ) binaries.push(`z_${i}`);
    }
  }
  const model = { direction: 'minimize', objective: 'cost', constraints, variables: vars };
  if (BINYZ && binaries.length) model.binaries = new Set(binaries);
  return { model, freeSlots };
}

function dayDeviation(d, pick /* type->recipe|null */) {
  const tot = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (const t of mealTypes) {
    const id = pick[t] ?? assigned.get(key(d, t));
    const r = id ? byId.get(id) : null;
    if (r) for (const n of nutr) tot[n] += r[n];
  }
  let cost = 0;
  for (const n of nutr) cost += W[n] * Math.abs(tot[n] - target[n]) / target[n];
  return cost;
}

const targetsByDay = {};
for (let d = 0; d < days; d++) targetsByDay[d] = { ...target };

for (let blockStart = 0; blockStart < days; blockStart += blockDays) {
  const blockList = [];
  for (let d = blockStart; d < Math.min(days, blockStart + blockDays); d++) blockList.push(d);
  {
    const carry = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
    let done = 0;
    for (let d = 0; d < blockStart; d++) {
      if (!mealTypes.every((t) => assigned.has(key(d, t)))) continue;
      done++;
      const tot = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
      for (const t of mealTypes) { const r = byId.get(assigned.get(key(d, t))); for (const n of nutr) tot[n] += r[n]; }
      for (const n of nutr) carry[n] += tot[n] - target[n];
    }
    const rest = days - blockStart;
    for (let d = blockStart; d < days; d++) for (const n of nutr) targetsByDay[d][n] = target[n] + (rest ? carry[n] / rest : 0);
  }
  while (blockList.some((d) => mealTypes.some((t) => !assigned.has(key(d, t))))) {
    const { model, freeSlots } = buildBlock(blockList, targetsByDay);
    const t0 = Date.now();
    const sol = solve(model, { maxPivots: 200000, ...(BINYZ ? { timeout: 20000 } : {}) });
    solveMs += Date.now() - t0; solveCount++;
    if (sol.status !== 'optimal') {
      console.log('BLOCK STATUS', sol.status, 'block', blockList[0], 'freeSlots', freeSlots.length);
      const neg = Object.entries(model.constraints).filter(([k, c]) => c.max !== undefined && c.max < 0);
      console.log('negative-max rows', neg.slice(0, 10), 'count', neg.length);
      const freeD = blockList.filter((d) => mealTypes.some((t) => !assigned.has(key(d, t))));
      console.log('free days', freeD);
      process.exit(1);
    }
    const weights = new Map();
    for (const [k, v] of sol.variables) if (k.startsWith('x_')) weights.set(k, v);
    const day = blockList.find((d) => mealTypes.some((t) => !assigned.has(key(d, t))));
    for (const t of mealTypes) {
      if (assigned.has(key(day, t))) continue;
      const cands = byType[t].filter((r) => (weights.get(`x_${day}_${t}_${r.id}`) ?? 0) > 1e-9);
      const pool = cands.length ? cands : byType[t];
      let pick;
      if (FIXSTYLE === 'weight') {
        pick = pool.reduce((a, b) => ((weights.get(`x_${day}_${t}_${b.id}`) ?? 0) > (weights.get(`x_${day}_${t}_${a.id}`) ?? 0) ? b : a), pool[0]);
      } else {
        // 実際の日次乖離が最小になる候補を選ぶ(同点は LP 重み)
        let best = null;
        for (const r of pool) {
          const cost = dayDeviation(day, { [t]: r.id });
          if (!best || cost < best.cost - 1e-9 || (Math.abs(cost - best.cost) <= 1e-9 && (weights.get(`x_${day}_${t}_${r.id}`) ?? 0) > (weights.get(`x_${day}_${t}_${best.r.id}`) ?? 0))) best = { r, cost };
        }
        pick = best.r;
      }
      assigned.set(key(day, t), pick.id);
    }
  }
}

// evaluate
const devs = [];
const usedDinners = new Set(); const used = new Set();
let totK = 0;
for (let d = 0; d < days; d++) {
  const t = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (const mt of mealTypes) {
    const r = byId.get(assigned.get(key(d, mt)));
    for (const n of nutr) t[n] += r[n];
    used.add(r.id);
    if (mt === 'dinner') usedDinners.add(r.id);
    for (const i of r.ingredients) used.add(i);
  }
  totK += t.kcal;
  devs.push({ d, kcal: t.kcal - target.kcal, prot: t.proteinG - target.proteinG, fat: t.fatG - target.fatG, carbs: t.carbsG - target.carbsG });
}
const absK = devs.map((x) => Math.abs(x.kcal));
console.log(JSON.stringify({
  days, blockDays, BINYZ, NOYZ, W_DIV, W_ING, FIXSTYLE,
  solves: solveCount, solveMs,
  kcalDev: { mean: +(absK.reduce((a, b) => a + b, 0) / absK.length).toFixed(1), max: Math.max(...absK) },
  protDev: { mean: +(devs.map((x) => Math.abs(x.prot)).reduce((a, b) => a + b) / devs.length).toFixed(1), max: Math.max(...devs.map((x) => Math.abs(x.prot))) },
  fatMax: Math.max(...devs.map((x) => Math.abs(x.fat))),
  carbsMax: Math.max(...devs.map((x) => Math.abs(x.carbs))),
  periodKcalDev: totK - target.kcal * days,
  dinners: usedDinners.size, recipes: used.size - ingSet.length + new Set(recipes.map((r) => r.id)).size - 3,
  distinctIngredients: [...used].filter((x) => ingSet.includes(x)).length,
}, null, 0));
if (process.env.SHOW === '1') console.log(devs.map((x) => `d${x.d} kcal ${x.kcal.toFixed(0)} P ${x.prot.toFixed(0)} F ${x.fat.toFixed(0)} C ${x.carbs.toFixed(0)}`).join('\n'));
