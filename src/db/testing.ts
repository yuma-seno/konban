import { DatabaseSync } from 'node:sqlite';

import { drizzleAppDb, type AppDatabase, type AppSql } from './app/driver';
import { migrateAppDb, type SqlRunner } from './app/migrations';
import { drizzleRecipesDb, type RecipesDatabase } from './recipes/driver';

/**
 * テスト用の `SqlRunner`。
 *
 * 端末では expo-sqlite の `SQLiteDatabase` が同じ口を満たす。テストでは Node の
 * `node:sqlite` を同じ口に見せかけて、マイグレーションの SQL を本物の SQLite に
 * 実行させている(トランザクションの巻き戻しまで含めて確かめたいため)。
 */
export function nodeSqlRunner(db: DatabaseSync): SqlRunner {
  return {
    execAsync: async (sql: string) => {
      db.exec(sql);
    },
    getFirstAsync: async <T>(sql: string) => (db.prepare(sql).get() as T | undefined) ?? null,
  };
}

/** `PRAGMA table_info` の列名。 */
export function tableColumnNames(db: DatabaseSync, table: string): string[] {
  const rows = db.prepare(`PRAGMA table_info(${table})`).all();
  return rows.map((row) => String(row.name)).sort();
}

/** いまあるテーブル名。 */
export function tableNames(db: DatabaseSync): string[] {
  const rows = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name").all();
  return rows.map((row) => String(row.name));
}

/**
 * テスト用の `AppSql`。端末の expo-sqlite と同じ口を node:sqlite で満たす。
 * `setReturnArrays` は drizzle が期待する「列の順に並んだ配列」で行を返すため。
 */
export function nodeAppSql(db: DatabaseSync): AppSql {
  return {
    rows: (source, params) => {
      const statement = db.prepare(source);
      statement.setReturnArrays(true);
      // node:sqlite の型は setReturnArrays の効果を知らないので、ここで合わせる。
      return statement.all(...params) as unknown as unknown[][];
    },
    run: (source, params) => {
      db.prepare(source).run(...params);
    },
  };
}

/**
 * マイグレーションを流した、テスト用の本物の app.db(メモリ上)。
 * `db` は読み書きの関数に渡すハンドル、`sqlite` は列や版を直接見たいとき用。
 */
export async function openTestAppDb(): Promise<{ db: AppDatabase; sqlite: DatabaseSync }> {
  const sqlite = new DatabaseSync(':memory:');
  // 端末の起動時と同じく外部キーを効かせる(プロフィールを消したら献立も消える)。
  sqlite.exec('PRAGMA foreign_keys = ON');
  await migrateAppDb(nodeSqlRunner(sqlite));
  return { db: drizzleAppDb(nodeAppSql(sqlite)), sqlite };
}

/**
 * テスト用の `RecipesDatabase`。本物の SQLite(node:sqlite)を `recipes/driver.ts`
 * の口に満たす。行を返す口は app.db と共通なので `nodeAppSql` を使い回す。
 */
export function nodeRecipesDb(sqlite: DatabaseSync): RecipesDatabase {
  return drizzleRecipesDb(nodeAppSql(sqlite));
}
