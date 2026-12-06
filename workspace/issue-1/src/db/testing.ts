
import { drizzleAppDb, type AppDatabase, type AppSql } from './app/driver';
import { migrateAppDb, type SqlRunner } from './app/migrations';
import { drizzleRecipesDb, type RecipesDatabase } from './recipes/driver';

/**
 * テスト用の `SqlRunner`。
  return { db: drizzleAppDb(nodeAppSql(sqlite)), sqlite };
}

/**
 * テスト用の `RecipesDatabase`。本物の SQLite(node:sqlite)を `recipes/driver.ts`
 * の口に満たす。行を返す口は app.db と共通なので `nodeAppSql` を使い回す。
 */
export function nodeRecipesDb(sqlite: DatabaseSync): RecipesDatabase {
  return drizzleRecipesDb(nodeAppSql(sqlite));
}
