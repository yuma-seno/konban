/**
 * 家にあるもの(パントリー)の保存と読み出し(親 Issue §3.4)。
 *
 * 1品1行。同じ食材を2本買えば2行になり、残量は `listPantry` を呼ぶ側が名前で合算する
 * (`src/shopping/buy.ts`)。行を1つに潰さないのは、買った日が違えば期限も違うため。
 *
 * 残量は推定なので、行の `quantity` は画面から書き換える(`setPantryQuantity`)。
 */
import { asc, eq } from 'drizzle-orm';

import type { PantryItem, PantryUnit } from '../../pantry/items';
import { isPantryUnit } from '../../pantry/items';
import type { AppDatabase } from './driver';
import { pantryItems, type PantryItemRow } from './schema';

export interface StoredPantryItem extends PantryItem {
  id: number;
}

/** 保存する1品。id は DB が決めるので渡さない。 */
export async function addPantryItem(db: AppDatabase, item: PantryItem): Promise<number> {
  const [row] = await db
    .insert(pantryItems)
    .values({
      name: item.name,
      quantity: item.quantity,
      purchased: item.purchased,
      unit: item.unit,
      expiresAt: item.expiresAt,
      createdAt: new Date().toISOString(),
    })
    .returning({ id: pantryItems.id });
  return row.id;
}

/** 買ったものを戻す。同じ行があれば足すのではなく、買った量で1行増やす。 */
export function removePantryItem(db: AppDatabase, id: number): Promise<unknown> {
  return db.delete(pantryItems).where(eq(pantryItems.id, id));
}

/** 残量を手で直す。 */
export async function setPantryQuantity(
  db: AppDatabase,
  id: number,
  quantity: number,
): Promise<void> {
  await db
    .update(pantryItems)
    .set({ quantity: Math.max(0, quantity) })
    .where(eq(pantryItems.id, id));
}

/** 保存してあるものを、買った順に返す。 */
export async function listPantry(db: AppDatabase): Promise<StoredPantryItem[]> {
  const rows = await db.select().from(pantryItems).orderBy(asc(pantryItems.id));
  return rows.map(toStoredPantryItem);
}

/** 単位は保存された文字列。知らない単位は g として読む(レシピと同じ単位)。 */
function toStoredPantryItem(row: PantryItemRow): StoredPantryItem {
  const unit: PantryUnit = isPantryUnit(row.unit) ? row.unit : 'g';
  return {
    id: row.id,
    name: row.name,
    quantity: row.quantity,
    purchased: row.purchased,
    unit,
    expiresAt: row.expiresAt,
  };
}
