import { readFileSync, readdirSync } from 'node:fs';

import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

import { AISLES, MARGIN_CONDIMENT, MARGIN_MINOR, PANTRY_STAPLES, ingredientInfo, searchIngredients } from './master';

const RECIPES = new URL('../../recipes/', import.meta.url);

const ingredientNames = readdirSync(RECIPES)
  .filter((file) => file.endsWith('.yaml'))
  .flatMap((file) => {
    const recipe = parse(readFileSync(new URL(file, RECIPES), 'utf8')) as {
      ingredients: { name: string }[];
    };
    return recipe.ingredients.map((ingredient) => ingredient.name);
  });

describe('売り場のマスタ', () => {
  it('レシピに出てくる食材は、すべて売り場が決まっている', () => {
    const unknown = [...new Set(ingredientNames)].filter(
      (name) => ingredientInfo(name).aisle === 'その他',
    );
    expect(unknown).toEqual([]);
  });

  it('水は買わない', () => {
    expect(ingredientInfo('水').buyable).toBe(false);
    expect(ingredientInfo('玉ねぎ').buyable).toBe(true);
  });

  it('表に無い食材は「その他」で、買うものとして扱う', () => {
    const info = ingredientInfo('宇宙芋');
    expect(info.aisle).toBe('その他');
    expect(info.buyable).toBe(true);
    expect(AISLES).toContain(info.aisle);
  });
});

describe('買う量の丸め幅', () => {
  it('味を決める調味料は5%、それ以外の食材は50%', () => {
    expect(ingredientInfo('しょうゆ').margin).toBe(MARGIN_CONDIMENT);
    expect(ingredientInfo('塩こしょう').margin).toBe(MARGIN_CONDIMENT);
    expect(ingredientInfo('玉ねぎ').margin).toBe(MARGIN_MINOR);
    expect(ingredientInfo('鶏むね肉').margin).toBe(MARGIN_MINOR);
  });

  it('調味料だけが調味料フラグを持つ', () => {
    const condiments = [...new Set(ingredientNames)].filter(
      (name) => ingredientInfo(name).condiment,
    );
    expect(condiments).toContain('しょうゆ');
    expect(condiments).not.toContain('玉ねぎ');
    for (const name of condiments) expect(ingredientInfo(name).aisle).toBe('調味料');
  });
});

describe('常備品', () => {
  it('常備品はすべて調味料で、買った量が決まっている', () => {
    for (const staple of PANTRY_STAPLES) {
      expect(ingredientInfo(staple.name).condiment).toBe(true);
      expect(staple.packageG).toBeGreaterThan(0);
    }
  });
});

describe('食材の検索', () => {
  it('マスタ全体から名前で探せる。買わない水は出さない', () => {
    expect(searchIngredients('玉')).toContain('玉ねぎ');
    expect(searchIngredients('ごま')).toEqual(expect.arrayContaining(['白ごま', 'ごま油']));
    expect(searchIngredients('水')).not.toContain('水');
    expect(searchIngredients('  ')).toEqual([]);
  });
});
