import { describe, expect, it } from 'vitest';

import { estimateTargets, type EstimateInput } from './estimate';

/** PFC を kcal に直すときの係数(アトウォーター)。 */
const KCAL_PER_GRAM = { proteinG: 4, fatG: 9, carbsG: 4 };

const CASES: EstimateInput[] = [
  { sex: 'male', weightKg: 45, activity: 'low' },
  { sex: 'male', weightKg: 60, activity: 'normal' },
  { sex: 'male', weightKg: 82, activity: 'high' },
  { sex: 'female', weightKg: 50, activity: 'low' },
  { sex: 'female', weightKg: 60, activity: 'normal' },
  { sex: 'female', weightKg: 75, activity: 'high' },
];

describe('estimateTargets', () => {
  it('60kg の男性・ふつうの運動量なら、維持の目安は 2,390 kcal / P 96 / F 53 / C 382', () => {
    expect(estimateTargets({ sex: 'male', weightKg: 60, activity: 'normal' })).toEqual({
      kcal: 2390,
      proteinG: 96,
      fatG: 53,
      carbsG: 382,
    });
  });

  it('たんぱく質は体重 1kg あたり 1.6g', () => {
    for (const weightKg of [45, 60, 82]) {
      const { proteinG } = estimateTargets({ sex: 'female', weightKg, activity: 'low' });
      expect(proteinG).toBeCloseTo(1.6 * weightKg, 0);
    }
  });

  it('体重が重いほど kcal は大きい', () => {
    const light = estimateTargets({ sex: 'male', weightKg: 55, activity: 'normal' });
    const heavy = estimateTargets({ sex: 'male', weightKg: 75, activity: 'normal' });
    expect(heavy.kcal).toBeGreaterThan(light.kcal);
  });

  it('運動量が多いほど kcal は大きい', () => {
    const low = estimateTargets({ sex: 'female', weightKg: 58, activity: 'low' });
    const normal = estimateTargets({ sex: 'female', weightKg: 58, activity: 'normal' });
    const high = estimateTargets({ sex: 'female', weightKg: 58, activity: 'high' });
    expect(normal.kcal).toBeGreaterThan(low.kcal);
    expect(high.kcal).toBeGreaterThan(normal.kcal);
  });

  it('同じ体重・運動量なら、男性のほうが女性より高い', () => {
    const male = estimateTargets({ sex: 'male', weightKg: 62, activity: 'normal' });
    const female = estimateTargets({ sex: 'female', weightKg: 62, activity: 'normal' });
    expect(male.kcal).toBeGreaterThan(female.kcal);
  });

  it('脂質は目標 kcal のおよそ 20%', () => {
    for (const input of CASES) {
      const { kcal, fatG } = estimateTargets(input);
      expect(fatG * KCAL_PER_GRAM.fatG).toBeGreaterThanOrEqual(kcal * 0.18);
      expect(fatG * KCAL_PER_GRAM.fatG).toBeLessThanOrEqual(kcal * 0.22);
    }
  });

  it('PFC を kcal に直すと目標 kcal とほぼ一致する(丸めのぶんだけずれる)', () => {
    for (const input of CASES) {
      const targets = estimateTargets(input);
      const fromMacros =
        targets.proteinG * KCAL_PER_GRAM.proteinG +
        targets.fatG * KCAL_PER_GRAM.fatG +
        targets.carbsG * KCAL_PER_GRAM.carbsG;
      expect(Math.abs(fromMacros - targets.kcal)).toBeLessThanOrEqual(10);
    }
  });

  it('目的で kcal とたんぱく質が変わる(ようこそ画面の3択)', () => {
    const base = { sex: 'female' as const, weightKg: 58, activity: 'normal' as const };
    const maintain = estimateTargets(base);
    const lose = estimateTargets({ ...base, goal: 'lose' });
    const build = estimateTargets({ ...base, goal: 'build' });

    expect(maintain.kcal - lose.kcal).toBe(250);
    expect(build.kcal - maintain.kcal).toBe(300);
    expect(build.proteinG).toBeCloseTo(1.8 * 58, 0);
    expect(lose.proteinG).toBeCloseTo(maintain.proteinG);
  });

  it('目的を渡さなければ維持と同じ', () => {
    const base = { sex: 'male' as const, weightKg: 60, activity: 'normal' as const };
    expect(estimateTargets(base)).toEqual(estimateTargets({ ...base, goal: 'maintain' }));
  });

  it('kcal は 1,000 を下回らない(極端に軽い体重でも食事の目安として成立させる)', () => {
    expect(estimateTargets({ sex: 'female', weightKg: 30, activity: 'low', goal: 'lose' }).kcal).toBe(1160);
  });
});
