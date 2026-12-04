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
const MEALS = ['breakfast','lunch','dinner','snack'];
const NUTR = ['kcal','proteinG','fatG','carbsG'];
const byType = Object.fromEntries(MEALS.map((t) => [t, recipes.filter((r) => r.mealType === t)]));
const byId = new Map(recipes.map((r) => [r.id, r]));
const ingSet = [...new Set(recipes.flatMap((r) => r.ingredients))];
const env = (k, d) => Number(process.env[k] ?? d);
const target = { kcal: env('TK', 1700), proteinG: env('TP', 75), fatG: env('TF', 50), carbsG: env('TC', 220) };
const W = { kcal: 1, proteinG: 1.2, fatG: 0.6, carbsG: 0.6 };
const WIN = env('WIN', 7), CAP = env('CAP', 2);
const DAYS = env('DAYS', 30), BLOCK = env('BLOCK', 7);
const W_DIV = env('WDIV', 0.5), W_ING = env('WING', 0.05);
const FIX = process.env.FIX ?? 'weight';

const freq = new Map();
for (const r of recipes) for (const i of r.ingredients) freq.set(i, (freq.get(i) ?? 0) + 1);
const share = (r) => r.ingredients.reduce((a, i) => a + (freq.get(i) ?? 0), 0);
const SHARE_MAX = Math.max(...recipes.map(share));
const TIE = env('TIE', 0);
const assigned = new Map();
const uses = new Map();
const slotKey = (d, t) => `${d}:${t}`;
function histCount(t, id, from, to) {
  let c = 0;
  for (const [k, v] of assigned) {
    const [d, tt] = k.split(':');
    const dd = Number(d);
    if (tt === t && v === id && dd >= from && dd <= to) c++;
  }
  return c;
}
const effCap = (t) => Math.max(CAP, Math.ceil(WIN / Math.max(1, byType[t].length)));

function buildBlock(blockDays, targets) {
  const constraints = {};
  const vars = {};
  const free = [];
  for (const d of blockDays) for (const t of MEALS) if (!assigned.has(slotKey(d, t))) free.push([d, t]);

  // スロット: 1食に1レシピ
  for (const [d, t] of free) constraints[`slot ${d} ${t}`] = { equal: 1 };

  // 日次の栄養(確定分は定数として右辺へ)
  for (const d of blockDays) for (const n of NUTR) {
    let fixed = 0;
    for (const t of MEALS) {
      const id = assigned.get(slotKey(d, t));
      if (id) fixed += byId.get(id)[n];
    }
    const rhs = 1 - fixed / targets[d][n];
    if (process.env.LOHI) {
      constraints[`lot ${d} ${n}`] = { min: rhs };
      constraints[`hit ${d} ${n}`] = { max: rhs };
    } else {
      constraints[`nut ${d} ${n}`] = { equal: rhs };
    }
  }

  // 反復上限: 窓 [d-WIN+1, d] の中で同じレシピは effCap 回まで
  for (const [d, t] of free) for (const r of byType[t]) {
    constraints[`rep ${d} ${t} ${r.id}`] = { max: effCap(t) - histCount(t, r.id, d - WIN + 1, d - 1) };
  }

  // x
  for (const [d, t] of free) for (const r of byType[t]) {
    const c = { [`slot ${d} ${t}`]: 1 };
    for (const n of NUTR) if (r[n]) {
      if (process.env.LOHI) { c[`lot ${d} ${n}`] = r[n] / targets[d][n]; c[`hit ${d} ${n}`] = r[n] / targets[d][n]; }
      else c[`nut ${d} ${n}`] = r[n] / targets[d][n];
    }
    for (let dd = d; dd <= d + WIN - 1; dd++) { const k = `rep ${dd} ${t} ${r.id}`; if (k in constraints) c[k] = 1; }
    vars[`x ${d} ${t} ${r.id}`] = c;
  }
  // スラック
  for (const d of blockDays) for (const n of NUTR) {
    if (process.env.LOHI) {
      vars[`over ${d} ${n}`] = { [`lot ${d} ${n}`]: 1, cost: W[n] };
      vars[`under ${d} ${n}`] = { [`hit ${d} ${n}`]: -1, cost: W[n] };
    } else {
      vars[`over ${d} ${n}`] = { [`nut ${d} ${n}`]: 1, cost: W[n] };
      vars[`under ${d} ${n}`] = { [`nut ${d} ${n}`]: -1, cost: W[n] };
    }
  }
  // 多様性: 2回目以降の使用にコスト。u_r >= (使った回数) - 1
  if (false) for (const t of MEALS) {
    for (const r of byType[t]) {
      let any = false;
      const row = `rep2 ${r.id}`;
      for (const [d, tt] of free) if (tt === t) { vars[`x ${d} ${tt} ${r.id}`][row] = -1; any = true; }
      if (!any) continue;
      // 期間全体で「1回目は無料、2回目以降に課金」= 使うレシピの種類数を最大化する
      let hist = 0;
      for (const [k, v] of assigned) if (v === r.id) hist++;
      vars[`repeat ${r.id}`] = { [row]: 1, cost: W_DIV };
      constraints[row] = { min: hist - 1 };
    }
  }
  // 買い物の重なり: よく使う食材でできているレシピほど得(線形の代理指標)
  if (false) for (const [d, t] of free) for (const r of byType[t]) {
    vars[`x ${d} ${t} ${r.id}`].cost = -W_ING * share(r) / SHARE_MAX;
    vars[`x ${d} ${t} ${r.id}`].cost = vars[`x ${d} ${t} ${r.id}`].cost + 0;
  }
  // 同点だらけだと simplex が cycling するため、決定性のための微小なタイブレーク
  if (process.env.TIE) {
    let idx = 0;
    for (const [d, t] of free) for (const r of byType[t]) {
      const v = vars[`x ${d} ${t} ${r.id}`];
      v.cost = (v.cost ?? 0) + TIE * (idx++ % 97) / 97;
    }
  }
  return { model: { direction: 'minimize', objective: 'cost', constraints, variables: vars }, free };
}

