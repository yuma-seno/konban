/**
 * 家にあるもの(パントリー)の読み書き(親 Issue §3.4)。
 *
 * 1品1件。同じ食材を2本買えば2件になり、残量は `listPantry` を呼ぶ側が名前で合算する
 * (`src/shopping/buy.ts`)。1件に潰さないのは、買った日が違えば期限も違うため。
 *
 * 残量は推定なので、`quantity` は画面から書き換える(`setPantryQuantity`)。
 */
import type { AppData } from './app';
import type { PantryItem } from './document';

/** 保存する1品。id はデータ層が決めるので渡さない。 */
export type PantryItemInput = Omit<PantryItem, 'id'>;

/** 1品足し、その id を返す。同じ名前があっても足さずに1件増やす。 */
export async function addPantryItem(data: AppData, item: PantryItemInput): Promise<string> {
  const saved = await itemsOf(data);
  const next: PantryItem = { ...item, id: data.newId() };
  await data.write('pantry', { items: [...saved, next] });
  return next.id;
}

/** 1品を落とす。 */
export async function removePantryItem(data: AppData, id: string): Promise<void> {
  const saved = await itemsOf(data);
  await data.write('pantry', { items: saved.filter((item) => item.id !== id) });
}

/** 残量を手で直す。0 を下回らせない。 */
export async function setPantryQuantity(
  data: AppData,
  id: string,
  quantity: number,
): Promise<void> {
  const saved = await itemsOf(data);
  await data.write('pantry', {
    items: saved.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item,
    ),
  });
}

/** 保存してあるものを、買った順に返す。 */
export async function listPantry(data: AppData): Promise<PantryItem[]> {
  return itemsOf(data);
}

async function itemsOf(data: AppData): Promise<PantryItem[]> {
  return (await data.read()).sections.pantry.value.items;
}
