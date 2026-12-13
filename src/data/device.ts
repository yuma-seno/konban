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

import type { GoogleSignin } from '@react-native-google-signin/google-signin';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { readLegacyRows } from '../db/app/legacy';
import { openAppDb } from '../db/appDb';
import { createAppData, type AppData } from './app';
import {
  createGoogleAuth,
  SignInUnavailableError,
  DRIVE_APPDATA_SCOPE,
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
 * サインインの実装が「この端末では使えない」ことを表す stub。
 *
 * ネイティブモジュールが無い環境(vitest・Web・Expo Go)で、データ層ごと開けなくならない
 * ためのフォールバック。development build では `googleSignInProvider` が本物を返す。
 */
const unavailableSignIn: GoogleAuthProvider = {
  signIn: async () => {
    throw new SignInUnavailableError();
  },
  restore: async () => null,
  signOut: async () => undefined,
};

/**
 * `@react-native-google-signin/google-signin` を使うサインインの実装。
 *
 * ネイティブモジュールが無い環境(vitest・Web・Expo Go)では `require` が失敗するので、
 * そのときは stub(`unavailableSignIn`)に落ちる。development build ではネイティブ
 * モジュールがあるので、本物が使われる。クライアント ID が設定されていない場合も
 * stub に落ちる(設定手順は README の「Google サインインの設定」)。
 */
const GOOGLE_SIGNIN_MODULE = '@react-native-google-signin/google-signin';

function loadGoogleSignin(): typeof GoogleSignin | null {
  try {
    // 静的な import にしない理由: ネイティブモジュールが無い環境で import が落ちると
    // データ層ごと開けなくなる。require なら捕まえて stub に落とせる。
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require(GOOGLE_SIGNIN_MODULE) as { GoogleSignin: typeof GoogleSignin };
    return mod.GoogleSignin;
  } catch {
    return null;
  }
}

/**
 * クライアント ID。`app.json` の `extra` は空でコミットしてあり、build 時に環境変数
 * (`GOOGLE_WEB_CLIENT_ID` / `GOOGLE_IOS_CLIENT_ID`)から写す(`app.config.js`)。
 * 無ければ空文字のまま残り、`googleSignInProvider` が stub に落とす。
 */

/**
 * `GoogleSignin.getTokens()` は期限を教えてくれないので、短めに見積もる。切れていたら
 * `restore` が取り直すので、長く見積もるより短く見積もるほうが安全(`auth.ts` の
 * `GoogleTokens.expiresAt`)。
 */
const TOKEN_LIFETIME_MS = 30 * 60_000;

function googleSignInProvider(): GoogleAuthProvider {
  const GoogleSigninModule = loadGoogleSignin();
  if (GoogleSigninModule === null) return unavailableSignIn;

  const clientId = Constants.expoConfig?.extra?.googleWebClientId;
  if (typeof clientId !== 'string' || clientId === '') return unavailableSignIn;

  // iosClientId は設定されているときだけ渡す。空文字を渡すと iOS 側の
  // 「iosClientId が無い」の診断(`RNGoogleSignin.mm` の nil 判定)が空文字を
  // 非nil として通り抜け、空の clientID で `GIDConfiguration` が組まれてしまう。
  const iosClientId = Constants.expoConfig?.extra?.googleIosClientId;
  GoogleSigninModule.configure({
    webClientId: clientId,
    ...(typeof iosClientId === 'string' && iosClientId !== '' ? { iosClientId } : {}),
    offlineAccess: false,
    scopes: [DRIVE_APPDATA_SCOPE],
  });

  return {
    async signIn() {
      if (Platform.OS === 'android') {
        await GoogleSigninModule.hasPlayServices({ showPlayServicesUpdateDialog: true });
      }
      const response = await GoogleSigninModule.signIn();
      if (response.type === 'cancelled') return null;
      const tokens = await GoogleSigninModule.getTokens();
      // getTokens は期限を返さない。短めに見積もっておけば、切れていたら
      // `restore`(signInSilently に相当)が同意画面なしで取り直す。
      return { accessToken: tokens.accessToken, expiresAt: Date.now() + TOKEN_LIFETIME_MS };
    },
    async restore() {
      try {
        const response = await GoogleSigninModule.signInSilently();
        if (response.type === 'noSavedCredentialFound') return null;
        const tokens = await GoogleSigninModule.getTokens();
        return { accessToken: tokens.accessToken, expiresAt: Date.now() + TOKEN_LIFETIME_MS };
      } catch {
        // 取り直せないだけ。サインインし直せば済む。
        return null;
      }
    },
    async signOut() {
      try {
        await GoogleSigninModule.signOut();
      } catch {
        // サインインしていなければ消すものが無い。
      }
    },
  };
}

/** 本物が使えるときはそちら。無い環境では「使えない」の stub。 */
const googleSignIn = googleSignInProvider();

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
    store: openUserDataStore({ provider: googleSignIn }),
    newId: () => uuid.v4(),
    now: () => Date.now(),
  });
  return openedAppData;
}
