import { describe, expect, it } from 'vitest';

import type { NutritionTargets } from '../../solver/types';
import {
  MAX_ITEMS,
  MIN_ITEMS,
  chooseKonbiniCombination,
  deficitForMeal,
  konbiniLabel,
  type KonbiniCombination,
} from './combine';
import { KONBINI_PRODUCTS, type KonbiniProduct } from './products';

/** 組み合わせの総量。 */
const itemsOf = (combination: KonbiniCombination): number =>
  combination.picks.reduce((sum, pick) => sum + pick.count, 0);

/** 絶対値の合計。乖離が減ったかを見るための素朴な尺度。 */
const absolute = (nutrition: NutritionTargets): number =>
  Math.abs(nutrition.kcal) +
  Math.abs(nutrition.proteinG) +
  Math.abs(nutrition.fatG) +
  Math.abs(nutrition.carbsG);

const pickOf = (combination: KonbiniCombination) =>
  combination.picks.map((pick) => `${pick.product.id}×${pick.count}`);

describe('deficitForMeal', () => {
  it('その枠以外の食事で埋まっていない量を返す', () => {
    // その日は 200 kcal 足りない。昼食の枠(500 kcal)を置き換えるなら、700 kcal ぶんが残り。
    const gap: NutritionTargets = { kcal: -200, proteinG: -7, fatG: -8, carbsG: -30 };
    const lunch: NutritionTargets = { kcal: 500, proteinG: 20, fatG: 15, carbsG: 80 };

    expect(deficitForMeal(lunch, gap)).toEqual({
      kcal: 700,
      proteinG: 27,
      fatG: 23,
      carbsG: 110,
    });
  });

  it('その日が目標どおりなら、枠の栄養がそのまま不足量になる', () => {
    const slot: NutritionTargets = { kcal: 500, proteinG: 20, fatG: 15, carbsG: 80 };

    expect(deficitForMeal(slot, { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 })).toEqual(slot);
  });
});

