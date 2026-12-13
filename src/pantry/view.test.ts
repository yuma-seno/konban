import { describe, expect, it } from 'vitest';

import type { PantryItem } from './items';
import { pantryGroups } from './view';

const TODAY = '2025-12-12';

function item(name: string, expiresAt: string): PantryItem {
  return { name, quantity: 100, purchased: 200, unit: 'g', expiresAt };
}

describe('pantryGroups', () => {
  it('売り場ごとにまとめ、期限が近い順に並べる', () => {
    const groups = pantryGroups(
      [item('玉ねぎ', '2025-12-18'), item('キャベツ', '2025-12-14'), item('鶏むね肉', '2025-12-14')],
      TODAY,
    );

    expect(groups.map((group) => group.aisle)).toEqual(['野菜', '肉・魚']);
    expect(groups[0].rows.map((row) => row.item.name)).toEqual(['キャベツ', '玉ねぎ']);
  });

  it('期限が近いものに印を付ける', () => {
    const [group] = pantryGroups([item('キャベツ', '2025-12-14'), item('玉ねぎ', '2025-12-15')], TODAY);

    expect(group.rows[0].expiringSoon).toBe(true);
    expect(group.rows[1].expiringSoon).toBe(false);
  });

  it('表示する文言は行に載せる', () => {
    const [group] = pantryGroups([item('しょうゆ', '2026-03-31')], TODAY);

    expect(group.rows[0]).toEqual({
      item: item('しょうゆ', '2026-03-31'),
      expiry: '2026/3 まで',
      remaining: '残り 50%',
      expiringSoon: false,
    });
  });

  it('何も無ければ空', () => {
    expect(pantryGroups([], TODAY)).toEqual([]);
  });
});
