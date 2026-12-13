/**
 * `app.db` に残る旧ユーザーデータを、移行の入力の形で読む(#148 第4段)。
 *
 * 画面はもうこの DB を書かない(`src/data/`)。ここを呼ぶのは移行のときだけで、
 * 移行が済んだ端末では呼ばない(`src/data/store.ts` の `migrateLegacyOnce`)。
 *
 * 並び順は `id` の昇順。プロフィールの並びは「先頭が本人」(移行が `relation` を
 * 決める)、献立の並びは「作った順」で、どちらも挿入順がそのまま意味を持つ。
 */
import { asc } from 'drizzle-orm';

import { isPantryUnit } from '../../pantry/items';
import type { LegacyRows } from '../../data/legacy';
import type { AppDatabase } from './driver';
import { mealSlots, pantryItems, plans, profiles } from './schema';

export async function readLegacyRows(db: AppDatabase): Promise<LegacyRows> {
  const [profileRows, planRows, slotRows, itemRows] = await Promise.all([
    db.select().from(profiles).orderBy(asc(profiles.id)),
    db.select().from(plans).orderBy(asc(plans.id)),
    db.select().from(mealSlots).orderBy(asc(mealSlots.id)),
    db.select().from(pantryItems).orderBy(asc(pantryItems.id)),
  ]);

  return {
    profiles: profileRows,
    plans: planRows,
    // 1食ごとの id は文書が持たない(`(date, mealType)` が献立の中で一意)。
    mealSlots: slotRows.map(({ id: _id, ...slot }) => slot),
    pantryItems: itemRows.map(({ id: _id, createdAt: _createdAt, ...item }) => ({
      ...item,
      // 列に型が無い。書いていたのはパントリー画面だけなので値は単位そのものだが、
      // 読む側で絞る。
      unit: isPantryUnit(item.unit) ? item.unit : 'g',
    })),
  };
}
