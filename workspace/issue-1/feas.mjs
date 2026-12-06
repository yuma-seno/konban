// 38件プール・30日・1600/60/50/230 の割り当てを探索するスクラッチ。
import { DatabaseSync } from 'node:sqlite';

const DB = '/home/runner/work/konban/konban/assets/db/recipes.db';
const NUTRIENTS = ['kcal', 'proteinG', 'fatG', 'carbsG'];
const W = { kcal: 1, proteinG: 1, fatG: 0.6, carbsG: 0.4 };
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

const combos = [];
for (let a = 0; a < pools[0].length; a++)
  for (let b = 0; b < pools[1].length; b++)
    for (let c = 0; c < pools[2].length; c++)
      for (let d = 0; d < pools[3].length; d++) {
        const idx = [a, b, c, d];
        const sum = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
        for (let s = 0; s < 4; s++) for (const n of NUTRIENTS) sum[n] += pools[s][idx[s]][n];
        combos.push({ idx, sum });
      }

const dev = (sum, n) => Math.abs(sum[n] - TARGET[n]) / TARGET[n];
const fitScore = (sum, target) =>
  NUTRIENTS.reduce((acc, n) => acc + (Math.abs(sum[n] - target[n]) * W[n]) / TARGET[n], 0);
const pct = (x) => (x * 100).toFixed(1).padStart(5);

function evaluate(days) {
  const worst = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const meanPer = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const totals = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (const combo of days) {
    for (const n of NUTRIENTS) {
      const d = dev(combo.sum, n);
      if (d > worst[n]) worst[n] = d;
      meanPer[n] += d / days.length;
      totals[n] += combo.sum[n];
    }
  }
  const period = {};
  for (const n of NUTRIENTS) period[n] = Math.abs(totals[n] - DAYS * TARGET[n]) / (DAYS * TARGET[n]);
  const capViolations = [];
  for (let slot = 0; slot < 4; slot++)
    for (let from = 0; from + WINDOW <= DAYS; from++) {
      const counts = new Map();
      for (let day = from; day < from + WINDOW; day++) {
        const k = days[day].idx[slot];
        counts.set(k, (counts.get(k) ?? 0) + 1);
      }
      for (const [k, count] of counts)
        if (count > caps[slot]) capViolations.push(`${TYPES[slot]}:${pools[slot][k].id}x${count}@${from}`);
    }
  const ok =
    capViolations.length === 0 &&
    NUTRIENTS.every(
      (n) => meanPer[n] <= 0.1 + 1e-9 && worst[n] <= 0.25 + 1e-9 && period[n] <= 0.05 + 1e-9,
    );
  return { meanPer, worst, period, capViolations, ok };
}

function show(label, result) {
  console.log(
    `${result.ok ? 'PASS' : 'FAIL'} ${label.padEnd(20)} ` +
      NUTRIENTS.map(
        (n) => `${n.slice(0, 3)} ${pct(result.meanPer[n])}/${pct(result.worst[n])}/${pct(result.period[n])}`,
      ).join('  ') +
      (result.capViolations.length ? `  cap!${result.capViolations.length}` : ''),
  );
}

function cost(result) {
  let c = 500 * result.capViolations.length;
  for (const n of NUTRIENTS) {
    c += 100 * Math.max(0, result.meanPer[n] - 0.1);
    c += 100 * Math.max(0, result.worst[n] - 0.25);
    c += 100 * Math.max(0, result.period[n] - 0.05);
    c += 2 * result.period[n] + 0.2 * result.meanPer[n];
  }
  return c;
}

