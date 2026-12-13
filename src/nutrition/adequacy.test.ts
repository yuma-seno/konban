import { describe, expect, it } from 'vitest';

import {
  bandOf,
  dayAdequacy,
  formatAmount,
  formatIntake,
  formatReference,
  percentText,
  ratioOf,
  shortfalls,
} from './adequacy';
import { fillAmounts, zeroAmounts } from './nutrients';
import { referenceAmounts, referenceIntakes } from './reference';

const INTAKES = referenceIntakes('female', 34);

describe('ratioOf', () => {
  it('基準に対する割合を返す', () => {
    expect(ratioOf(86, 100)).toBeCloseTo(0.86);
    expect(ratioOf(100, 100)).toBe(1);
  });

  it('基準が 0 のときは 0 除算せず、満たしている扱いにする', () => {
    expect(ratioOf(10, 0)).toBe(1);
  });
});

describe('dayAdequacy', () => {
  const actual = fillAmounts({ vitaminC: 86, iron: 7.5, salt: 6.4 });
  const rows = dayAdequacy(actual, INTAKES);

  it('ビタミン8・ミネラル13の順に、基準値と実績を返す', () => {
    expect(rows).toHaveLength(21);
    expect(rows[0]).toMatchObject({ nutrient: 'vitaminA', label: 'ビタミンA', reference: 700, unit: 'µg' });
    expect(rows[21 - 13]).toMatchObject({ nutrient: 'calcium' });
    expect(rows.at(-1)).toMatchObject({ nutrient: 'molybdenum' });
  });

  it('デザイン 05 と同じ「実績 / 基準 単位」の文字になる', () => {
    expect(formatIntake(rows[3])).toBe('86 / 100 mg');
    expect(formatIntake(rows.find((r) => r.nutrient === 'iron')!)).toBe('7.5 / 10.5 mg');
  });

  it('値を持たない栄養素は 0 として足りない側に出る', () => {
    const empty = dayAdequacy(zeroAmounts(), INTAKES);
    expect(empty.every((row) => row.actual === 0 && row.ratio === 0)).toBe(true);
  });
});

describe('formatAmount', () => {
  it('整数は整数のまま、小数のある値は小数第1位まで出し、桁を区切る', () => {
    expect(formatAmount(520)).toBe('520');
    expect(formatAmount(1700)).toBe('1,700');
    expect(formatAmount(4.2)).toBe('4.2');
    expect(formatAmount(10.5)).toBe('10.5');
  });
});

describe('formatReference', () => {
  it('食塩の目標量には「未満」を添える(等号に見せない)', () => {
    const [salt] = dayAdequacy(fillAmounts({ salt: 6.4 }), INTAKES).filter((r) => r.nutrient === 'salt');
    expect(formatReference(salt)).toBe('6.5 g未満');
  });

  it('それ以外は値だけ', () => {
    const [vitaminC] = dayAdequacy(fillAmounts({}), INTAKES).filter((r) => r.nutrient === 'vitaminC');
    expect(formatReference(vitaminC)).toBe('100 mg');
  });
});

describe('percentText', () => {
  it('整数の割合にする', () => {
    expect(percentText(0.86)).toBe('86%');
    expect(percentText(1.036)).toBe('104%');
  });
});

describe('bandOf', () => {
  it('8割未満は short、8割以上は near、100%以上は met', () => {
    const rows = dayAdequacy(fillAmounts({ vitaminA: 520, vitaminC: 86, iron: 10.5 }), INTAKES);
    const byNutrient = Object.fromEntries(rows.map((row) => [row.nutrient, row]));
    expect(bandOf(byNutrient.vitaminA)).toBe('short');
    expect(bandOf(byNutrient.vitaminC)).toBe('near');
    expect(bandOf(byNutrient.iron)).toBe('met');
  });

  it('食塩は上限を超えたときだけ over(赤ではなく琥珀で出す目印)', () => {
    const [under] = dayAdequacy(fillAmounts({ salt: 6.4 }), INTAKES).filter((r) => r.nutrient === 'salt');
    const [over] = dayAdequacy(fillAmounts({ salt: 7.1 }), INTAKES).filter((r) => r.nutrient === 'salt');
    expect(bandOf(under)).toBe('met');
    expect(bandOf(over)).toBe('over');
  });
});

describe('shortfalls', () => {
  it('足りない順に、上限の項目(食塩)を除いて返す', () => {
    // 基準どおりに食べた日を土台にして、足りない項目だけを差し替える。
    const reference = referenceAmounts(INTAKES);
    const rows = dayAdequacy(
      { ...reference, vitaminD: 5.3, iron: 7.5, calcium: 480, salt: 7.1 },
      INTAKES,
    );
    expect(shortfalls(rows, 3).map((row) => row.label)).toEqual(['ビタミンD', '鉄', 'カルシウム']);
  });
});
