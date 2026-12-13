import { readdirSync, readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

import { MICRONUTRIENTS, MICRONUTRIENT_UNITS } from './nutrients';
import { COMPOSITION_NUTRIENTS, INGREDIENT_GROUP, nutrientsOfIngredients } from './composition';

const recipesDir = new URL('../../recipes', import.meta.url).pathname;

/** `recipes/*.yaml` をそのまま読む(検証は scripts 側の仕事なので、ここは素読み)。 */
function readRecipes(): { id: string; ingredients: { name: string; g: number }[] }[] {
  return readdirSync(recipesDir)
    .filter((name) => name.endsWith('.yaml'))
    .map((name) => parse(readFileSync(`${recipesDir}/${name}`, 'utf8')));
}

describe('COMPOSITION_NUTRIENTS', () => {
  it('画面の栄養素から食塩を除いた並びと一致する(食塩はレシピの saltG が持つ)', () => {
    const withoutSalt = MICRONUTRIENTS.filter((nutrient) => nutrient !== 'salt');
    expect([...COMPOSITION_NUTRIENTS]).toEqual(withoutSalt);
  });
});

describe('INGREDIENT_GROUP', () => {
  it('レシピに出てくる食材はすべて食品群に割り当ててある', () => {
    const names = new Set(readRecipes().flatMap((recipe) => recipe.ingredients.map((i) => i.name)));
    const missing = [...names].filter((name) => !(name in INGREDIENT_GROUP));
    expect(missing).toEqual([]);
  });

  it('群の値はすべて非負で、単位に合った桁にある', () => {
    // 100g あたりの値。桁の取り違え(µg と mg の混同)を落とすのが目的。
    for (const name of Object.keys(INGREDIENT_GROUP)) {
      const amounts = nutrientsOfIngredients([{ name, g: 100 }]);
      for (const nutrient of COMPOSITION_NUTRIENTS) {
        const unit = MICRONUTRIENT_UNITS[nutrient];
        const value = amounts[nutrient];
        expect(value, `${name} の ${nutrient}`).toBeGreaterThanOrEqual(0);
        expect(value, `${name} の ${nutrient}(${unit})`).toBeLessThan(unit === 'µg' ? 5000 : 3000);
      }
      // 食塩は食品群が持たない(レシピの saltG が正)。
      expect(amounts.salt).toBe(0);
    }
  });
});

describe('nutrientsOfIngredients', () => {
  it('水だけのレシピは 0', () => {
    const amounts = nutrientsOfIngredients([{ name: '水', g: 400 }]);
    for (const nutrient of COMPOSITION_NUTRIENTS) expect(amounts[nutrient]).toBe(0);
  });

  it('グラムに比例して増える', () => {
    const one = nutrientsOfIngredients([{ name: 'ほうれん草', g: 50 }]);
    const two = nutrientsOfIngredients([{ name: 'ほうれん草', g: 100 }]);
    expect(two.vitaminA).toBeCloseTo(one.vitaminA * 2);
    expect(two.iron).toBeCloseTo(one.iron * 2);
  });

  it('食材をまたいで足し合わせる(卵と牛乳のカルシウムは両方から来る)', () => {
    const amounts = nutrientsOfIngredients([
      { name: '卵', g: 100 },
      { name: '牛乳', g: 100 },
    ]);
    expect(amounts.calcium).toBeCloseTo(50 + 110);
    expect(amounts.vitaminB12).toBeCloseTo(1.1 + 0.3);
  });
});
