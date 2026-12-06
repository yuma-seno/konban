import { describe, expect, it } from 'vitest';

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
    { name: 'にんじん', g: 50 },
  ],
};

const RANGE = { from: '2026-01-05', to: '2026-01-11' };

describe('shoppingView', () => {
  it('範囲内の食事があれば、合計した一覧を返す', () => {
    const view = shoppingView({
      meals: [
        { date: '2026-01-05', recipeId: 'stew' },
        { date: '2026-01-06', recipeId: 'stew' },
      ],
      range: RANGE,
      recipes: [RECIPE],
    });

    expect(view).toEqual({
      kind: 'items',
      items: [
        { name: '玉ねぎ', g: 200 },
        { name: 'にんじん', g: 100 },
      ],
    });
  });

  it('範囲内に食事が無ければ空(献立がまだ無いときも同じ)', () => {
    expect(shoppingView({ meals: [], range: RANGE, recipes: [RECIPE] })).toEqual({ kind: 'empty' });
    // 範囲の外の食事だけがあるときも、この範囲には何も無い。
    expect(
      shoppingView({
        meals: [{ date: '2026-02-01', recipeId: 'stew' }],
        range: RANGE,
        recipes: [RECIPE],
      }),
    ).toEqual({ kind: 'empty' });
  });

  it('献立のレシピがレシピデータに無ければ mismatch(落とさず案内する)', () => {
    expect(
      shoppingView({
        meals: [{ date: '2026-01-05', recipeId: 'no-such-recipe' }],
        range: RANGE,
        recipes: [RECIPE],
      }),
    ).toEqual({ kind: 'mismatch' });
  });
});