function greedy({ win = 0, rot = 0 } = {}) {
  const placed = [];
  const usage = new Map();
  const carry = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const days = [];
  for (let day = 0; day < DAYS; day++) {
    const remaining = DAYS - day;
    const target = {};
    for (const n of NUTRIENTS) {
      const limit = 0.2 * TARGET[n];
      const correction = Math.max(-limit, Math.min(limit, carry[n] / Math.min(7, remaining)));
      target[n] = TARGET[n] + correction;
    }
    const candidates = pools.map((pool, slot) =>
      pool
        .map((recipe, index) => ({
          recipe,
          index,
          inWindow: placed.filter(
            (p) => p.slot === slot && p.day >= day - 6 && p.day < day && p.index === index,
          ).length,
        }))
        .filter((c) => c.inWindow < caps[slot]),
    );
    let best = null;
    const walk = (slot, chosen, sum) => {
      if (slot === 4) {
        let score = fitScore(sum, target);
        for (const pick of chosen) {
          const cap = caps[pick.slot];
          score += win * (pick.inWindow / cap);
          score += rot * ((usage.get(`${pick.slot}:${pick.index}`) ?? 0) / cap);
        }
        if (!best || score < best.score) best = { score, chosen: [...chosen], sum: { ...sum } };
        return;
      }
      for (const candidate of candidates[slot]) {
        const next = { ...sum };
        for (const n of NUTRIENTS) next[n] += candidate.recipe[n];
        chosen.push({ ...candidate, slot });
        walk(slot + 1, chosen, next);
        chosen.pop();
      }
    };
    walk(0, [], { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 });
    for (const pick of best.chosen) {
      placed.push({ slot: pick.slot, index: pick.index, day });
      usage.set(`${pick.slot}:${pick.index}`, (usage.get(`${pick.slot}:${pick.index}`) ?? 0) + 1);
    }
    days.push({ idx: best.chosen.map((p) => p.index), sum: best.sum });
    for (const n of NUTRIENTS) carry[n] += TARGET[n] - best.sum[n];
  }
  return days;
}

function comboIndex(idx) {
  return combos.findIndex((c) => c.idx.join() === idx.join());
}

function windowCount(state, day, slot, index) {
  let count = 0;
  for (let other = Math.max(0, day - WINDOW + 1); other < day; other++)
    if (combos[state[other]].idx[slot] === index) count++;
  for (let other = day + 1; other < Math.min(DAYS, day + WINDOW); other++)
    if (combos[state[other]].idx[slot] === index) count++;
  return count;
}

function anneal(from, iterations, seed) {
  let rng = seed;
  const random = () => {
    rng = (rng * 1103515245 + 12345) % 2147483648;
    return rng / 2147483648;
  };
  const state = from.map((d) => comboIndex(d.idx));
  let result = evaluate(state.map((i) => combos[i]));
  let best = result;
  let bestState = [...state];
  let temperature = 0.2;
  for (let step = 0; step < iterations; step++) {
    const day = Math.floor(random() * DAYS);
    const slot = Math.floor(random() * 4);
    const index = Math.floor(random() * pools[slot].length);
    if (index === combos[state[day]].idx[slot]) continue;
    if (windowCount(state, day, slot, index) + 1 > caps[slot]) continue;
    const previous = state[day];
    const idx = [...combos[previous].idx];
    idx[slot] = index;
    const next = comboIndex(idx);
    if (next < 0) continue;
    state[day] = next;
    const candidate = evaluate(state.map((i) => combos[i]));
    const delta = cost(candidate) - cost(result);
    if (delta <= 0 || random() < Math.exp(-delta / temperature)) {
      result = candidate;
      if (cost(candidate) < cost(best)) {
        best = candidate;
        bestState = [...state];
      }
    } else {
      state[day] = previous;
    }
    temperature = Math.max(0.0005, temperature * 0.99998);
    if (best.ok) break;
  }
  return { best, state: bestState };
}


