/**
 * 何をどれだけ買うか(親 Issue §3.4)。
 *
 * 集計した「必要量」から、家にある分を引き、食材ごとの丸め幅で切り上げる
 * (`margin.ts`)。家にある量が必要量とほとんど同じなら買わない。その「ほとんど」が
 * 丸め幅で、味を決める調味料は5%、それ以外は50%。
 *
 * 買い物リストが細かすぎる、というのがこの一式の出発点なので、調味料は売り場の
 * 一覧に混ぜず、畳んだ1行にまとめて返す(`condiments`)。
 */
import { ingredientInfo } from '../pantry/master';
import type { PantryItem } from '../pantry/items';
import { groupByAisle, type AisleGroup } from './aisles';
import type { ShoppingListItem } from './list';
import { roundUpWithMargin } from './margin';

export interface Purchase {
  name: string;
  /** 買う量(g)。 */
  g: number;
}

export interface BuyPlan {
  /** 売り場ごとの買うもの。調味料は入らない。 */
  groups: AisleGroup<Purchase>[];
  /** 畳んだ調味料。 */
  condiments: Purchase[];
}

export interface BuyRequest {
  items: readonly ShoppingListItem[];
  /** 家にあるもの。 */
  pantry: readonly PantryItem[];
  /** 家にあるものを省くか。false なら家にあっても必要量を全部買う。 */
  usePantry: boolean;
}

export function planPurchase({ items, pantry, usePantry }: BuyRequest): BuyPlan {
  const stock = new Map<string, number>();
  if (usePantry) {
    for (const item of pantry) {
      stock.set(item.name, (stock.get(item.name) ?? 0) + item.quantity);
    }
  }

  const purchases: Purchase[] = [];
  for (const item of items) {
    const info = ingredientInfo(item.name);
    if (!info.buyable) continue;

    const have = stock.get(item.name) ?? 0;
    // 調味料は量でなく「ある／切れた」。ある(量が1以上の行がある)なら買わず、
    // 切れたものは、レシピの量をそのまま買い物に上げる。
    if (info.condiment) {
      if (have <= 0) purchases.push({ name: item.name, g: roundUpWithMargin(item.g, info.margin) });
      continue;
    }
    // 家にある量が、丸めてよい幅の中に入っていれば買わない。300g あれば 320g の
    // レシピはそのまま作れる、という判断がこれ。
    if (have >= item.g * (1 - info.margin)) continue;

    purchases.push({ name: item.name, g: roundUpWithMargin(item.g - have, info.margin) });
  }

  const condiments = purchases.filter((purchase) => ingredientInfo(purchase.name).condiment);
  const others = purchases.filter((purchase) => !ingredientInfo(purchase.name).condiment);

  return { groups: groupByAisle(others), condiments };
}
