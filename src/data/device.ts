/**
 * 端末の実装を差し込んだデータ層。
 *
 * 端末にしか無いもの(ファイル・鍵置き場・fetch・UUID・`app.db`)をここだけで扱い、
 * 判断は純粋なモジュール(`document` / `merge` / `drive` / `localCache` / `meta` /
 * `legacy` / `auth` / `store` / `app`)に置く。画面は `openAppData` を呼ぶだけでよい。
 */
import { File, Paths } from 'expo-file-system';
import { uuid } from 'expo-modules-core';
import * as SecureStore from 'expo-secure-store';

import { readLegacyRows } from '../db/app/legacy';
import { openAppDb } from '../db/appDb';
import { createAppData, type AppData } from './app';
import {
  createGoogleAuth,
  SignInUnavailableError,
  type GoogleAuthProvider,
  type TokenStorage,
} from './auth';
import { createDriveFileStore } from './drive';
import { createLocalCache, type TextFile } from './localCache';
import { createMetaStore } from './meta';
import { createUserDataStore, type UserDataStore } from './store';

/**
 * 端末に置くキャッシュの名前。
 *
 * 消えると困るのはまだ送れていない変更なので、OS が空ける `Paths.cache` ではなく
 * 文書領域に置く。Drive 側のファイル名(`DATA_FILE_NAME`)とは別のもの。
 */
const CACHE_FILE_NAME = 'konban-data.json';

/**
 * 移行の印を置くファイル(決定文書 §4)。
 *
 * 文書とは別のファイルにする。文書は Drive と同期するので、印をその中に入れると
 * 別の端末の印がこの端末の移行を止めてしまう(`meta.ts`)。
 */
const META_FILE_NAME = 'konban-meta.json';

/** アクセストークンの置き場所。アプリの文書領域ではなく、OS の鍵置き場に置く。 */
const TOKEN_KEY = 'konban.google-token';

/** 端末の文書領域に置くテキストファイル。キャッシュと印で同じ作りを使う。 */
function documentTextFile(name: string): TextFile {
  return {
    async read() {
      const file = new File(Paths.document, name);
      return file.exists ? file.text() : null;
    },
    async write(text) {
      await new File(Paths.document, name).write(text);
    },
    async remove() {
      const file = new File(Paths.document, name);
      // 無いものを消すと投げる。無ければ何もしないのが呼ぶ側の期待。
      if (file.exists) file.delete();
    },
  };
}

const meta = createMetaStore(documentTextFile(META_FILE_NAME));

const tokenStorage: TokenStorage = {
  read: () => SecureStore.getItemAsync(TOKEN_KEY),
  write: (text) => SecureStore.setItemAsync(TOKEN_KEY, text),
  remove: () => SecureStore.deleteItemAsync(TOKEN_KEY),
};

/**
 * サインインの実装。**差し替え口はここ1か所** — `openUserDataStore` に渡す
 * `GoogleAuthProvider` だけ。画面は `store.signIn()` しか呼ばない。
 *
 * **まだ本物が無い。** 端末の Google サインインは development build が前提で、この
 * リポジトリには無い。ここでは `restore()` が常に「セッション無し」を返し、
 * `signIn()` は「この端末では使えない」を返す。データ層はトークンが無いあいだ Drive を
 * 呼ばず、端末のキャッシュだけで動く(`store.ts` の `sync`)。
 */
const unavailableSignIn: GoogleAuthProvider = {
  signIn: async () => {
    throw new SignInUnavailableError();
  },
  restore: async () => null,
  signOut: async () => undefined,
};

/** 開いたデータ層。2回目以降は同じものを返すために覚える。 */
let opened: UserDataStore | null = null;

/**
 * データ層を開く。
 *
 * `provider` は Google のサインインを出す実装。本物を入れるときに替えるのは、
 * `openAppData` がここへ渡している値だけ。トークンの期限管理・端末キャッシュ・
 * Drive とのマージはこの層が持つ。
 *
 * 2回目以降は同じものを返す。2つ開くと Drive のファイル id を二重に引き、書き込みも
 * 並走する。最初の呼び出しが渡した `provider` が使われる。
 */
export function openUserDataStore(options: { provider: GoogleAuthProvider }): UserDataStore {
  opened ??= create(options);
  return opened;
}

function create(options: { provider: GoogleAuthProvider }): UserDataStore {
  const auth = createGoogleAuth({
    provider: options.provider,
    storage: tokenStorage,
    now: () => Date.now(),
  });

  return createUserDataStore({
    local: createLocalCache(documentTextFile(CACHE_FILE_NAME)),
    remote: createDriveFileStore({ fetch: globalThis.fetch, accessToken: () => auth.accessToken() }),
    auth,
    // 移行は `app.db` に残る行を読む。移行が済んだ端末では `meta` を見て即座に
    // 止まるので、`app.db` を開くのは移行前の起動だけ。
    legacy: {
      rows: async () => readLegacyRows(await openAppDb()),
      meta,
    },
    now: () => Date.now(),
    // 文書の id は端末が採番する。`expo-modules-core` の UUID は development build で
    // ネイティブの生成器を使う。
    newId: () => uuid.v4(),
  });
}

/**
 * 移行の印を消す(設定の「データを削除」の最後の段。`reset.ts`)。
 *
 * `app.db` の行も消えているので、印を残しておくと次に移行したときに「移行済み」で
 * 止まってしまう。消して初回の状態に戻す。
 */
export async function clearMigrationMark(): Promise<void> {
  await meta.remove();
}

/** 画面が読み書きするデータ層。2回目以降は同じものを返す。 */
let openedAppData: AppData | null = null;

/**
 * 画面が読み書きするデータ層を開く。画面はこれ1つだけを見る。
 *
 * UUID の生成器をここで渡すのは、データ層のモジュール(`store.ts` など)が
 * `expo-modules-core` に触れないようにするため。ネイティブの無い vitest では例外に
 * なる(`document.ts` の `Id` の説明)。
 */
export function openAppData(): AppData {
  openedAppData ??= createAppData({
    store: openUserDataStore({ provider: unavailableSignIn }),
    newId: () => uuid.v4(),
    now: () => Date.now(),
  });
  return openedAppData;
}
