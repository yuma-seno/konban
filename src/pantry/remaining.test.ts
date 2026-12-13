import { describe, expect, it } from 'vitest';

import type { PantryItem } from './items';
import {
  expiryLabel,
  isExpiringSoon,
  isRunningLow,
  lowestCondiment,
  remainingLabel,
  remainingRatio,
} from './remaining';

function item(name: string, quantity: number, purchased: number): PantryItem {
  return { name, quantity, purchased, unit: 'g', expiresAt: '2026-12-14' };
}

describe('remainingRatio', () => {
  it('買った量に対する残りの割合', () => {
    expect(remainingRatio(item('しょうゆ', 90, 500))).toBeCloseTo(0.18);
  });

  it('記録が壊れていても0〜1に収める', () => {
    expect(remainingRatio(item('しょうゆ', 700, 500))).toBe(1);
    expect(remainingRatio(item('しょうゆ', -10, 500))).toBe(0);
    expect(remainingRatio(item('しょうゆ', 100, 0))).toBe(0);
  });
});

describe('isRunningLow', () => {
  it('味を決める調味料が20%を切ったら true', () => {
    expect(isRunningLow(item('しょうゆ', 99, 500))).toBe(true);
    // ちょうど20%はまだ切っていない。
    expect(isRunningLow(item('しょうゆ', 100, 500))).toBe(false);
    expect(isRunningLow(item('しょうゆ', 101, 500))).toBe(false);
  });

  it('調味料でない食材は、少なくても買い物リストに上げない', () => {
    expect(isRunningLow(item('玉ねぎ', 10, 500))).toBe(false);
  });
});

describe('lowestCondiment', () => {
  it('少なくなった調味料のうち、いちばん残りが少ないものだけを返す', () => {
    const lowest = lowestCondiment([
      item('しょうゆ', 90, 500),
      item('みりん', 300, 500),
      item('塩', 200, 500),
    ]);
    expect(lowest?.name).toBe('しょうゆ');
  });

  it('20%を切った調味料が無ければ null', () => {
    expect(lowestCondiment([item('しょうゆ', 400, 500)])).toBeNull();
    expect(lowestCondiment([])).toBeNull();
  });
});

describe('expiryLabel', () => {
  it('今年の期限は月日だけ', () => {
    expect(expiryLabel('2026-12-14', '2026-12-12')).toBe('12/14 まで');
    expect(expiryLabel('2026-01-04', '2026-12-12')).toBe('1/4 まで');
  });

  it('年をまたぐ期限は年を出す', () => {
    expect(expiryLabel('2027-01-31', '2026-12-12')).toBe('2027/1 まで');
  });
});

describe('isExpiringSoon', () => {
  it('今日・明日・明後日は近い', () => {
    expect(isExpiringSoon('2026-12-12', '2026-12-12')).toBe(true);
    expect(isExpiringSoon('2026-12-13', '2026-12-12')).toBe(true);
    expect(isExpiringSoon('2026-12-14', '2026-12-12')).toBe(true);
  });

  it('3日以上先は近くない。切れているものは近い', () => {
    expect(isExpiringSoon('2026-12-15', '2026-12-12')).toBe(false);
    expect(isExpiringSoon('2026-12-09', '2026-12-12')).toBe(true);
  });
});

describe('remainingLabel', () => {
  it('調味料は割合、それ以外は量と単位', () => {
    expect(remainingLabel(item('しょうゆ', 90, 500))).toBe('残り 18%');
    expect(remainingLabel(item('鶏むね肉', 200, 400))).toBe('残り 200 g');
  });
});
