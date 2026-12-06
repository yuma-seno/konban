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
  .map((r) => ({ id: r.id, mealType: r.meal_type, kcal: r.kcal, proteinG: r.protein_g, fatG: r.fat_g, carbsG: r.carbs_g }));
db.close();
const pools = TYPES.map((t) => recipes.filter((r) => r.mealType === t));
const caps = pools.map((p) => Math.max(1, Math.ceil(WINDOW / p.length)));
const pct = (x) => (x * 100).toFixed(1).padStart(5);
const dev = (sum, n) => Math.abs(sum[n] - TARGET[n]) / TARGET[n];

function evaluate(days) {
  const worst = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const meanPer = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const totals = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (const day of days) {
    for (const n of NUTRIENTS) {
      const d = dev(day.sum, n);
      if (d > worst[n]) worst[n] = d;
      meanPer[n] += d / days.length;
      totals[n] += day.sum[n];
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
      for (const [k, count] of counts) if (count > caps[slot]) capViolations.push(`${TYPES[slot]}:${pools[slot][k].id}`);
    }
  const ok =
    capViolations.length === 0 &&
    NUTRIENTS.every((n) => meanPer[n] <= 0.1 + 1e-9 && worst[n] <= 0.25 + 1e-9 && period[n] <= 0.05 + 1e-9);
  return { meanPer, worst, period, capViolations, ok };
}
function show(label, r) {
  console.log(
    `${r.ok ? 'PASS' : 'FAIL'} ${label.padEnd(22)} ` +
      NUTRIENTS.map((n) => `${n.slice(0, 3)} ${pct(r.meanPer[n])}/${pct(r.worst[n])}/${pct(r.period[n])}`).join('  ') +
      (r.capViolations.length ? `  cap!${r.capViolations.length}` : ''),
  );
}

const sumOf = (idx) => {
  const sum = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (let slot = 0; slot < 4; slot++) for (const n of NUTRIENTS) sum[n] += pools[slot][idx[slot]][n];
  return sum;
};

// 貪欲(win 付き)
function greedy(win) {
  const placed = [];
  const carry = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const days = [];
  for (let day = 0; day < DAYS; day++) {
    const remaining = DAYS - day;
    const target = {};
    for (const n of NUTRIENTS) {
      const limit = 0.2 * TARGET[n];
      target[n] = TARGET[n] + Math.max(-limit, Math.min(limit, carry[n] / Math.min(7, remaining)));
    }
    const candidates = pools.map((pool, slot) =>
      pool
        .map((recipe, index) => ({
          index,
          inWindow: placed.filter((p) => p.slot === slot && p.day >= day - 6 && p.day < day && p.index === index).length,
        }))
        .filter((c) => c.inWindow < caps[slot]),
    );
    let best = null;
    const walk = (slot, chosen, sum) => {
      if (slot === 4) {
        let value = NUTRIENTS.reduce((acc, n) => acc + (Math.abs(sum[n] - target[n]) * W[n]) / TARGET[n], 0);
        for (const pick of chosen) value += win * (pick.inWindow / caps[pick.slot]);
        if (!best || value < best.score) best = { score: value, idx: chosen.map((c) => c.index), sum: { ...sum } };
        return;
      }
      for (const candidate of candidates[slot]) {
        const next = { ...sum };
        for (const n of NUTRIENTS) next[n] += pools[slot][candidate.index][n];
        chosen.push({ ...candidate, slot });
        walk(slot + 1, chosen, next);
        chosen.pop();
      }
    };
    walk(0, [], { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 });
    for (let slot = 0; slot < 4; slot++) placed.push({ slot, index: best.idx[slot], day });
    days.push({ idx: best.idx, sum: best.sum });
    for (const n of NUTRIENTS) carry[n] += TARGET[n] - best.sum[n];
  }
  return days;
}

// 全体の目的: 平均 + ρ*最大 + φ*期間 (重み付き)
function costOf(state, rho, phi) {
  const totals = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const worst = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  const mean = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
  for (const day of state) for (const n of NUTRIENTS) {
    const d = dev(day.sum, n);
    if (d > worst[n]) worst[n] = d;
    mean[n] += d / state.length;
    totals[n] += day.sum[n];
  }
  let cost = 0;
  for (const n of NUTRIENTS) {
    const period = Math.abs(totals[n] - DAYS * TARGET[n]) / (DAYS * TARGET[n]);
    cost += W[n] * (mean[n] + rho * worst[n] + phi * period);
  }
  return cost;
}

// 差し替えた日を含むすべての窓で、その品が cap を超えないこと。
function windowOk(state, day, slot, index) {
  for (let from = Math.max(0, day - 6); from <= Math.min(day, DAYS - 7); from++) {
    let count = 0;
    for (let d = from; d < from + 7; d++) if (d !== day && state[d].idx[slot] === index) count++;
    if (count + 1 > caps[slot]) return false;
  }
  return true;
}

function repair(state, { rho = 0.5, phi = 1, sweeps = 4, maxMoves = 200 } = {}) {
  const next = state.map((d) => ({ idx: [...d.idx], sum: { ...d.sum } }));
  let cost = costOf(next, rho, phi);
  let moves = 0;
  for (let sweep = 0; sweep < sweeps && moves < maxMoves; sweep++) {
    let improved = false;
    for (let day = 0; day < DAYS; day++) {
      for (let slot = 0; slot < 4; slot++) {
        const before = next[day].idx[slot];
        let bestGain = 1e-9;
        let bestIndex = -1;
        for (let index = 0; index < pools[slot].length; index++) {
          if (index === before) continue;
          if (!windowOk(next, day, slot, index)) continue;
          const idx = [...next[day].idx];
          idx[slot] = index;
          const sum = sumOf(idx);
          const previousSum = next[day].sum;
          next[day].idx = idx;
          next[day].sum = sum;
          const candidate = costOf(next, rho, phi);
          const gain = cost - candidate;
          if (gain > bestGain) {
            bestGain = gain;
            bestIndex = index;
          }
          next[day].idx = [...idx];
          next[day].idx[slot] = before;
          next[day].sum = previousSum;
        }
        if (bestIndex >= 0) {
          next[day].idx[slot] = bestIndex;
          next[day].sum = sumOf(next[day].idx);
          cost -= bestGain;
          moves++;
          improved = true;
        }
      }
    }
    if (!improved) break;
  }
  return next;
}

for (const win of [0.05, 0.1, 0.15]) {
  const start = greedy(win);
  show(`greedy win${win}`, evaluate(start));
  for (const rho of [0.3, 0.6, 1.0]) {
    for (const phi of [1, 2, 3, 5]) {
      const tuned = repair(start, { rho, phi, sweeps: 6 });
      const r = evaluate(tuned);
      show(`  rho${rho} phi${phi}`, r);
    }
  }
}

// --- 仕上げ: 窓の上限を守ったまま、2日間の同一枠スワップで C 期間を詰められるか
function annealSwaps(start, { iterations = 400_000, seed = 3, cWeight = 6 } = {}) {
  let rng = seed;
  const random = () => {
    rng = (rng * 1103515245 + 12345) % 2147483648;
    return rng / 2147483648;
  };
  const state = start.map((d) => ({ idx: [...d.idx], sum: { ...d.sum } }));
  const capCost = () => {
    let n = 0;
    for (let slot = 0; slot < 4; slot++)
      for (let from = 0; from + WINDOW <= DAYS; from++) {
        const counts = new Map();
        for (let day = from; day < from + WINDOW; day++) {
          const k = state[day].idx[slot];
          counts.set(k, (counts.get(k) ?? 0) + 1);
        }
        for (const count of counts.values()) if (count > caps[slot]) n += count - caps[slot];
      }
    return n;
  };
  const cost = () => {
    let c = 1000 * capCost();
    const totals = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
    let over = 0;
    for (const day of state) {
      for (const n of NUTRIENTS) {
        const d = dev(day.sum, n);
        totals[n] += day.sum[n];
        if (d > 0.25) over += d - 0.25;
      }
    }
    c += 200 * over;
    for (const n of NUTRIENTS) {
      const period = Math.abs(totals[n] - DAYS * TARGET[n]) / (DAYS * TARGET[n]);
      c += (n === 'carbsG' ? cWeight : 1) * period;
      if (period > 0.05) c += 50 * (period - 0.05);
    }
    return c;
  };
  let current = cost();
  let best = evaluate(state);
  for (let step = 0; step < iterations; step++) {
    const slot = Math.floor(random() * 4);
    const a = Math.floor(random() * DAYS);
    const b = Math.floor(random() * DAYS);
    if (a === b) continue;
    const ai = state[a].idx[slot];
    const bi = state[b].idx[slot];
    if (ai === bi) continue;
    state[a].idx[slot] = bi;
    state[b].idx[slot] = ai;
    state[a].sum = sumOf(state[a].idx);
    state[b].sum = sumOf(state[b].idx);
    const next = cost();
    const temperature = Math.max(0.0005, 0.3 * (1 - step / iterations));
    if (next <= current || random() < Math.exp((current - next) / temperature)) {
      current = next;
      const r = evaluate(state);
      if (r.capViolations.length === 0 && (best.ok || costOf(state, 0.5, 1) < costOf(best.__state ?? state, 0.5, 1))) {
        best = r;
      }
      if (r.ok) {
        best = r;
        break;
      }
    } else {
      state[a].idx[slot] = ai;
      state[b].idx[slot] = bi;
      state[a].sum = sumOf(state[a].idx);
      state[b].sum = sumOf(state[b].idx);
    }
  }
  return evaluate(state);
}

const improved = repair(greedy(0.1), { rho: 0.6, phi: 2, sweeps: 6 });
show('repair', evaluate(improved));
for (const seed of [3, 11, 29, 47]) {
  show(`swaps seed${seed}`, annealSwaps(improved, { seed, iterations: 300_000 }));
}
