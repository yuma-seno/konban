import { describe, expect, it } from 'vitest';

import {
  fromPurchase,
  ingredientItem,
  isOut,
  isPantryUnit,
  stapleItem,
  toggledQuantity,
} from './items';

describe('fromPurchase', () => {
  it('買った量がそのまま購入量になり、期限は食材の日数だけ先', () => {
    // 鶏むね肉は3日で使い切る前提(売り場「肉・魚」の目安)。
    expect(fromPurchase({ name: '鶏むね肉', g: 400 }, '2026-06-01')).toEqual({
      name: '鶏むね肉',
      quantity: 400,
      purchased: 400,
      unit: 'g',
      expiresAt: '2026-06-04',
    });
  });

  it('日数をまたぐ期限も繰り上げる', () => {
    // 牛乳は7日。6月28日なら7月5日。
    expect(fromPurchase({ name: '牛乳', g: 200 }, '2026-06-28').expiresAt).toBe('2026-07-05');
  });
});

describe('stapleItem', () => {
  it('常備品は1本ぶんの量で作る', () => {
    const item = stapleItem('しょうゆ', '2026-06-01');
    expect(item).toMatchObject({ name: 'しょうゆ', quantity: 500, purchased: 500 });
  });

  it('常備品でない名前は作らない', () => {
    expect(stapleItem('玉ねぎ', '2026-06-01')).toBeNull();
  });
});

describe('ingredientItem', () => {
  it('調味料以外は入力した量で作る', () => {
    expect(ingredientItem('玉ねぎ', '2026-06-01', 250)).toMatchObject({
      name: '玉ねぎ',
      quantity: 250,
      purchased: 250,
      expiresAt: '2026-06-08',
    });
  });

  it('調味料は量を持たず「ある」で作る', () => {
    expect(isOut(ingredientItem('ポン酢', '2026-06-01', 250))).toBe(false);
  });
});

describe('ある／切れた', () => {
  it('切り替えると、ある → 切れた → ある(買った量に戻る)', () => {
    const have = stapleItem('塩', '2026-06-01')!;
    expect(toggledQuantity(have)).toBe(0);
    expect(toggledQuantity({ ...have, quantity: 0 })).toBe(500);
    expect(isOut({ ...have, quantity: 0 })).toBe(true);
  });
});

describe('isPantryUnit', () => {
  it('知っている単位だけを受ける', () => {
    expect(isPantryUnit('g')).toBe(true);
    expect(isPantryUnit('mL')).toBe(true);
    expect(isPantryUnit('ポンド')).toBe(false);
  });
});
