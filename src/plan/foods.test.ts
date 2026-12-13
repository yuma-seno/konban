import { describe, expect, it } from 'vitest';

import { FOODS, SEARCH_LIMIT, searchFoods } from './foods';

describe('searchFoods', () => {
  it('名前が当たった品を先に、同じカテゴリの近い品で上限まで埋める', () => {
    // 「ラーメン」に餃子とチャーハンが続くのは、そのほうが「近いもの」を選べるから。
    expect(searchFoods('ラーメン').map((food) => food.name)).toEqual([
      'ラーメン（醤油）',
      'ラーメン（豚骨）',
      '餃子',
    ]);
  });

  it('読みでも当たる(ひらがな・カタカナのどちらで打っても)', () => {
    expect(searchFoods('ぎょうざ')[0].name).toBe('餃子');
    expect(searchFoods('ギョウザ')[0].name).toBe('餃子');
    expect(searchFoods('チャーハン')[0].name).toBe('チャーハン');
  });

  it('空の検索語では何も返さない(全品を一覧にしない)', () => {
    expect(searchFoods('')).toEqual([]);
    expect(searchFoods('   ')).toEqual([]);
  });

  it('当たらなければ空を返す。関係ない品で埋めない', () => {
    expect(searchFoods('たこ焼き')).toEqual([]);
  });

  it('上限より多くは返さない', () => {
    expect(searchFoods('ラ', 1)).toHaveLength(1);
    expect(searchFoods('ラ', SEARCH_LIMIT)).toHaveLength(SEARCH_LIMIT);
    for (const food of searchFoods('ラ', SEARCH_LIMIT)) expect(FOODS).toContain(food);
  });

  it('当たった品を重ねて並べない', () => {
    const names = searchFoods('ラ', SEARCH_LIMIT).map((food) => food.name);
    expect(new Set(names).size).toBe(names.length);
  });
});