function dayCost(d, override) {
  const tot = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (const t of MEALS) {
    const id = override?.[t] ?? assigned.get(slotKey(d, t));
    if (!id) continue;
    const r = byId.get(id);
    for (const n of NUTR) tot[n] += r[n];
  }
  let c = 0;
  for (const n of NUTR) c += W[n] * Math.abs(tot[n] - target[n]) / target[n];
  return { c, tot };
}

const targets = {};
for (let d = 0; d < DAYS; d++) targets[d] = { ...target };
let solves = 0, ms = 0;
for (let bs = 0; bs < DAYS; bs += BLOCK) {
  const blockDays = [];
  for (let d = bs; d < Math.min(DAYS, bs + BLOCK); d++) blockDays.push(d);
  // 帳尻: 確定した日の過不足を残り日数で割って実効目標に足す
  const carry = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  let done = 0;
  for (let d = 0; d < bs; d++) {
    if (!MEALS.every((t) => assigned.has(slotKey(d, t)))) continue;
    done++;
    const { tot } = dayCost(d);
    for (const n of NUTR) carry[n] += tot[n] - target[n];
  }
  const rest = DAYS - bs;
  for (let d = bs; d < DAYS; d++) for (const n of NUTR) targets[d][n] = target[n] + (rest ? carry[n] / rest : 0);

  while (blockDays.some((d) => MEALS.some((t) => !assigned.has(slotKey(d, t))))) {
    const { model, free: free_debug } = buildBlock(blockDays, targets);
    const t0 = Date.now();
    const sol = solve(model, { maxPivots: 200000 });
    ms += Date.now() - t0; solves++;
    if (sol.status !== 'optimal') {
      console.log('STATUS', sol.status, 'blockStart', bs);
      // 各スロットで選べる候補が残っているか
      for (const [d, t] of free_debug) {
        const avail = byType[t].filter((r) => (sol.status, model.constraints[`rep ${d} ${t} ${r.id}`]?.max ?? 0) >= 1);
        if (!avail.length) console.log('no candidate', d, t, byType[t].map((r) => model.constraints[`rep ${d} ${t} ${r.id}`]));
      }
      const bad = Object.entries(model.constraints).filter(([, c]) => c.max < 0 || c.min > c.max);
      console.log('bad rows', bad.slice(0, 6), bad.length);
      process.exit(1);
    }
    const w = new Map();
    for (const [k, v] of sol.variables) if (k.startsWith('x ')) w.set(k, v);
    const day = blockDays.find((d) => MEALS.some((t) => !assigned.has(slotKey(d, t))));
    // この週(ブロック)ですでに使っている食材
    const weekIng = new Set();
    for (const dd of blockDays) for (const tt of MEALS) {
      const id = assigned.get(slotKey(dd, tt));
      if (id) for (const i of byId.get(id).ingredients) weekIng.add(i);
    }
    for (const t of MEALS) {
      if (assigned.has(slotKey(day, t))) continue;
      const opts = byType[t].filter((r) => histCount(t, r.id, day - WIN + 1, day - 1) < effCap(t));
      const ws = opts.map((r) => w.get(`x ${day} ${t} ${r.id}`) ?? 0);
      const maxW = Math.max(...ws);
      let pick;
      if (FIX === 'weight') {
        pick = opts.reduce((a, b) => ((w.get(`x ${day} ${t} ${b.id}`) ?? 0) > (w.get(`x ${day} ${t} ${a.id}`) ?? 0) ? b : a));
      } else {
        const band = env('BAND', 0);
        const wshop = env('WSHOP', 0);
        let best = null;
        for (const r of opts) {
          const ww = w.get(`x ${day} ${t} ${r.id}`) ?? 0;
          if (maxW > 0 && ww < band * maxW - 1e-12) continue;
          const { c } = dayCost(day, { [t]: r.id });
          const fresh = r.ingredients.filter((i) => !weekIng.has(i)).length;
          const used = uses.get(r.id) ?? 0;
          const score = c + wshop * fresh + env('WVAR', 0) * used + env('WSHOP2', 0) * 1;
          if (!best || score < best.score - 1e-9 || (Math.abs(score - best.score) <= 1e-9 && ww > best.ww)) best = { r, score, ww };
        }
        pick = best.r;
      }
      assigned.set(slotKey(day, t), pick.id);
      uses.set(pick.id, (uses.get(pick.id) ?? 0) + 1);
      for (const i of pick.ingredients) weekIng.add(i);
    }
  }

}

