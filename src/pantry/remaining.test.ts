import { describe, expect, it } from 'vitest';

import type { PantryItem } from './items';
import {
  expiryLabel,
  isExpiringSoon,
  remainingLabel,
} from './remaining';

function item(name: string, quantity: number, purchased: number): PantryItem {
  return { name, quantity, purchased, unit: 'g', expiresAt: '2026-12-14' };
}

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
  it('調味料は「ある／切れた」、それ以外は量と単位', () => {
    expect(remainingLabel(item('しょうゆ', 90, 500))).toBe('ある');
    expect(remainingLabel(item('しょうゆ', 0, 500))).toBe('切れた');
    expect(remainingLabel(item('鶏むね肉', 200, 400))).toBe('残り 200 g');
  });
});
