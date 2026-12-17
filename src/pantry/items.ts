/**
 * 家にあるもの(パントリー)の1品(親 Issue §3.4)。
 *
 * 残量は推定でしかない。「買った量 − レシピで使った量」で出すので、`purchased` は
 * 買ったときの量、`quantity` はいまある量。ずれは画面から手で直す。
 */
import { addDays } from '../solver/model';
import { ingredientInfo, PANTRY_STAPLES } from './master';

/** 残量の単位。レシピは g しか持たないので、買ったものをそのまま入れた行は g。 */
export const PANTRY_UNITS = ['g', 'mL', '個', '本', '切れ'] as const;
export type PantryUnit = (typeof PANTRY_UNITS)[number];

export interface PantryItem {
  name: string;
  /** いまある量。 */
  quantity: number;
  /** 買ったときの量。残量の割合はこれに対する比で出す。 */
  purchased: number;
  unit: PantryUnit;
  /** 消費期限。`YYYY-MM-DD`。 */
  expiresAt: string;
}

/** 単位の文字列がパントリーの単位か。DB から読んだ文字列を絞るのに使う。 */
export function isPantryUnit(unit: string): unit is PantryUnit {
  return (PANTRY_UNITS as readonly string[]).includes(unit);
}

/**
 * 買ったものを家に戻す。買った量がそのまま今回の購入量で、期限は食材ごとの日数だけ
 * 先(`master.ts` の `shelfLifeDays`)。
 */
export function fromPurchase(
  purchase: { name: string; g: number },
  today: string,
): PantryItem {
  return {
    name: purchase.name,
    quantity: purchase.g,
    purchased: purchase.g,
    unit: 'g',
    expiresAt: addDays(today, ingredientInfo(purchase.name).shelfLifeDays),
  };
}

/** 基本の調味料1品を「ある」で入れた行。 */
export function stapleItem(name: string, today: string): PantryItem | null {
  const staple = PANTRY_STAPLES.find((candidate) => candidate.name === name);
  if (!staple) return null;
  return {
    name,
    quantity: staple.packageG,
    purchased: staple.packageG,
    unit: 'g',
    expiresAt: addDays(today, ingredientInfo(name).shelfLifeDays),
  };
}

/**
 * 「食材を追加」で選んだ食材の行。調味料は量を持たず「ある」で入れる(基本の調味料は
 * 1本ぶん、それ以外は1)。ほかは入力された量(g)。
 */
export function ingredientItem(name: string, today: string, g: number): PantryItem {
  const staple = stapleItem(name, today);
  if (staple) return staple;
  const amount = ingredientInfo(name).condiment ? 1 : g;
  return {
    name,
    quantity: amount,
    purchased: amount,
    unit: 'g',
    expiresAt: addDays(today, ingredientInfo(name).shelfLifeDays),
  };
}

/** 調味料が切れているか。調味料は量ではなく、0 を「切れた」、それ以外を「ある」と読む。 */
export function isOut(item: PantryItem): boolean {
  return item.quantity <= 0;
}

/** 調味料の「ある／切れた」を入れ替えた後の残量。「ある」に戻すときは買った量に戻す。 */
export function toggledQuantity(item: PantryItem): number {
  return isOut(item) ? Math.max(1, item.purchased) : 0;
}

/**
 * 残量を手で直すときの1歩。買った量の1割(最小1)。ずれは少しずつ溜まるものなので、
 * 1割動かせれば当てにいくには足りる。
 */
export function quantityStep(item: PantryItem): number {
  return Math.max(1, Math.round(item.purchased * 0.1));
}
