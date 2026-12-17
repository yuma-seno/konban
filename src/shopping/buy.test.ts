import { describe, expect, it } from 'vitest';

import type { PantryItem } from '../pantry/items';
import { planPurchase } from './buy';

function pantryItem(name: string, quantity: number): PantryItem {
  return { name, quantity, purchased: quantity, unit: 'g', expiresAt: '2026-01-10' };
}

describe('planPurchase', () => {
  const ITEMS = [
    { name: '玉ねぎ', g: 320 },
    { name: '鶏むね肉', g: 200 },
    { name: 'しょうゆ', g: 18 },
    { name: '塩', g: 4 },
  ];

  it('調味料は畳んで返し、売り場の一覧には混ぜない', () => {
    const plan = planPurchase({ items: ITEMS, pantry: [], usePantry: true });

    expect(plan.groups.map((group) => group.aisle)).toEqual(['野菜', '肉・魚']);
    expect(plan.condiments).toEqual([
      { name: 'しょうゆ', g: 18 },
      { name: '塩', g: 4 },
    ]);
  });

  it('家にある量が必要量とほとんど同じなら買わない', () => {
    // 320g に対して 300g ある。±50% の幅に入っているので買い足さない。
    const plan = planPurchase({ items: ITEMS, pantry: [pantryItem('玉ねぎ', 300)], usePantry: true });
    expect(plan.groups).toEqual([{ aisle: '肉・魚', items: [{ name: '鶏むね肉', g: 200 }] }]);
  });

  it('足りなければ、足りない分を丸めて買う', () => {
    // 320g に対して 100g ある。足りない 220g を ±50% で丸めて 300g 買う。
    const plan = planPurchase({ items: ITEMS, pantry: [pantryItem('玉ねぎ', 100)], usePantry: true });
    expect(plan.groups[0].items).toEqual([{ name: '玉ねぎ', g: 300 }]);
  });

  it('家にあるものを省かなければ、必要量を全部買う', () => {
    const plan = planPurchase({ items: ITEMS, pantry: [pantryItem('玉ねぎ', 300)], usePantry: false });
    expect(plan.groups[0].items).toEqual([{ name: '玉ねぎ', g: 400 }]);
  });

  it('調味料は「ある」なら量が少なくても出さず、「切れた」なら必要量を出す', () => {
    const plan = planPurchase({
      items: ITEMS,
      pantry: [pantryItem('しょうゆ', 1), pantryItem('塩', 0)],
      usePantry: true,
    });
    expect(plan.condiments).toEqual([{ name: '塩', g: 4 }]);
  });

  it('買わないもの(水)は出さない', () => {
    const plan = planPurchase({ items: [{ name: '水', g: 200 }], pantry: [], usePantry: true });
    expect(plan).toEqual({ groups: [], condiments: [] });
  });
});
