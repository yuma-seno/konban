import { describe, expect, it } from 'vitest';

import { MICRONUTRIENTS } from './nutrients';
import { ageBand, fiberTargetG, referenceAmounts, referenceIntakes } from './reference';

describe('referenceIntakes', () => {
  it('30代の女性は、デザイン 05 に出ている基準値になる', () => {
    const intakes = referenceIntakes('female', 34);
    expect(intakes.vitaminA.amount).toBe(700);
    expect(intakes.vitaminB1.amount).toBe(1.2);
    expect(intakes.vitaminB2.amount).toBe(1.2);
    expect(intakes.vitaminC.amount).toBe(100);
    expect(intakes.vitaminD.amount).toBe(8.5);
    expect(intakes.vitaminE.amount).toBe(5.5);
    expect(intakes.folate.amount).toBe(240);
    expect(intakes.vitaminB12.amount).toBe(2.4);
    expect(intakes.calcium.amount).toBe(650);
    expect(intakes.iron.amount).toBe(10.5);
    expect(intakes.zinc.amount).toBe(8);
    expect(intakes.potassium.amount).toBe(2000);
    expect(intakes.magnesium.amount).toBe(290);
  });

  it('食塩だけが上限(未満)の目標で、他は充足率の目標', () => {
    const intakes = referenceIntakes('female', 34);
    expect(intakes.salt).toMatchObject({ amount: 6.5, unit: 'g', kind: 'limit' });
    for (const nutrient of MICRONUTRIENTS.filter((n) => n !== 'salt')) {
      expect(intakes[nutrient].kind).toBe('target');
    }
  });

  it('ビタミン8・ミネラル13のすべてに基準値がある', () => {
    const intakes = referenceIntakes('male', 40);
    expect(Object.keys(intakes)).toHaveLength(21);
    for (const nutrient of MICRONUTRIENTS) {
      expect(intakes[nutrient].amount).toBeGreaterThan(0);
    }
  });

  it('性別で値が変わる(鉄は月経のある女性のほうが多い)', () => {
    expect(referenceIntakes('female', 30).iron.amount).toBe(10.5);
    expect(referenceIntakes('male', 30).iron.amount).toBe(7.5);
  });

  it('年齢の区分の境目で値が切り替わる', () => {
    expect(ageBand(29)).toBe('18-29');
    expect(ageBand(30)).toBe('30-49');
    expect(referenceIntakes('female', 29).calcium.amount).toBe(650);
    expect(referenceIntakes('male', 29).calcium.amount).toBe(800);
  });

  it('基準値だけを取り出せる', () => {
    const amounts = referenceAmounts(referenceIntakes('female', 34));
    expect(amounts).toMatchObject({ vitaminA: 700, salt: 6.5, iron: 10.5 });
  });
});

describe('fiberTargetG', () => {
  it('18〜64歳は男性21g・女性18g', () => {
    expect(fiberTargetG('male', 40)).toBe(21);
    expect(fiberTargetG('female', 34)).toBe(18);
  });

  it('65歳以上は少し下がる', () => {
    expect(fiberTargetG('male', 70)).toBe(20);
    expect(fiberTargetG('female', 70)).toBe(17);
  });
});
