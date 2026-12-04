import { describe, expect, it } from 'vitest';
import { solve, type Model } from 'yalps';

/**
 * YALPS がこの環境で動くことの健全性確認。
 *
 * 「卵を2個以上」だけ固定して、残りのカロリー枠をタンパク質あたりで最も効率のよい
 * 食材に寄せる。係数は暗算で追えるように置いた仮の値で、実際の栄養目標と制約の
 * 組み立ては後続 Issue。
 */
const model: Model = {
  direction: 'maximize',
  objective: 'protein',
  constraints: {
    kcal: { max: 1000 },
    egg_units: { min: 2 },
  },
  variables: {
    chicken: { protein: 10, kcal: 100 },
    rice: { protein: 4, kcal: 100 },
    egg: { protein: 12, kcal: 200, egg_units: 1 },
  },
};

describe('YALPS', () => {
  it('2〜3変数の自明な LP を期待値どおりに解く', () => {
    const solution = solve(model, { includeZeroVariables: true });

    expect(solution.status).toBe('optimal');
    // 卵 2 単位(400 kcal・タンパク質 24)＋鶏むね 6 単位(600・60)で枠 1000 ちょうど。
    expect(solution.result).toBeCloseTo(84, 6);
    expect(Object.fromEntries(solution.variables)).toEqual({ chicken: 6, egg: 2, rice: 0 });
  });
});
