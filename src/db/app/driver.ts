import { drizzle, type SqliteRemoteDatabase } from 'drizzle-orm/sqlite-proxy';

import * as schema from './schema';

/**
 * app.db のクエリを流す口と、そこから作る Drizzle のハンドル。
 *
 * ## なぜ自前のドライバを挟むか
 *
 * 読み書きの関数を本物の SQLite に対してテストするため。drizzle の expo-sqlite
 * ドライバは端末の中でしか動かず、node:sqlite 用のドライバは drizzle に無い。
 * 素の SQL を書けばその問題は消えるが、`schema.ts` の型と列名をクエリにも効かせたい。
 * そこで「SQL を実行して行を返す口」だけを定義し、drizzle の sqlite-proxy を
 * その口の上に置く。端末では expo-sqlite が、テストでは node:sqlite がこの口を
 * 満たすので、同じクエリを両方で流せる。
 *
 * 端末側の実装は expo-sqlite の同期 API(`prepareSync` /
 * `executeForRawResultSync`)で、これは drizzle の expo-sqlite ドライバ自身が
 * 使っているのと同じ経路。
 */

/** SQL に渡す値。expo-sqlite の `SQLiteBindValue` のうち、node:sqlite も受けるもの。 */
export type SqlValue = string | number | null | Uint8Array;

export type AppSql = {
  /**
   * 行を返す文を実行する。行は**列の順に並んだ配列**で返す。drizzle は SELECT の
   * 列を位置で対応づけるので、列名のオブジェクトを返してはならない。
   */
  rows(source: string, params: SqlValue[]): unknown[][];
  /** 行を返さない文(INSERT / UPDATE / DELETE / BEGIN など)。 */
  run(source: string, params: SqlValue[]): void;
};

export type AppDatabase = SqliteRemoteDatabase<typeof schema>;

/** `AppSql` の上に Drizzle のハンドルを作る。 */
export function drizzleAppDb(sql: AppSql): AppDatabase {
  return drizzle(
    async (query, params, method) => {
      if (method === 'run') {
        sql.run(query, params);
        return { rows: [] };
      }
      const rows = sql.rows(query, params);
      // 'get' は行そのもの(値の配列)を返す約束。無い行は undefined で、drizzle が
      // それを「見つからない」に写す。
      return { rows: method === 'get' ? (rows[0] as unknown[]) : rows };
    },
    { schema },
  );
}
