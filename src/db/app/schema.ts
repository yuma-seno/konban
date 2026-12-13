import { integer, real, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

import { MEAL_TYPES } from '../../solver/types';

/**
 * app.db(ユーザーデータ)のスキーマ。
 *
 * 正は `migrations.ts` の SQL で、ここの定義は型と列名を揃えるためのもの
 * (`src/db/schema.test.ts` が `PRAGMA table_info` と突き合わせている)。列を足す
 * ときはマイグレーションを1つ追加し、この定義も同じ列名にそろえる。
 */

/**
 * プロフィール。1台に家族ぶんなど複数持てる(親 Issue §3.1)。
 * 栄養目標の持ち方は後続 Issue で詰めるため、いまは PFC とカロリーだけを持つ。
 */
export const profiles = sqliteTable('profiles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  kcalTarget: integer('kcal_target').notNull(),
  proteinG: integer('protein_g').notNull(),
  fatG: integer('fat_g').notNull(),
  carbsG: integer('carbs_g').notNull(),
  /**
   * 避けたい食材・アレルギーのタグ。JSON の配列(`["卵","乳"]`)で持つ。
   * プロフィールは1人ぶんで数十バイトなので、タグの正規化テーブルは作らない。
   */
  avoidTags: text('avoid_tags', { mode: 'json' }).$type<string[]>().notNull(),
  /** 1食の調理時間の上限(分)。制限しないときは null。 */
  maxPrepMin: integer('max_prep_min'),
  /**
   * いま献立を組んでいる相手。家族ぶん複数あっても、画面が見ているのは1人だけ。
   * どの行も 0 のときは先頭の行を使う(列が無かったころの振る舞いと同じ)。
   */
  active: integer('active', { mode: 'boolean' }).notNull(),
  /**
   * からだのこと(#135)。性別と年齢は、ビタミン・ミネラルの基準値
   * (食事摂取基準)を引くのに要る。
   *
   * 身長・体重・活動量も残す。目標 kcal は `kcalTarget` などに保存しているが、
   * それだけだと「からだのこと」を開き直したときに既定値が出て、何も変えずに
   * 保存しただけで目標が置き換わる。
   * 列を足す前に保存された行は null のまま。
   */
  sex: text('sex', { enum: ['male', 'female'] }),
  age: integer('age'),
  heightCm: integer('height_cm'),
  weightKg: real('weight_kg'),
  activity: text('activity', { enum: ['low', 'normal', 'high'] }),
  /**
   * 目的(#135)。目標 kcal を出すための入力だが、3択の選択そのものも残す。
   * 保存しないと、からだのこと画面を開き直したときに選択が失われ、保存し直した
   * ときに目標が黙って変わる。列を足す前に保存された行は null。
   */
  goal: text('goal', { enum: ['lose', 'maintain', 'build'] }),
  createdAt: text('created_at').notNull(),
});

/**
 * 生成した献立のメタデータ。1食ずつは `mealSlots` が持つ。
 *
 * 同じプロフィール・開始日・日数の献立は1つだけ。申告による再計算(親 Issue §3.3)は
 * 同じ期間の献立を書き換えるので、申告のたびに献立が増えないよう DB 側で一意にしてある。
 */
export const plans = sqliteTable(
  'plans',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    profileId: integer('profile_id')
      .notNull()
      .references(() => profiles.id, { onDelete: 'cascade' }),
    /** 期間の初日。`YYYY-MM-DD`(ソルバーと買い物リストと同じ表記)。 */
    startDate: text('start_date').notNull(),
    days: integer('days').notNull(),
    createdAt: text('created_at').notNull(),
  },
  (table) => [uniqueIndex('plans_period').on(table.profileId, table.startDate, table.days)],
);

/**
 * 献立の1食。
 *
 * 外食などの申告は `fixed` を立て、`label` に申告された表示名を入れる
 * (`recipeId` は null)。レシピを選び直して固定した食事は `fixed` だけが立ち、
 * `label` は null。`name` はいま表示している名前で、レシピDBの版が上がって
 * レシピが消えても献立の表示と栄養が残るようにするために持つ。
 */
export const mealSlots = sqliteTable(
  'meal_slots',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    planId: integer('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    date: text('date').notNull(),
    mealType: text('meal_type', { enum: MEAL_TYPES }).notNull(),
    /** レシピにない食事(外食の申告)は null。 */
    recipeId: text('recipe_id'),
    name: text('name').notNull(),
    kcal: real('kcal').notNull(),
    proteinG: real('protein_g').notNull(),
    fatG: real('fat_g').notNull(),
    carbsG: real('carbs_g').notNull(),
    /** 利用者が決めた食事(申告・レシピの選び直し)。ソルバーが選んだ枠は false。 */
    fixed: integer('fixed', { mode: 'boolean' }).notNull(),
    /** レシピにない食事の申告名(「外食」など)。レシピの食事は null。 */
    label: text('label'),
  },
  (table) => [uniqueIndex('meal_slots_position').on(table.planId, table.date, table.mealType)],
);

/**
 * 家にあるもの(パントリー)。1品1行で、買うたびに行が増える。
 *
 * 残量は「買った量 − レシピで使った量」の推定なので、`purchased`(買ったときの量)と
 * `quantity`(いまある量)を分けて持つ。ずれは画面から直す(行を書き換える)。
 */
export const pantryItems = sqliteTable('pantry_items', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  /** いまある量。 */
  quantity: real('quantity').notNull(),
  /** 買ったときの量。残量の割合はこの値に対する比。 */
  purchased: real('purchased').notNull(),
  /** 残量の単位。レシピから戻したものは g。 */
  unit: text('unit').notNull(),
  /** 消費期限。`YYYY-MM-DD`。 */
  expiresAt: text('expires_at').notNull(),
  createdAt: text('created_at').notNull(),
});

export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;
export type Plan = typeof plans.$inferSelect;
export type NewPlan = typeof plans.$inferInsert;
export type MealSlotRow = typeof mealSlots.$inferSelect;
export type NewMealSlotRow = typeof mealSlots.$inferInsert;
export type PantryItemRow = typeof pantryItems.$inferSelect;
