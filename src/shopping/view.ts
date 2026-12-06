/**
 * 買い物リスト画面に何を出すかの決定(親 Issue §3.4)。
 *
 * 一覧そのものは `buildShoppingList` が作る。ここが決めるのは「出せないとき」の
 * 扱いだけで、画面はこの3つのどれかを描く。
 *
 * - 範囲内に食事が無い(献立がまだ無い・範囲の外にある) → 空の案内。
 * - 献立のレシピがレシピデータに無い(`ShoppingInputError`) → 空と同じ淡い案内。
 *   買い忘れとして黙って落とすより、作り直せることを伝えるほうがよい。
 */
import {
  ShoppingInputError,
  buildShoppingList,
  type ShoppingListItem,
  type ShoppingListRequest,
} from './list';

export type ShoppingView =
  /** 買うものがあった。 */
  | { kind: 'items'; items: ShoppingListItem[] }
  /** 範囲内に食事が無い。 */
  | { kind: 'empty' }
  /** 献立とレシピデータが食い違っていて集計できない。 */
  | { kind: 'mismatch' };

export function shoppingView(request: ShoppingListRequest): ShoppingView {
  try {
    const items = buildShoppingList(request);
    return items.length === 0 ? { kind: 'empty' } : { kind: 'items', items };
  } catch (error) {
    // 画面が作る範囲は常に `YYYY-MM-DD` なので、日付の形式で落ちることはない。
    // ここに来るのは「献立のレシピがレシピデータに無い」場合だけ。
    if (error instanceof ShoppingInputError) return { kind: 'mismatch' };
    throw error;
  }
}
