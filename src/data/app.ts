/**
 * 画面が読み書きするデータ層。
 *
 * 画面は `UserDataStore` を直に触らない。触ると、1回の保存のたびに Drive と往復し
 * (`save` は端末へ書いたあと `sync` する)、セクションの組み立てが画面ごとにばらける。
 * ここで文書を1つ覚えておき、`read` はそれを返し、`write` は1セクションだけ書き換えて
 * 保存する。
 *
 * 覚えた文書を読み込み直すのは、アプリを開いて最初の `read` の1回だけ。以後は手元の
 * 写しを返す。起動時に1回 `load` して、あとは変更のたびに `save` する、という
 * `store` の想定どおりの使い方(`store.ts` の冒頭)。
 *
 * 写しを持つ以上、別の端末が同期先へ書いた変更は、この端末を開き直すまで届かない。
 * 前面復帰での読み直しは、画面側にその口ができたときにここへ足す。
 */
import { updateSection, type SectionKey, type SectionValues, type UserData } from './document';
import type { DeleteResult, SignInResult, UserDataStore } from './store';

export type AppData = {
  /** いまの文書。最初の1回だけ端末と同期先を突き合わせる。 */
  read(): Promise<UserData>;
  /** 1セクションを書き換えて保存する。 */
  write<K extends SectionKey>(key: K, value: SectionValues[K]): Promise<void>;
  /** 文書に置く id を1つ作る(UUID)。 */
  newId(): string;
  /** 現在時刻(ISO 8601)。作成日時に使う。 */
  now(): string;
  /**
   * Google にサインインして同期先から復元する。
   *
   * 画面がサインインに触れる口はここだけ。サインインの実装(同意画面そのもの)は
   * `openUserDataStore` に渡す `GoogleAuthProvider` が持ち、画面は差し替えを知らない。
   */
  signIn(): Promise<SignInResult>;
  /** サインインしているか。設定のアカウント行の見せ方を決める。 */
  signInStatus(): Promise<{ signedIn: boolean }>;
  /** サインアウトして端末のキャッシュを消す。Drive に残ったデータは消さない。 */
  signOut(): Promise<void>;
  /** 同期先のファイルと端末のキャッシュを消す。 */
  deleteAll(): Promise<DeleteResult>;
};

export function createAppData(options: {
  store: UserDataStore;
  /** 文書に置く id を1つ作る。端末の UUID 生成はテストでは呼べないので注入する。 */
  newId: () => string;
  /** 現在時刻(epoch ミリ秒)。 */
  now: () => number;
}): AppData {
  let cached: UserData | null = null;

  async function read(): Promise<UserData> {
    if (cached === null) {
      // 並行した読み込みが重なっても、store 側が直列化するので結果は同じ。
      cached = (await options.store.load()).data;
    }
    return cached;
  }

  return {
    read,
    async write(key, value) {
      const next = updateSection(await read(), key, value, new Date(options.now()).toISOString());
      cached = next;
      await options.store.save(key, value);
    },
    newId: options.newId,
    now: () => new Date(options.now()).toISOString(),
    async signIn() {
      const result = await options.store.signIn();
      // サインインは同期先と突き合わせる。写しをその結果に差し替え、次の `read` が
      // サインイン前の文書を返さないようにする。
      if (result.status === 'signed-in') cached = result.data;
      return result;
    },
    signInStatus: () => options.store.signInStatus(),
    async signOut() {
      await options.store.signOut();
      // サインアウトは端末のキャッシュも消す(`store.ts`)。写しを残すと、次の `read` が
      // 前のアカウントの文書を返す。`deleteAll` と同じ扱い。
      cached = null;
    },
    async deleteAll() {
      const result = await options.store.deleteAll();
      // 消したあとの文書は空。写しを捨てて、次の読み込みで読み直させる。
      if (result.status === 'deleted') cached = null;
      return result;
    },
  };
}
