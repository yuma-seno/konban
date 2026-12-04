import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

import { getTableColumns } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';

import { migrateAppDb } from './app/migrations';
import { profiles } from './app/schema';
import { recipes } from './recipes/schema';
import { RECIPES_DB_VERSION } from './recipes/version';
import { nodeSqlRunner, tableColumnNames } from './testing';

const recipesSql = readFileSync(new URL('../../assets/db/recipes.sql', import.meta.url), 'utf8');

function drizzleColumnNames(columns: Record<string, { name: string }>): string[] {
  return Object.values(columns)
    .map((column) => column.name)
    .sort();
}

describe('app.db', () => {
  it('マイグレーションが作る列と Drizzle スキーマの列が一致する', async () => {
    const db = new DatabaseSync(':memory:');
    await migrateAppDb(nodeSqlRunner(db));

    expect(tableColumnNames(db, 'profiles')).toEqual(drizzleColumnNames(getTableColumns(profiles)));
  });
});

describe('recipes.db', () => {
  it('同梱 SQL が作る列と Drizzle スキーマの列が一致する', () => {
    const db = new DatabaseSync(':memory:');
    db.exec(recipesSql);

    expect(tableColumnNames(db, 'recipes')).toEqual(drizzleColumnNames(getTableColumns(recipes)));
  });

  it('同梱 SQL の版が RECIPES_DB_VERSION と一致する', () => {
    const db = new DatabaseSync(':memory:');
    db.exec(recipesSql);

    const row = db.prepare('PRAGMA user_version').get();
    expect(Number(row?.user_version)).toBe(RECIPES_DB_VERSION);
  });
});
