import { describe, expect, it } from 'vitest';

import { KONBINI_PRODUCTS, KONBINI_STORES } from './products';
import { validateKonbiniProducts } from './validate';

/** 商品 1 点を、指定した項目だけ壊した行にする。 */
function row(patch: Record<string, unknown>): Record<string, unknown> {
  return { ...KONBINI_PRODUCTS[0], ...patch };
}

/** 項目を 1 つ落とした行にする。 */
function without(key: string): Record<string, unknown> {
  const broken = row({});
  delete broken[key];
  return broken;
}

const messages = (rows: readonly unknown[]): string => validateKonbiniProducts(rows).join('\n');

describe('validateKonbiniProducts', () => {
  it('同梱の商品表は検証を通る', () => {
    expect(validateKonbiniProducts(KONBINI_PRODUCTS)).toEqual([]);
  });

  it('商品は 10〜20 点で、2 社が混ざっている(親 Issue §3.3)', () => {
    expect(KONBINI_PRODUCTS.length).toBeGreaterThanOrEqual(10);
    expect(KONBINI_PRODUCTS.length).toBeLessThanOrEqual(20);
    for (const store of KONBINI_STORES) {
      expect(KONBINI_PRODUCTS.filter((product) => product.store === store).length).toBeGreaterThan(0);
    }
  });

  it('kcal が PFC の 4-4-9 換算と合わない行を落とす', () => {
    // kcal だけ 10 倍にした行(桁の誤り)。
    expect(messages([row({ kcal: 1740 })])).toContain('kcal が PFC(4-4-9 換算)と合いません');
  });

  it('PFC が欠けた行を落とす', () => {
    expect(messages([without('proteinG')])).toContain('proteinG がありません');
    expect(messages([without('fatG')])).toContain('fatG がありません');
    expect(messages([without('carbsG')])).toContain('carbsG がありません');
  });

  it('PFC が数でない行を落とす', () => {
    expect(messages([row({ fatG: '2' })])).toContain('fatG は数にしてください');
  });

  it('綴り違いのキーを落とす', () => {
    expect(messages([row({ protainG: 5 })])).toContain('使えないキー: protainG');
  });

  it('知らない店を落とす', () => {
    expect(messages([row({ store: 'ローソン' })])).toContain('store は セブン-イレブン / ファミリーマート');
  });

  it('id の重複を落とす', () => {
    expect(messages([row({}), row({})])).toContain('が products[0] と重複しています');
  });

  it('価格が整数でない行を落とす', () => {
    expect(messages([row({ priceYen: 148.5 })])).toContain('priceYen は整数にしてください');
  });
});