const devs = []; const usedDinners = new Set(); const usedIng = new Set(); const usedRecipes = new Set();
let tot = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
for (let d = 0; d < DAYS; d++) {
  const { tot: t } = dayCost(d);
  for (const n of NUTR) tot[n] += t[n];
  for (const mt of MEALS) {
    const r = byId.get(assigned.get(slotKey(d, mt)));
    usedRecipes.add(r.id);
    if (mt === 'dinner') usedDinners.add(r.id);
    for (const i of r.ingredients) usedIng.add(i);
  }
  devs.push({ d, ...Object.fromEntries(NUTR.map((n) => [n, t[n] - target[n]])) });
}
const abs = (n) => devs.map((x) => Math.abs(x[n]));
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
// 反復上限の確認
let maxInWindow = 0;
for (const r of recipes) for (let d = 0; d < DAYS; d++) {
  let c = 0;
  for (let d2 = Math.max(0, d - WIN + 1); d2 <= d; d2++) if (assigned.get(slotKey(d2, recipes.find((q) => q.id === r.id).mealType)) === r.id) c++;
  maxInWindow = Math.max(maxInWindow, c);
}
console.log(JSON.stringify({
  profile: `${target.kcal}/${target.proteinG}/${target.fatG}/${target.carbsG}`, WIN, CAP, BLOCK, W_DIV, W_ING, FIX,
  solves, ms,
  kcal: { mean: +mean(abs('kcal')).toFixed(1), max: Math.max(...abs('kcal')) },
  protein: { mean: +mean(abs('proteinG')).toFixed(1), max: Math.max(...abs('proteinG')) },
  fat: { mean: +mean(abs('fatG')).toFixed(1), max: Math.max(...abs('fatG')) },
  carbs: { mean: +mean(abs('carbsG')).toFixed(1), max: Math.max(...abs('carbsG')) },
  period: Object.fromEntries(NUTR.map((n) => [n, +(tot[n] - target[n] * DAYS).toFixed(0)])),
  dinners: usedDinners.size, recipes: usedRecipes.size, ingredients: usedIng.size, maxInWindow,
}));
