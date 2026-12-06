/**
 * コンビニ商品の表(`products.ts`)の破綻チェック。
 *
 * レシピ(`scripts/validate-recipes.mjs`)と同じ考え方で、**粗い間違い**を落とす。
 * 栄養値は推定で人のレビュー待ちなので、正しさを保証するのではなく、桁の誤り・列の
 * 取り違え・項目の欠落という「読めば分かる壊れ方」をここで止める。
 *
 * - kcal と PFC の 4-4-9 換算を照合する。許容差はレシピと同じ
 *   max(30 kcal, kcal の 8%)。推定値の丸めと表示の換算差を吸収しつつ、
 *   「kcal だけ 10 倍」「P と C の取り違え」のような粗い間違いは落ちる。
 * - PFC の欠落を落とす。欠けた値を 0 とみなすと、その商品が「脂質0の強い味方」に
 *   化けて組み合わせに選ばれ続ける。
 *
 * 品数・商品名の重複・価格の型も見る。ここが通っても栄養値の正しさは保証しない。
 */
import { KONBINI_STORES, type KonbiniProduct } from './products';

/** 表に書いてよいキー。綴り違い(protainG)を落とすために全部並べる。 */
const PRODUCT_KEYS: readonly string[] = [
  'id',
  'name',
  'store',
  'kcal',
  'proteinG',
  'fatG',
  'carbsG',
  'priceYen',
];

const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/**
 * 栄養照合(4-4-9)の許容差。
 *
 * `scripts/validate-recipes.mjs` の `kcalTolerance` と同じ式。あちらはアプリの
 * バンドルに入れられない(node:fs を読む)ので、共有せず同じ式をここに置く。
 * 片方を変えるときはもう片方も変える。
 */
export function kcalTolerance(kcal: number): number {
  return Math.max(30, kcal * 0.08);
}

/** PFC を 4-4-9 換算したエネルギー(kcal)。 */
export function estimatedKcal(proteinG: number, fatG: number, carbsG: number): number {
  return 4 * proteinG + 9 * fatG + 4 * carbsG;
}

/**
 * 商品の表を検証し、壊れている点を人が読める文で返す。空配列なら破綻なし。
 *
 * 入力は `unknown` の配列にしてある。表は手で書くものなので、型の通らない行
 * (項目の欠落・文字列の混入)をテストからそのまま流し込んで落とせるようにする。
 */
export function validateKonbiniProducts(rows: readonly unknown[]): string[] {
  const errors: string[] = [];
  const seen = new Map<string, number>();

  for (const [index, row] of rows.entries()) {
    const label = `products[${index}]`;
    if (row === null || typeof row !== 'object' || Array.isArray(row)) {
      errors.push(`${label}: 商品はマッピングにしてください`);
      continue;
    }
    const product = row as Record<string, unknown>;

    const unknown = Object.keys(product).filter((key) => !PRODUCT_KEYS.includes(key));
    if (unknown.length > 0) {
      errors.push(
        `${label}: 使えないキー: ${unknown.join(', ')}(typo の疑い。使えるのは ${PRODUCT_KEYS.join(', ')})`,
      );
    }

    if (product.id === undefined) {
      errors.push(`${label}: id がありません`);
    } else if (typeof product.id !== 'string' || !ID_PATTERN.test(product.id)) {
      errors.push(`${label}: id は小文字英数字とハイフンにしてください(いま ${JSON.stringify(product.id)})`);
    } else if (seen.has(product.id)) {
      errors.push(`${label}: id "${product.id}" が products[${seen.get(product.id)}] と重複しています`);
    } else {
      seen.set(product.id, index);
    }

    if (typeof product.name !== 'string' || product.name.trim() === '') {
      errors.push(`${label}: name は空でない文字列にしてください`);
    }

    if (!KONBINI_STORES.includes(product.store as KonbiniProduct['store'])) {
      errors.push(
        `${label}: store は ${KONBINI_STORES.join(' / ')} のどれかにしてください(いま ${JSON.stringify(product.store)})`,
      );
    }

    // 型が正しい値のときだけ、範囲と栄養の照合まで進む。型の誤りはその場で 1 つ返す
    // (「kcal が文字列」の上に「PFC と合いません」を重ねても読む人の役に立たない)。
    const kcal = checkInteger(errors, label, 'kcal', product.kcal, 50, 2000);
    const priceYen = checkInteger(errors, label, 'priceYen', product.priceYen, 1, 5000);
    const proteinG = checkDecimal(errors, label, 'proteinG', product.proteinG, 0, 250);
    const fatG = checkDecimal(errors, label, 'fatG', product.fatG, 0, 250);
    const carbsG = checkDecimal(errors, label, 'carbsG', product.carbsG, 0, 350);

    if (kcal === null || proteinG === null || fatG === null || carbsG === null || priceYen === null) {
      continue;
    }

    const estimate = estimatedKcal(proteinG, fatG, carbsG);
    const tolerance = kcalTolerance(kcal);
    if (Math.abs(kcal - estimate) > tolerance) {
      errors.push(
        `${label}: kcal が PFC(4-4-9 換算)と合いません: kcal=${kcal}, 換算=${estimate.toFixed(1)} (許容差 ±${tolerance.toFixed(1)})`,
      );
    }
  }

  return errors;
}

/** 欠落・型・範囲を見る。整数として読めなければ null。 */
function checkInteger(
  errors: string[],
  label: string,
  key: string,
  value: unknown,
  min: number,
  max: number,
): number | null {
  if (value === undefined) {
    errors.push(`${label}: ${key} がありません`);
    return null;
  }
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    errors.push(`${label}: ${key} は整数にしてください(いま ${JSON.stringify(value)})`);
    return null;
  }
  if (value < min || value > max) {
    errors.push(`${label}: ${key} は ${min}〜${max} の範囲にしてください(いま ${value})`);
  }
  return value;
}

/** 欠落・型・範囲を見る。小数1位までの数として読めなければ null。 */
function checkDecimal(
  errors: string[],
  label: string,
  key: string,
  value: unknown,
  min: number,
  max: number,
): number | null {
  if (value === undefined) {
    errors.push(`${label}: ${key} がありません`);
    return null;
  }
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    errors.push(`${label}: ${key} は数にしてください(いま ${JSON.stringify(value)})`);
    return null;
  }
  if (Math.abs(value * 10 - Math.round(value * 10)) > 1e-9) {
    errors.push(`${label}: ${key} は小数1位までの数にしてください(いま ${JSON.stringify(value)})`);
  }
  if (value < min || value > max) {
    errors.push(`${label}: ${key} は ${min}〜${max} の範囲にしてください(いま ${value})`);
  }
  return value;
}
