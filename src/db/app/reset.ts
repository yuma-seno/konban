/**
 * 保存したデータを全部消す(#135、設定の「データを削除」)。
 *
 * 消す順は子から親へ。`meal_slots` は `plans` を、`plans` は `profiles` を外部キーで
 * 参照しているので、逆順に消すと外部キー制約に当たる。
 *
 * 消すのはアプリのデータだけ。レシピDB(`assets/db/recipes.db`)は同梱物なので触らない。
 */
import type { AppDatabase } from './driver';
import { mealSlots, pantryItems, plans, profiles } from './schema';

/** 献立・食事・プロフィール・家にあるものを全部消す。消したあとは初期設定からやり直しになる。 */
export async function clearAppData(db: AppDatabase): Promise<void> {
  await db.delete(mealSlots);
  await db.delete(plans);
  await db.delete(pantryItems);
  await db.delete(profiles);
}
