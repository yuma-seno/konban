import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

import type { Micronutrient } from '../../nutrition/nutrients';

/**
 * 同梱レシピDBのレシピ。1食ぶんの栄養素を持つ。
 *
 * 正はリポジトリの `recipes/*.yaml`。`npm run db:recipes` が YAML から
 * `assets/db/recipes.sql` と `recipes.db` を作る。列を足す・消すときは生成側の
 * `scripts/build-recipes-db.mjs` も一緒に直す(src/db/schema.test.ts が
 * PRAGMA table_info と突き合わせている)。
 */
export const recipes = sqliteTable('recipes', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  kcal: integer('kcal').notNull(),
  proteinG: real('protein_g').notNull(),
  fatG: real('fat_g').notNull(),
  carbsG: real('carbs_g').notNull(),
  /** 朝食 / 昼食 / 夕食 / 間食。 */
  mealType: text('meal_type').notNull(),
  /** 調理時間(分)。 */
  prepMin: integer('prep_min').notNull(),
  /** 任意。食物繊維(g)。 */
  fiberG: real('fiber_g'),
  /** 任意。塩分相当量(g)。 */
  saltG: real('salt_g'),
  /** JSON 配列。食べたい/避けたい食材フィルターや絞り込みはタグでやる。 */
  tags: text('tags').notNull(),
  /**
   * ビタミン・ミネラル(#135)。JSON オブジェクトで、食塩は含まない(`saltG` が正)。
   *
   * 21項目を列にすると、栄養素を足すたびにマイグレーションと SELECT が増える。
   * 値は充足率でしか使わず、栄養素で検索もしないので、1列の JSON で足りる。
   * 中身はレシピの食材から `src/nutrition/composition.ts` の食品群代表値を
   * 積み上げたもの(生成側 `scripts/build-recipes-db.mjs` が計算する)。
   */
  nutrients: text('nutrients', { mode: 'json' })
    .$type<Partial<Record<Micronutrient, number>>>()
    .notNull(),
});

/**
 * 買い物リスト抽出用の食材。グラムは 1食ぶん。
 * 食材名はレシピをまたいで、同じ食材は同じ表記に揃える(集計は名前一致)。
 */
export const ingredients = sqliteTable('ingredients', {
  recipeId: text('recipe_id').notNull(),
  seq: integer('seq').notNull(),
  name: text('name').notNull(),
  g: real('g').notNull(),
});

/** 手順。seq は 1 から連番。 */
export const steps = sqliteTable('steps', {
  recipeId: text('recipe_id').notNull(),
  seq: integer('seq').notNull(),
  text: text('text').notNull(),
});

export type Recipe = typeof recipes.$inferSelect;
export type Ingredient = typeof ingredients.$inferSelect;
export type Step = typeof steps.$inferSelect;
