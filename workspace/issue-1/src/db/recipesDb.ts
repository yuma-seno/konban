import { Asset } from 'expo-asset';
import { File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';

import { drizzleRecipesDb, type RecipesDatabase } from './recipes/driver';
import {
  activeRecipesVersion,
  recipesDbName,
  type RecipesUpdateResult,
} from './recipes/update';

export type { RecipesDatabase };

/** `recipes/*.yaml` から `npm run db:recipes` が作る、アプリに焼きこむ DB。 */
const BUNDLED_RECIPES_DB = require('../../assets/db/recipes.db');

/**
 * 端末のドキュメント領域のどこにレシピDBを置くか。
 *
  const sqlite = await SQLite.openDatabaseAsync(name, {}, Paths.document.uri);
  // レシピはアプリから書き換えない。守りはコードの作法ではなく SQLite に置く。
  await sqlite.execAsync('PRAGMA query_only = ON');
  // クエリは `recipes/driver.ts` の口を通す。テスト(node:sqlite)と同じクエリを
  // 本物の SQLite で流すため(app.db と同じ理由。`app/driver.ts` を参照)。
  return drizzleRecipesDb({
    rows: (source, params) =>
      sqlite.prepareSync(source).executeForRawResultSync(params).getAllSync(),
  });
}

/**
