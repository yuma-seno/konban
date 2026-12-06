import { openAppDb, type AppDatabase } from './appDb';
import { openRecipesDb, type RecipesDatabase } from './recipesDb';

export type { AppDatabase } from './appDb';
export type { RecipesDatabase } from './recipesDb';
export { updateInstalledRecipesDb } from './recipesDb';
export type { RecipesUpdateResult } from './recipes/update';

/** アプリが使う2つの DB。役割が違うので、置き場所も寿命も別にしてある。 */
export type Databases = {
  /** ユーザーデータ。マイグレーションで版を上げる。 */
  app: AppDatabase;
  /** 同梱のレシピ。読み取り専用で、アプリの版か配信された新しい版に入れ替わる。 */
  recipes: RecipesDatabase;
};

let databases: Promise<Databases> | null = null;

/**
 * 2つの DB を開く。2回目以降は同じものを返す。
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
  const [app, recipes] = await Promise.all([openAppDb(), openRecipesDb()]);
  return { app, recipes };
}
