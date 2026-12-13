/**
 * 保存したデータを全部消す(#135、設定の「データを削除」)。
 *
 * 消す順は子から親へ。`meal_slots` は `plans` を、`plans` は `profiles` を外部キーで
 * 参照しているので、逆順に消すと外部キー制約に当たる。途中で落ちて「献立だけ消えて
 * プロフィールが残る」状態を作らないよう、1つのトランザクションで消す。
 *
 * 呼ぶのはデータ層の `deleteAll` が成功したあとだけ(`src/data/reset.ts`)。先に
 * こちらを消すと、Drive の消去に失敗したときに次の同期で古い文書が戻ってくる。
 *
 * 消すのはアプリのデータだけ。レシピDB(`assets/db/recipes.db`)は同梱物なので触らない。
 */
import type { AppDatabase } from './driver';
import { mealSlots, pantryItems, plans, profiles } from './schema';

/** 献立・食事・プロフィール・家にあるものを全部消す。消したあとは初期設定からやり直しになる。 */
export async function clearAppData(db: AppDatabase): Promise<void> {
  await db.transaction(async (tx) => {
    await tx.delete(mealSlots);
    await tx.delete(plans);
    await tx.delete(pantryItems);
    await tx.delete(profiles);
  });
}
