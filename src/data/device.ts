/**
 * 端末の実装を差し込んだデータ層。
 *
 * 端末にしか無いもの(ファイル・鍵置き場・fetch・UUID)をここだけで扱い、判断は純粋な
 * モジュール(`document` / `merge` / `drive` / `localCache` / `auth` / `store` / `app`)
 * に置く。画面は `openAppData` を呼ぶだけでよい。
 */
import { File, Paths } from 'expo-file-system';
import { uuid } from 'expo-modules-core';
import * as SecureStore from 'expo-secure-store';

import { createAppData, type AppData } from './app';
import { createGoogleAuth, type GoogleAuthProvider, type TokenStorage } from './auth';
import { createDriveFileStore } from './drive';
import { createLocalCache, type TextFile } from './localCache';
import { createUserDataStore, type UserDataStore } from './store';

/**
 * 端末に置くキャッシュの名前。
 *
 * 消えると困るのはまだ送れていない変更なので、OS が空ける `Paths.cache` ではなく
 * 文書領域に置く。Drive 側のファイル名(`DATA_FILE_NAME`)とは別のもの。
 */
const CACHE_FILE_NAME = 'konban-data.json';

/** アクセストークンの置き場所。アプリの文書領域ではなく、OS の鍵置き場に置く。 */
const TOKEN_KEY = 'konban.google-token';

const cacheFile: TextFile = {
  async read() {
    const file = new File(Paths.document, CACHE_FILE_NAME);
    return file.exists ? file.text() : null;
  },
  async write(text) {
    await new File(Paths.document, CACHE_FILE_NAME).write(text);
  },
  async remove() {
    const file = new File(Paths.document, CACHE_FILE_NAME);
    // 無いものを消すと投げる。無ければ何もしないのが呼ぶ側の期待。
    if (file.exists) file.delete();
  },
};

const tokenStorage: TokenStorage = {
  read: () => SecureStore.getItemAsync(TOKEN_KEY),
  write: (text) => SecureStore.setItemAsync(TOKEN_KEY, text),
  remove: () => SecureStore.deleteItemAsync(TOKEN_KEY),
};

/**
 * サインインの実装。差し替え口はここ1か所(`openUserDataStore` に渡す
 * `GoogleAuthProvider`)。
 *
 * **まだ本物が無い。** 端末の Google サインインは development build が前提で、この
 * リポジトリには無い(#148 第3段がこの中身を暫定実装に置き換える)。ここでは常に
 * 「サインインしていない」を返し、データ層が通信せず端末のキャッシュだけで動く状態に
 * 保つ — トークンが無ければ Drive を呼ばない分岐は `store` 側にある。
 */
const noSession: GoogleAuthProvider = {
  signIn: async () => null,
  restore: async () => null,
  signOut: async () => undefined,
};

/** 開いたデータ層。2回目以降は同じものを返すために覚える。 */
let opened: UserDataStore | null = null;

/**
 * データ層を開く。
 *
 * `provider` は Google のサインインを出す実装(画面側の issue が差し込む)。トークンの
 * 期限管理・端末キャッシュ・Drive とのマージはこの層が持つ。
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
    local: createLocalCache(cacheFile),
    remote: createDriveFileStore({ fetch: globalThis.fetch, accessToken: () => auth.accessToken() }),
    auth,
    now: () => Date.now(),
    // 文書の id は端末が採番する。`expo-modules-core` の UUID は development build で
    // ネイティブの生成器を使う。
    newId: () => uuid.v4(),
  });
}

/** 画面が読み書きするデータ層。2回目以降は同じものを返す。 */
let openedAppData: AppData | null = null;

/**
 * 画面が読み書きするデータ層を開く。画面はこれ1つだけを見る。
 *
 * 端末の UUID 生成は `globalThis.expo` の無い環境(テスト)では例外になるので、この
 * モジュールから直接は呼ばず `newId` として渡す(`document.ts` の `Id` の説明)。
 */
export function openAppData(): AppData {
  openedAppData ??= createAppData({
    store: openUserDataStore({ provider: noSession }),
    newId: () => uuid.v4(),
    now: () => Date.now(),
  });
  return openedAppData;
}
