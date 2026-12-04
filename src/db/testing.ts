import type { DatabaseSync } from 'node:sqlite';

import type { SqlRunner } from './app/migrations';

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
