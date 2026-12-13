import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

import { getTableColumns } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';

import { migrateAppDb } from './app/migrations';
import { mealSlots, pantryItems, plans, profiles } from './app/schema';
import { ingredients, recipes, steps } from './recipes/schema';
import { RECIPES_DB_VERSION } from './recipes/version';
import { nodeSqlRunner, tableColumnNames } from './testing';

const recipesSql = readFileSync(new URL('../../assets/db/recipes.sql', import.meta.url), 'utf8');

function drizzleColumnNames(columns: Record<string, { name: string }>): string[] {
  return Object.values(columns)
    .map((column) => column.name)
    .sort();
}

function openRecipesSql(): DatabaseSync {
  const db = new DatabaseSync(':memory:');
  db.exec(recipesSql);
  return db;
}

describe('app.db', () => {
  it('マイグレーションが作る列と Drizzle スキーマの列が一致する', async () => {
    const db = new DatabaseSync(':memory:');
    await migrateAppDb(nodeSqlRunner(db));

    const tables = { profiles, plans, meal_slots: mealSlots, pantry_items: pantryItems };
    for (const [name, table] of Object.entries(tables)) {
      expect(tableColumnNames(db, name), name).toEqual(drizzleColumnNames(getTableColumns(table)));
    }
  });
});

describe('recipes.db', () => {
  it('同梱 SQL が作る列と Drizzle スキーマの列が一致する', () => {
    const db = openRecipesSql();

    expect(tableColumnNames(db, 'recipes')).toEqual(drizzleColumnNames(getTableColumns(recipes)));
    expect(tableColumnNames(db, 'ingredients')).toEqual(
      drizzleColumnNames(getTableColumns(ingredients)),
    );
    expect(tableColumnNames(db, 'steps')).toEqual(drizzleColumnNames(getTableColumns(steps)));
  });

  it('食材と手順の副表が主表を参照している', () => {
    const db = openRecipesSql();

    for (const table of ['ingredients', 'steps']) {
      const row = db.prepare(`SELECT sql FROM sqlite_master WHERE name = '${table}'`).get();
      expect(String(row?.sql)).toContain('REFERENCES recipes(id)');
    }
  });

  it('同梱 SQL の版が RECIPES_DB_VERSION と一致する', () => {
    const db = openRecipesSql();

    const row = db.prepare('PRAGMA user_version').get();
    expect(Number(row?.user_version)).toBe(RECIPES_DB_VERSION);
  });
});