describe('chooseKonbiniCombination', () => {
  it('不足量に近い 2〜3 点を返す', () => {
    const combination = chooseKonbiniCombination({
      deficit: { kcal: 600, proteinG: 40, fatG: 15, carbsG: 60 },
    });

    expect(combination.picks.length).toBeGreaterThanOrEqual(MIN_ITEMS);
    expect(itemsOf(combination)).toBeLessThanOrEqual(MAX_ITEMS);
    // 選んだ商品と合計栄養が対応している。
    const expected = combination.picks.reduce(
      (total, pick) => ({
        kcal: total.kcal + pick.product.kcal * pick.count,
        proteinG: total.proteinG + pick.product.proteinG * pick.count,
        fatG: total.fatG + pick.product.fatG * pick.count,
        carbsG: total.carbsG + pick.product.carbsG * pick.count,
      }),
      { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 },
    );
    expect(combination.total).toEqual(expected);
    // 600 kcal / P 40g の不足に対して、kcal は 1 割以内、たんぱく質は 5g 以内。
    expect(Math.abs(combination.total.kcal - 600)).toBeLessThan(60);
    expect(Math.abs(combination.total.proteinG - 40)).toBeLessThan(5);
  });

  it('その枠の乖離を減らす(申告すると、その日の差が小さくなる)', () => {
    const targets: NutritionTargets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
    const meals: NutritionTargets[] = [
      { kcal: 400, proteinG: 15, fatG: 12, carbsG: 50 },
      { kcal: 500, proteinG: 18, fatG: 15, carbsG: 70 },
      { kcal: 500, proteinG: 20, fatG: 15, carbsG: 80 },
    ];
    const actual = meals.reduce((total, meal) => ({
      kcal: total.kcal + meal.kcal,
      proteinG: total.proteinG + meal.proteinG,
      fatG: total.fatG + meal.fatG,
      carbsG: total.carbsG + meal.carbsG,
    }));
    const gap = {
      kcal: actual.kcal - targets.kcal,
      proteinG: actual.proteinG - targets.proteinG,
      fatG: actual.fatG - targets.fatG,
      carbsG: actual.carbsG - targets.carbsG,
    };

    // 夕食(3食目)をコンビニで置き換える。
    const dinner = meals[2];
    const combination = chooseKonbiniCombination({ deficit: deficitForMeal(dinner, gap) });
    const after = {
      kcal: gap.kcal - dinner.kcal + combination.total.kcal,
      proteinG: gap.proteinG - dinner.proteinG + combination.total.proteinG,
      fatG: gap.fatG - dinner.fatG + combination.total.fatG,
      carbsG: gap.carbsG - dinner.carbsG + combination.total.carbsG,
    };

    expect(absolute(after)).toBeLessThan(absolute(gap));
  });

  it('同じ入力からは同じ組み合わせを返す', () => {
    const deficit: NutritionTargets = { kcal: 500, proteinG: 30, fatG: 12, carbsG: 60 };

    expect(chooseKonbiniCombination({ deficit })).toEqual(chooseKonbiniCombination({ deficit }));
  });

  it('もう食べすぎている栄養は足さない', () => {
    const combination = chooseKonbiniCombination({
      deficit: { kcal: -200, proteinG: -20, fatG: -10, carbsG: -30 },
    });

    // どこも足りていないので、いちばん小さい商品 2 点が最善。
    expect(pickOf(combination)).toEqual(['famima-miso-soup×2']);
  });

  it('不足量が大きくても 3 点までしか返さない', () => {
    const combination = chooseKonbiniCombination({
      deficit: { kcal: 1600, proteinG: 90, fatG: 60, carbsG: 200 },
    });

    expect(itemsOf(combination)).toBeLessThanOrEqual(MAX_ITEMS);
    expect(itemsOf(combination)).toBeGreaterThanOrEqual(MIN_ITEMS);
  });

  it('栄養が同じなら安いほうを選ぶ', () => {
    const nutrition = { kcal: 205, proteinG: 20, fatG: 5, carbsG: 20 };
    const products: KonbiniProduct[] = [
      { id: 'dear', name: '高いほう', store: 'セブン-イレブン', ...nutrition, priceYen: 300 },
      { id: 'cheap', name: '安いほう', store: 'ファミリーマート', ...nutrition, priceYen: 120 },
    ];

    const combination = chooseKonbiniCombination({
      deficit: { kcal: 410, proteinG: 40, fatG: 10, carbsG: 40 },
      products,
    });

    expect(pickOf(combination)).toEqual(['cheap×2']);
  });

  it('安さだけで栄養の合わない組み合わせは選ばない', () => {
    const products: KonbiniProduct[] = [
      // 安いが、たんぱく質がほとんど無く脂質に寄っている。
      {
        id: 'cheap-far',
        name: '安いが遠い',
        store: 'セブン-イレブン',
        kcal: 274,
        proteinG: 5,
        fatG: 26,
        carbsG: 5,
        priceYen: 60,
      },
      {
        id: 'dear-close',
        name: '高いが近い',
        store: 'ファミリーマート',
        kcal: 450,
        proteinG: 30,
        fatG: 10,
        carbsG: 60,
        priceYen: 500,
      },
    ];

    const combination = chooseKonbiniCombination({
      deficit: { kcal: 450, proteinG: 30, fatG: 10, carbsG: 60 },
      products,
    });

    // 安いほうだけを 2 点買えば 120 円で済むが、栄養のずれが大きいので採らない。
    expect(combination.priceYen).toBe(560);
    expect(pickOf(combination)).toEqual(['cheap-far×1', 'dear-close×1']);
  });

  it('商品の表に無い組み合わせは返さない', () => {
    const combination = chooseKonbiniCombination({
      deficit: { kcal: 700, proteinG: 40, fatG: 20, carbsG: 90 },
    });
    const known = new Set(KONBINI_PRODUCTS.map((product) => product.id));

    for (const pick of combination.picks) {
      expect(known.has(pick.product.id)).toBe(true);
      expect(pick.count).toBeGreaterThan(0);
    }
    expect(combination.priceYen).toBe(
      combination.picks.reduce((sum, pick) => sum + pick.product.priceYen * pick.count, 0),
    );
  });

  it('商品の表が空なら落とす', () => {
    expect(() =>
      chooseKonbiniCombination({
        deficit: { kcal: 500, proteinG: 30, fatG: 10, carbsG: 60 },
        products: [],
      }),
    ).toThrow('コンビニ商品の表が空です');
  });
});

describe('konbiniLabel', () => {
  it('商品名と個数を残す', () => {
    const combination = chooseKonbiniCombination({
      deficit: { kcal: 600, proteinG: 40, fatG: 15, carbsG: 60 },
    });

    const items = combination.picks.map((pick) => `${pick.product.name}×${pick.count}`).join('、');
    expect(konbiniLabel(combination)).toBe(`コンビニ: ${items}`);
  });
});
