import { appConfig, recipesUpdateUrl } from '../config';
import { openAppDb, type AppDatabase } from './appDb';
import { openRecipesDb, updateInstalledRecipesDb, type RecipesDatabase } from './recipesDb';
import { updateRecipesBeforeOpen } from './startup';

export type { AppDatabase } from './appDb';
export type { RecipesDatabase } from './recipesDb';

/** アプリが使う2つの DB。役割が違うので、置き場所も寿命も別にしてある。 */
export type Databases = {
  /**
   * 旧ユーザーデータ。画面はもう書かない(設定の削除と #148 の移行だけが触る)。
   * スキーマとマイグレーションは `src/db/app/`。
   */
  app: AppDatabase;
  /** 同梱のレシピ。読み取り専用で、アプリの版か配信された新しい版に入れ替わる。 */
  recipes: RecipesDatabase;
};

let databases: Promise<Databases> | null = null;

/**
 * 2つの DB を開く。2回目以降は同じものを返す。
 *
 * 最初の1回は、開く前にレシピDBの差分更新を通す。どの画面・どの入口から呼んでも
 * 同じ Promise に合流するので、更新も「更新→開く」の順も1回だけになる。
 *
 * 失敗した Promise は覚えない。初回起動の一時的な失敗で、以後ずっと開けないままにしない。
 */
export function openDatabases(): Promise<Databases> {
  databases ??= open().catch((error: unknown) => {
    databases = null;
    throw error;
  });
  return databases;
}

async function open(): Promise<Databases> {
  const update = await updateRecipesBeforeOpen({
    manifestUrl: recipesUpdateUrl(appConfig),
    update: (manifestUrl) => updateInstalledRecipesDb({ manifestUrl, fetch }),
  });
  if (update.status === 'failed') {
    console.error('レシピDBを更新できませんでした', update.error);
  }

  const [app, recipes] = await Promise.all([openAppDb(), openRecipesDb()]);
  return { app, recipes };
}
