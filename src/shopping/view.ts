/**
 * 買い物リスト画面に何を出すかの決定(親 Issue §3.4)。
 *
 * 一覧そのものは `buildShoppingList` が作り(`list.ts`)、何をどれだけ買うかは
 * `planPurchase` が決める(`buy.ts`)。ここが決めるのは、画面が描く3つの形と、
 * 上に1行だけ出す「そろそろ切れます」。
 *
 * - 範囲内に食事が無い・家にあるもので足りる → 空の案内。
 * - 献立のレシピがレシピデータに無い(`ShoppingInputError`) → 空と同じ淡い案内。
 *   買い忘れとして黙って落とすより、作り直せることを伝えるほうがよい。
 */
import type { PantryItem } from '../pantry/items';
import { lowestCondiment, remainingRatio } from '../pantry/remaining';
import type { AisleGroup } from './aisles';
import { planPurchase, type Purchase } from './buy';
import {
  ShoppingInputError,
  buildShoppingList,
  type ShoppingListRequest,
} from './list';

/** 買い物リストの上に出す1行。少なくなった調味料が無ければ null。 */
export interface LowCondiment {
  name: string;
  /** 残量の割合(%)。 */
  percent: number;
}

export type ShoppingView =
  /** 買うものがあった。 */
  | { kind: 'items'; groups: AisleGroup<Purchase>[]; condiments: Purchase[]; low: LowCondiment | null }
  /** この範囲で買うものは無い。 */
  | { kind: 'empty' }
  /** 献立とレシピデータが食い違っていて集計できない。 */
  | { kind: 'mismatch' };

export interface ShoppingViewRequest extends ShoppingListRequest {
  /** 家にあるもの。 */
  pantry: readonly PantryItem[];
  /** 家にあるものを省くか。 */
  usePantry: boolean;
}

export function shoppingView(request: ShoppingViewRequest): ShoppingView {
  const { pantry, usePantry } = request;

  let plan;
  try {
    plan = planPurchase({ items: buildShoppingList(request), pantry, usePantry });
  } catch (error) {
    // 画面が作る範囲は常に `YYYY-MM-DD` なので、日付の形式で落ちることはない。
    // ここに来るのは「献立のレシピがレシピデータに無い」場合だけ。
    if (error instanceof ShoppingInputError) return { kind: 'mismatch' };
    throw error;
  }

  if (plan.groups.length === 0 && plan.condiments.length === 0) return { kind: 'empty' };

  const low = lowestCondiment(pantry);
  return {
    kind: 'items',
    groups: plan.groups,
    condiments: plan.condiments,
    low: low ? { name: low.name, percent: Math.round(remainingRatio(low) * 100) } : null,
  };
}
