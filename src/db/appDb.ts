import * as SQLite from 'expo-sqlite';

import { drizzleAppDb, type AppDatabase } from './app/driver';
import { migrateAppDb } from './app/migrations';

/** ユーザーデータ(プロフィール・献立など)を入れる DB。端末の中だけに置く。 */
const APP_DB_NAME = 'app.db';

export type { AppDatabase };

/** app.db を開き、未適用のマイグレーションを流してから返す。 */
export async function openAppDb(): Promise<AppDatabase> {
  const sqlite = await SQLite.openDatabaseAsync(APP_DB_NAME);
  await sqlite.execAsync('PRAGMA journal_mode = WAL');
  await sqlite.execAsync('PRAGMA foreign_keys = ON');
  await migrateAppDb(sqlite);

  // クエリは `app/driver.ts` の口を通す。テスト(node:sqlite)と同じクエリを
  // 本物の SQLite で流すためで、使う expo-sqlite の API は drizzle の expo
  // ドライバと同じ同期のもの。
  return drizzleAppDb({
    rows: (source, params) =>
      sqlite.prepareSync(source).executeForRawResultSync(params).getAllSync(),
    run: (source, params) => {
      sqlite.prepareSync(source).executeSync(params);
    },
  });
}
