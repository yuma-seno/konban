import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/**
 * プロフィール。1台に家族ぶんなど複数持てる。
 * 栄養目標の持ち方は後続 Issue で詰めるため、いまは PFC とカロリーだけを持つ。
 */
export const profiles = sqliteTable('profiles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  kcalTarget: integer('kcal_target').notNull(),
  proteinG: integer('protein_g').notNull(),
  fatG: integer('fat_g').notNull(),
  carbsG: integer('carbs_g').notNull(),
  createdAt: text('created_at').notNull(),
});

export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;
