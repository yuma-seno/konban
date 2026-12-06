import { Asset } from 'expo-asset';
import { File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';

import { drizzleRecipesDb, type RecipesDatabase } from './recipes/driver';
import {
  activeRecipesVersion,
  recipesDbName,
  updateRecipesDb,
  type RecipesDbStorage,
  type RecipesFetch,
  type RecipesUpdateResult,
} from './recipes/update';

export type { RecipesDatabase };

/** `recipes/*.yaml` から `npm run db:recipes` が作る、アプリに焼きこむ DB。 */
const BUNDLED_RECIPES_DB = require('../../assets/db/recipes.db');

/**
 * 端末のドキュメント領域のどこにレシピDBを置くか。
 *
 * 同梱版は初回に複製し、以降は起動時の差分更新(`updateRecipesDb`)が新しい版を
 * `recipes-<版>.db` として置く。読み書きは差分更新と共有する。
 */
const documentRecipesStorage: RecipesDbStorage = {
  installedVersions() {
    return Paths.document.list().flatMap((entry) => {
      const match = /^recipes-(\d+)\.db$/.exec(Paths.basename(entry));
      return match ? [Number(match[1])] : [];
    });
  },

  async readVersion(name) {
    const file = new File(Paths.document, name);
    // 開くと空のファイルができてしまうので、無いものは開かない。
    if (!file.exists) {
      return null;
    }
    let sqlite: SQLite.SQLiteDatabase | null = null;
    try {
      sqlite = await SQLite.openDatabaseAsync(name, {}, Paths.document.uri);
      const row = await sqlite.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
      return row ? Number(row.user_version) : null;
    } catch {
      // SQLite として開けないファイル(壊れたダウンロード)。版は分からない。
      return null;
    } finally {
      await sqlite?.closeAsync();
    }
  },

  async write(name, bytes) {
    await new File(Paths.document, name).write(bytes);
  },

  async rename(from, to) {
    new File(Paths.document, from).rename(to);
  },

  remove(name) {
    const file = new File(Paths.document, name);
    if (file.exists) {
      file.delete();
    }
  },
};

/**
 * レシピDBを読み取り専用で開く。
 *
 * 差分更新で降りてきた版があればそれを、無ければ同梱の DB を初回にドキュメント
 * 領域へ `recipes-<版>.db` として複製して開く。版が上がると別のファイルになるため、
 * 古い版は残らず消す。
 */
export async function openRecipesDb(): Promise<RecipesDatabase> {
  const name = await installRecipesDb();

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
 * 起動時に呼ぶ差分更新。配信先(`manifest.json` の URL)と取得の口を渡す。
 *
 * 失敗しても投げず、いま置いてある DB のまま動き続ける。呼ぶのは `openDatabases()`
 * で、`openRecipesDb()` より先(開いた版のファイルを、古い版の掃除が消しにいかないため)。
 */
export function updateInstalledRecipesDb(options: {
  manifestUrl: string;
  fetch: RecipesFetch;
}): Promise<RecipesUpdateResult> {
  return updateRecipesDb({ ...options, storage: documentRecipesStorage });
}

/** 開くレシピDBを用意して、そのファイル名を返す。 */
async function installRecipesDb(): Promise<string> {
  const installed = documentRecipesStorage.installedVersions();
  // 同梱版より新しいものは差分更新で降りてきた版で、中身もアプリより新しい。
  const version = activeRecipesVersion(installed);
  if (!installed.includes(version)) {
    await copyBundledRecipesDb(recipesDbName(version));
  }

  for (const other of installed) {
    if (other !== version) {
      documentRecipesStorage.remove(recipesDbName(other));
    }
  }
  return recipesDbName(version);
}

async function copyBundledRecipesDb(name: string): Promise<void> {
  const asset = Asset.fromModule(BUNDLED_RECIPES_DB);
  await asset.downloadAsync();
  const bundledUri = asset.localUri;
  if (!bundledUri) {
    throw new Error('同梱のレシピDBを端末に展開できませんでした');
  }
  await new File(bundledUri).copy(new File(Paths.document, name));
}
