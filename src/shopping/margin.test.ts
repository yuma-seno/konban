import { describe, expect, it } from 'vitest';

import { MARGIN_CONDIMENT, MARGIN_MINOR } from '../pantry/master';
import { roundUpWithMargin } from './margin';

describe('roundUpWithMargin', () => {
  it('味を決める調味料は、必要量からほとんど動かさない', () => {
    // ±5% では刻みが 1g までしか粗くできないので、そのまま買う。
    expect(roundUpWithMargin(18, MARGIN_CONDIMENT)).toBe(18);
    expect(roundUpWithMargin(12, MARGIN_CONDIMENT)).toBe(12);
    // 100g なら 5g までずれてよいので、5g 刻みで切り上げる。
    expect(roundUpWithMargin(103, MARGIN_CONDIMENT)).toBe(105);
  });

  it('重要度の低い食材は、ずれてよい幅の中で粗く切り上げる', () => {
    // 320g で ±50% なら 160g までずれてよい。刻みは 100g、400g を買う。
    expect(roundUpWithMargin(320, MARGIN_MINOR)).toBe(400);
    expect(roundUpWithMargin(80, MARGIN_MINOR)).toBe(100);
    // ちょうど刻みに乗っている量は増やさない。
    expect(roundUpWithMargin(200, MARGIN_MINOR)).toBe(200);
  });

  it('必要量を下回らない', () => {
    for (const g of [0.4, 1, 3.7, 18, 47, 99, 320, 1250]) {
      for (const margin of [MARGIN_CONDIMENT, MARGIN_MINOR]) {
        expect(roundUpWithMargin(g, margin)).toBeGreaterThanOrEqual(Math.ceil(g));
      }
    }
  });

  it('買わない量は0', () => {
    expect(roundUpWithMargin(0, MARGIN_MINOR)).toBe(0);
    expect(roundUpWithMargin(-12, MARGIN_MINOR)).toBe(0);
  });
});
