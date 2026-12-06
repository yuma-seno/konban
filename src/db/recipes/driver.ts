import { drizzle, type SqliteRemoteDatabase } from 'drizzle-orm/sqlite-proxy';

import type { SqlValue } from '../app/driver';
import * as schema from './schema';

/**
 * レシピDBの読み口と、そこから作る Drizzle のハンドル。
 *
 * なぜ自前の口を挟むのかは `app/driver.ts` に書いてある(端末では expo-sqlite、
 * テストでは node:sqlite が同じ口を満たす)。レシピDBが違うのは読み取り専用で
 * あることだけなので、行を返す口しか持たない。
 */
export type RecipesSql = {
  /**
   * 行を返す文を実行する。行は**列の順に並んだ配列**で返す。drizzle は SELECT の
   * 列を位置で対応づけるので、列名のオブジェクトを返してはならない。
   */
  rows(source: string, params: SqlValue[]): unknown[][];
};

export type RecipesDatabase = SqliteRemoteDatabase<typeof schema>;

/** `RecipesSql` の上に Drizzle のハンドルを作る。 */
export function drizzleRecipesDb(sql: RecipesSql): RecipesDatabase {
  return drizzle(
    async (query, params, method) => {
      if (method === 'run') {
        // 書き込みは `PRAGMA query_only` が拒む。口が無いので、ここで止める。
        throw new Error('レシピDBは読み取り専用です');
      }
      const rows = sql.rows(query, params);
      // 'get' は行そのもの(値の配列)を返す約束。無い行は undefined で、drizzle が
      // それを「見つからない」に写す。
      return { rows: method === 'get' ? (rows[0] as unknown[]) : rows };
    },
    { schema },
  );
}