function greedy2({ win = 0, rot = 0, carbsW = 0.4, kcalW = 1, fatW = 0.6, periodW = 0 } = {}) {
  const weights = { kcal: kcalW, proteinG: 1, fatG: fatW, carbsG: carbsW };
  const score = (sum, target) =>
    NUTRIENTS.reduce((acc, n) => acc + (Math.abs(sum[n] - target[n]) * weights[n]) / TARGET[n], 0);
  const placed = [];
  const usage = new Map();
  const carry = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const days = [];
  for (let day = 0; day < DAYS; day++) {
    const remaining = DAYS - day;
    const target = {};
    for (const n of NUTRIENTS) {
      const limit = 0.2 * TARGET[n];
      const correction = Math.max(-limit, Math.min(limit, carry[n] / Math.min(7, remaining)));
      target[n] = TARGET[n] + correction;
    }
    const candidates = pools.map((pool, slot) =>
      pool
        .map((recipe, index) => ({
          recipe,
          index,
          inWindow: placed.filter(
            (p) => p.slot === slot && p.day >= day - 6 && p.day < day && p.index === index,
          ).length,
        }))
        .filter((c) => c.inWindow < caps[slot]),
    );
    let best = null;
    const walk = (slot, chosen, sum) => {
      if (slot === 4) {
        let value = score(sum, target);
        for (const pick of chosen) {
          const cap = caps[pick.slot];
          value += win * (pick.inWindow / cap);
          value += rot * ((usage.get(`${pick.slot}:${pick.index}`) ?? 0) / cap);
        }
        if (periodW) {
          for (const n of NUTRIENTS) {
            const left = carry[n] + target[n] - sum[n];
            value += (Math.abs(left) * weights[n] * periodW) / (TARGET[n] * remaining);
          }
        }
        if (!best || value < best.score) best = { score: value, chosen: [...chosen], sum: { ...sum } };
        return;
      }
      for (const candidate of candidates[slot]) {
        const next = { ...sum };
        for (const n of NUTRIENTS) next[n] += candidate.recipe[n];
        chosen.push({ ...candidate, slot });
        walk(slot + 1, chosen, next);
        chosen.pop();
      }
    };
    walk(0, [], { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 });
    for (const pick of best.chosen) {
      placed.push({ slot: pick.slot, index: pick.index, day });
      usage.set(`${pick.slot}:${pick.index}`, (usage.get(`${pick.slot}:${pick.index}`) ?? 0) + 1);
    }
    days.push({ idx: best.chosen.map((p) => p.index), sum: best.sum });
    for (const n of NUTRIENTS) carry[n] += TARGET[n] - best.sum[n];
  }
  return days;
}




// 目標を「下限/上限」として非対称に扱う: 超過側の重みを pOver で割る。
function greedy5(k) {
  const baseW = { kcal: k.kcalW ?? 1, proteinG: 1, fatG: k.fatW ?? 0.6, carbsG: k.carbsW ?? 0.4 };
  const placed = [];
  const carry = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const days = [];
  for (let day = 0; day < DAYS; day++) {
    const remaining = DAYS - day;
    const target = {};
    for (const n of NUTRIENTS) {
      const limit = (k.clamp ?? 0.2) * TARGET[n];
      target[n] = TARGET[n] + Math.max(-limit, Math.min(limit, carry[n] / Math.min(7, remaining)));
    }
    const candidates = pools.map((pool, slot) =>
      pool
        .map((recipe, index) => ({
          recipe,
          index,
          inWindow: placed.filter((p) => p.slot === slot && p.day >= day - 6 && p.day < day && p.index === index).length,
        }))
        .filter((c) => c.inWindow < caps[slot]),
    );
    let best = null;
    const walk = (slot, chosen, sum) => {
      if (slot === 4) {
        let value = 0;
        for (const n of NUTRIENTS) {
          const diff = sum[n] - target[n];
          const over = diff > 0;
          const scale = over ? (n === 'proteinG' ? k.pOver ?? 1 : n === 'fatG' ? k.fOver ?? 1 : 1) : 1;
          value += (Math.abs(diff) * baseW[n] * scale) / TARGET[n];
        }
        for (const pick of chosen) value += (k.win ?? 0) * (pick.inWindow / caps[pick.slot]);
        if (!best || value < best.score) best = { score: value, chosen: [...chosen], sum: { ...sum } };
        return;
      }
      for (const candidate of candidates[slot]) {
        const next = { ...sum };
        for (const n of NUTRIENTS) next[n] += candidate.recipe[n];
        chosen.push({ ...candidate, slot });
        walk(slot + 1, chosen, next);
        chosen.pop();
      }
    };
    walk(0, [], { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 });
    for (const pick of best.chosen) placed.push({ slot: pick.slot, index: pick.index, day });
    days.push({ idx: best.chosen.map((p) => p.index), sum: best.sum });
    for (const n of NUTRIENTS) carry[n] += TARGET[n] - best.sum[n];
  }
  return days;
}

for (const win of [0.1, 0.12, 0.15]) {
  for (const pOver of [0.4, 0.5, 0.6, 0.75, 1]) {
    for (const carbsW of [0.4, 0.6, 0.8]) {
      show(`win${win} pOver${pOver} c${carbsW}`, evaluate(greedy5({ win, pOver, carbsW })));
    }
  }
}
