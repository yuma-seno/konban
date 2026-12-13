/**
 * 「家にあるもの」画面に何を出すか(親 Issue §3.4)。
 *
 * 売り場ごとにまとめ、その中は期限が近い順に並べる。期限が近いものには琥珀の点を
 * 付ける。アラートもバッジも出さないので、気づくのはこの画面を開いたときだけ。
 */
import type { PantryItem } from './items';
import { AISLES, ingredientInfo, type Aisle } from './master';
import { expiryLabel, isExpiringSoon, remainingLabel } from './remaining';

export interface PantryRow<T extends PantryItem = PantryItem> {
  item: T;
  /** 「12/14 まで」。 */
  expiry: string;
  /** 「残り 200 g」「残り 18%」。 */
  remaining: string;
  /** 期限が近い。琥珀の点を付ける。 */
  expiringSoon: boolean;
}

export interface PantryGroup<T extends PantryItem = PantryItem> {
  aisle: Aisle;
  rows: PantryRow<T>[];
}

/** 売り場ごとの行。売り場の順はマスタの順、行は期限が近い順。 */
export function pantryGroups<T extends PantryItem>(
  items: readonly T[],
  today: string,
): PantryGroup<T>[] {
  const groups = new Map<Aisle, PantryRow<T>[]>();

  for (const item of items) {
    const row: PantryRow<T> = {
      item,
      expiry: expiryLabel(item.expiresAt, today),
      remaining: remainingLabel(item),
      expiringSoon: isExpiringSoon(item.expiresAt, today),
    };
    const aisle = ingredientInfo(item.name).aisle;
    const rows = groups.get(aisle);
    if (rows) {
      rows.push(row);
    } else {
      groups.set(aisle, [row]);
    }
  }

  return AISLES.flatMap((aisle) => {
    const rows = groups.get(aisle);
    if (!rows) return [];
    // 期限が同じなら名前で決める(同じ入力なら同じ並び)。
    rows.sort((a, b) => compareDate(a.item.expiresAt, b.item.expiresAt) || compareName(a, b));
    return [{ aisle, rows }];
  });
}

function compareDate(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function compareName(a: PantryRow, b: PantryRow): number {
  return a.item.name < b.item.name ? -1 : a.item.name > b.item.name ? 1 : 0;
}
