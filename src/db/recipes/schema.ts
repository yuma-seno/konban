import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/**
 * 同梱レシピDBのレシピ。1食ぶんの栄養素を持つ。
 *
 * ここは `assets/db/recipes.sql` を写したもの。列を足す・消すときは両方直す
 * (src/db/schema.test.ts が PRAGMA table_info と突き合わせている)。
 */
export const recipes = sqliteTable('recipes', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  kcal: integer('kcal').notNull(),
  proteinG: integer('protein_g').notNull(),
  fatG: integer('fat_g').notNull(),
  carbsG: integer('carbs_g').notNull(),
});

export type Recipe = typeof recipes.$inferSelect;
