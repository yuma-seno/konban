import { describe, expect, it } from 'vitest';

import { shoppingSummary } from './summary';
import type { ShoppingView } from './view';

const ITEMS: ShoppingView = {
  kind: 'items',
  groups: [
    {
      aisle: '野菜',
      items: [
        { name: '玉ねぎ', g: 320 },
        { name: 'にんじん', g: 180 },
      ],
    },
    { aisle: '肉・魚', items: [{ name: '鶏むね肉', g: 400 }] },
  ],
  condiments: [
    { name: 'しょうゆ', g: 18 },
    { name: '塩', g: 4 },
  ],
  low: null,
};

describe('shoppingSummary', () => {
  it('日数と品数をまとめ、調味料を畳んだことを添える', () => {
    const summary = shoppingSummary({ from: '2025-12-12', to: '2025-12-14' }, ITEMS);

    expect(summary.rangeLabel).toBe('12月12日 〜 12月14日');
    // 畳んだ調味料も1品ずつ数える(買うものの数を知りたい)。
    expect(summary.summary).toBe('3日分 ・ 5品 ・ 調味料を除く');
  });

  it('何が入るかを売り場ごとに2行まで出し、残りは品数で言う', () => {
    const summary = shoppingSummary({ from: '2025-12-12', to: '2025-12-14' }, ITEMS);

    expect(summary.preview).toEqual(['玉ねぎ 320 g ・ にんじん 180 g', '鶏むね肉 400 g']);
    expect(summary.more).toBe('ほか 2品');
  });

  it('1日だけの範囲は日付を1つだけ出す', () => {
    expect(shoppingSummary({ from: '2025-12-12', to: '2025-12-12' }, ITEMS).rangeLabel).toBe(
      '12月12日',
    );
  });

  it('買うものが無いときは日数だけ', () => {
    const summary = shoppingSummary({ from: '2025-12-12', to: '2025-12-12' }, { kind: 'empty' });
    expect(summary).toMatchObject({ summary: '1日分', preview: [], more: '' });
  });

  it('すべて予告に出せたら「ほか」は言わない', () => {
    const summary = shoppingSummary(
      { from: '2025-12-12', to: '2025-12-12' },
      {
        kind: 'items',
        groups: [{ aisle: '肉・魚', items: [{ name: '鶏むね肉', g: 400 }] }],
        condiments: [],
        low: null,
      },
    );
    expect(summary.more).toBe('');
  });
});
