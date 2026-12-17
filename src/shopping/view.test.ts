import { describe, expect, it } from 'vitest';

import type { PantryItem } from '../pantry/items';
import type { EngineRecipe } from '../solver/types';
import { shoppingView } from './view';

/** 集計の性質だけを見るためのレシピ。栄養とタグは集計に関係しない。 */
const RECIPE: EngineRecipe = {
  id: 'stew',
  name: 'シチュー',
  mealType: 'dinner',
  kcal: 600,
  proteinG: 25,
  fatG: 20,
  carbsG: 70,
  prepMin: 20,
  tags: [],
  ingredients: [
    { name: '玉ねぎ', g: 100 },
    { name: 'しょうゆ', g: 10 },
  ],
};

const RANGE = { from: '2026-01-05', to: '2026-01-11' };

function request(overrides: Partial<Parameters<typeof shoppingView>[0]> = {}) {
  return { meals: [], range: RANGE, recipes: [RECIPE], pantry: [], usePantry: true, ...overrides };
}

function pantryItem(name: string, quantity: number, purchased = quantity): PantryItem {
  return { name, quantity, purchased, unit: 'g', expiresAt: '2026-01-10' };
}

describe('shoppingView', () => {
  it('範囲内の食事があれば、売り場ごとの買うものと畳んだ調味料を返す', () => {
    const view = shoppingView(
      request({
        meals: [
          { date: '2026-01-05', recipeId: 'stew' },
          { date: '2026-01-06', recipeId: 'stew' },
        ],
      }),
    );

    expect(view).toEqual({
      kind: 'items',
      groups: [{ aisle: '野菜', items: [{ name: '玉ねぎ', g: 200 }] }],
      condiments: [{ name: 'しょうゆ', g: 20 }],
    });
  });

  it('「ある」調味料は出さず、「切れた」調味料は出す', () => {
    const meals = [{ date: '2026-01-05', recipeId: 'stew' }];
    const have = shoppingView(request({ meals, pantry: [pantryItem('しょうゆ', 5, 500)] }));
    const out = shoppingView(request({ meals, pantry: [pantryItem('しょうゆ', 0, 500)] }));

    expect(have.kind === 'items' && have.condiments).toEqual([]);
    expect(out.kind === 'items' && out.condiments).toEqual([{ name: 'しょうゆ', g: 10 }]);
  });

  it('範囲内に食事が無ければ空(献立がまだ無いときも同じ)', () => {
    expect(shoppingView(request())).toEqual({ kind: 'empty' });
    // 範囲の外の食事だけがあるときも、この範囲には何も無い。
    expect(shoppingView(request({ meals: [{ date: '2026-02-01', recipeId: 'stew' }] }))).toEqual({
      kind: 'empty',
    });
  });

  it('家にあるもので足りれば空', () => {
    const view = shoppingView(
      request({
        meals: [{ date: '2026-01-05', recipeId: 'stew' }],
        pantry: [pantryItem('玉ねぎ', 100), pantryItem('しょうゆ', 10)],
      }),
    );
    expect(view).toEqual({ kind: 'empty' });
  });

  it('献立のレシピがレシピデータに無ければ mismatch(落とさず案内する)', () => {
    expect(shoppingView(request({ meals: [{ date: '2026-01-05', recipeId: 'no-such-recipe' }] }))).toEqual(
      { kind: 'mismatch' },
    );
  });
});
