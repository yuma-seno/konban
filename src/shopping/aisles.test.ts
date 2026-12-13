import { describe, expect, it } from 'vitest';

import { groupByAisle } from './aisles';

describe('groupByAisle', () => {
  it('売り場ごとにまとめ、調味料を最後に置く', () => {
    const groups = groupByAisle([
      { name: 'しょうゆ', g: 18 },
      { name: '玉ねぎ', g: 320 },
      { name: '鶏むね肉', g: 200 },
      { name: '牛乳', g: 200 },
      { name: '白米', g: 150 },
    ]);

    expect(groups.map((group) => group.aisle)).toEqual([
      '野菜',
      '肉・魚',
      '乳製品・卵',
      '主食・乾物',
      '調味料',
    ]);
    expect(groups[0].items).toEqual([{ name: '玉ねぎ', g: 320 }]);
  });

  it('空の売り場は出さない', () => {
    expect(groupByAisle([{ name: '玉ねぎ', g: 100 }]).map((group) => group.aisle)).toEqual(['野菜']);
    expect(groupByAisle([])).toEqual([]);
  });

  it('表に無い食材は「その他」に入れる(落とさない)', () => {
    const groups = groupByAisle([{ name: '宇宙芋', g: 100 }, { name: '玉ねぎ', g: 100 }]);
    expect(groups.map((group) => group.aisle)).toEqual(['野菜', 'その他']);
  });
});
