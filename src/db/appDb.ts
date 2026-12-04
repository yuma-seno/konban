import { drizzle, type ExpoSQLiteDatabase } from 'drizzle-orm/expo-sqlite';
import * as SQLite from 'expo-sqlite';

import { migrateAppDb } from './app/migrations';
import * as schema from './app/schema';

/** ユーザーデータ(プロフィール・献立など)を入れる DB。端末の中だけに置く。 */
const APP_DB_NAME = 'app.db';

export type AppDatabase = ExpoSQLiteDatabase<typeof schema>;

/** app.db を開き、未適用のマイグレーションを流してから返す。 */
export async function openAppDb(): Promise<AppDatabase> {
  const sqlite = await SQLite.openDatabaseAsync(APP_DB_NAME);
  await sqlite.execAsync('PRAGMA journal_mode = WAL');
  await sqlite.execAsync('PRAGMA foreign_keys = ON');
  await migrateAppDb(sqlite);
  return drizzle(sqlite, { schema });
}
