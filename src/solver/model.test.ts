import { describe, expect, it } from 'vitest';

import {
  addDays,
  adjustTargets,
  repeatCap,
  CARRY_CLAMP_RATIO,
  CARRY_RECOVERY_DAYS,
} from './model';
import type { NutritionTargets } from './types';

const BASE: NutritionTargets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const NONE: NutritionTargets = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };

describe('repeatCap', () => {
  it('窓より品数が多い食タイプは7日に1回まで', () => {
    expect(repeatCap(17)).toBe(1);
  });

  it('品数が少ない食タイプは、選べる範囲で自動的に緩む', () => {
    // 朝食・昼食・間食は1品しかない。1品しかないのに 1回/7日 にすると献立が組めない。
    expect(repeatCap(1)).toBe(7);
    expect(repeatCap(3)).toBe(3);
  });
});

describe('adjustTargets', () => {
  it('足りない分を次の1週間で割って足す', () => {
    const carry = { ...NONE, kcal: -700 };
    const adjusted = adjustTargets(BASE, carry, 30);
    expect(adjusted.kcal).toBeCloseTo(1600 - 700 / CARRY_RECOVERY_DAYS, 6);
  });

  it('1日の補正は目標の ±20% までに抑える', () => {
    const huge = { ...NONE, kcal: -50000 };
    const adjusted = adjustTargets(BASE, huge, 30);
    expect(adjusted.kcal).toBeCloseTo(BASE.kcal * (1 - CARRY_CLAMP_RATIO), 6);
  });

  it('残り日数が1週間未満なら、残り日数で割る', () => {
    const carry = { ...NONE, kcal: -350 };
    expect(adjustTargets(BASE, carry, 2).kcal).toBeCloseTo(1600 - 175, 6);
  });
});

describe('addDays', () => {
  it('月をまたいでも暦どおりに進む', () => {
    expect(addDays('2026-01-30', 3)).toBe('2026-02-02');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });
});
