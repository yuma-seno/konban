import { drizzle, type ExpoSQLiteDatabase } from 'drizzle-orm/expo-sqlite';
import { Asset } from 'expo-asset';
import { File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';

import * as schema from './recipes/schema';
import { RECIPES_DB_VERSION } from './recipes/version';

/** `assets/db/recipes.sql` から `npm run db:recipes` が作る、アプリに焼きこむ DB。 */
const BUNDLED_RECIPES_DB = require('../../assets/db/recipes.db');

const INSTALLED_RECIPES_DB = `recipes-${RECIPES_DB_VERSION}.db`;

export type RecipesDatabase = ExpoSQLiteDatabase<typeof schema>;

/**
 * 同梱のレシピDBを読み取り専用で開く。
 *
 * 焼きこんだ DB はアプリの版に固定されているので、初回だけドキュメント領域へ
 * `recipes-<版>.db` として複製し、以後はそれを開く。版を上げると別のファイルに
 * なるため、古い版は残らず消す。
 */
export async function openRecipesDb(): Promise<RecipesDatabase> {
  await installBundledRecipesDb();

  const sqlite = await SQLite.openDatabaseAsync(INSTALLED_RECIPES_DB, {}, Paths.document.uri);
  // レシピはアプリから書き換えない。守りはコードの作法ではなく SQLite に置く。
  await sqlite.execAsync('PRAGMA query_only = ON');
  return drizzle(sqlite, { schema });
}

async function installBundledRecipesDb(): Promise<void> {
  const asset = Asset.fromModule(BUNDLED_RECIPES_DB);
  await asset.downloadAsync();
  const bundledUri = asset.localUri;
  if (!bundledUri) {
    throw new Error('同梱のレシピDBを端末に展開できませんでした');
  }

  const installed = new File(Paths.document, INSTALLED_RECIPES_DB);
  if (!installed.exists) {
    await new File(bundledUri).copy(installed);
  }

  for (const entry of Paths.document.list()) {
    const name = Paths.basename(entry);
    if (name !== INSTALLED_RECIPES_DB && /^recipes-\d+\.db$/.test(name)) {
      entry.delete();
    }
  }
}
