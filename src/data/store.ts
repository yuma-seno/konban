/**
 * ユーザーデータの読み書き。端末を正とし、Drive を突き合わせ先にする。
 *
 * - 保存は値が変わるたびに `save` を呼ぶ(保存ボタンは無い)。
 * - 端末へ書いてから同期先へ送る。送れなくても端末に残り、次の `load` か `save` が
 *   同じ内容を送り直す。送り直し用の別のキューは持たない——セクションの更新時刻が
 *   「まだ送っていない」ことをそのまま表している。
 * - 読み込みはアプリ起動時と前面復帰時。`load` が同期先と突き合わせる。
 * - 競合はセクション単位で新しいほうを残す(`mergeUserData`)。全体は上書きしない。
 */
import type { GoogleAuth } from './auth';
import { parseUserData, serializeUserData, updateSection, type SectionKey, type SectionValues, type UserData } from './document';
import type { DriveFileStore } from './drive';
import type { LocalCache } from './localCache';
import { mergeUserData } from './merge';

/** 同期先と突き合わせられなかった理由。 */
export type UnsyncedReason =
  /** サインインしていない。 */
  | 'signed-out'
  /** 同期先と話せなかった。次に送り直す。 */
  | 'offline'
  /** 同期先のファイルが読めない(新しい版か壊れている)。上書きしない。 */
  | 'corrupt';

export type LoadResult =
  /** 同期先と突き合わせた。 */
  | { status: 'synced'; data: UserData }
  /** 端末の内容だけ。同期先の値は入っていない。 */
  | { status: 'local'; data: UserData; reason: UnsyncedReason };

export type SaveResult = { status: 'saved' } | { status: 'pending'; reason: UnsyncedReason };

export type SignInResult =
  | { status: 'signed-in'; data: UserData; pending: UnsyncedReason | null }
  | { status: 'cancelled' }
  | { status: 'failed'; error: unknown };

export type DeleteResult = { status: 'deleted' } | { status: 'pending'; reason: 'offline' };

export type UserDataStore = {
  /** 起動時と前面復帰時に呼ぶ。 */
  load(): Promise<LoadResult>;
  /** 1セクションを書き換える。端末に書いてから同期先へ送る。 */
  save<K extends SectionKey>(key: K, value: SectionValues[K]): Promise<SaveResult>;
  /** サインインして同期先から復元する。初めてなら手元の内容で登録する。 */
  signIn(): Promise<SignInResult>;
  signOut(): Promise<void>;
  /** アプリデータと端末のキャッシュを消す。 */
  deleteAll(): Promise<DeleteResult>;
};

export function createUserDataStore(options: {
  local: LocalCache;
  remote: DriveFileStore;
  auth: GoogleAuth;
  /** 現在時刻(epoch ミリ秒)。文書には ISO 8601 で入れる。 */
  now: () => number;
  /**
   * 文書に置く id を1つ作る(UUID)。
   *
   * 端末にしか無いものなので、時刻と同じく注入する。`expo-modules-core` の UUID 生成は
   * vitest では呼ぶと例外になるため、この層のモジュールから直接は呼ばない(`Id` の説明)。
   */
  newId: () => string;
}): UserDataStore {
  /**
   * 読み書きを1本の鎖に通す。
   *
   * `save` は端末を読んで書いてから `sync` を呼び、`sync` も端末を読んで書く。
   * 直列化しないと、重なった2つの保存のうち後に書いたほうが先の変更を落とし、
   * それでも `saved` を返す。`load` の Drive との往復のあいだに着地した `save` も、
   * 古い端末の内容を書き戻すときに一緒に消える。API は「値が変わるたびに呼ぶ」なので、
   * 呼ぶ側は待たずに呼ぶ。
   */
  let tail: Promise<unknown> = Promise.resolve();

  function serial<T>(work: () => Promise<T>): Promise<T> {
    const run = tail.then(work, work);
    // 失敗した1回で鎖を止めない。呼び出し側には `run` でそのまま返す。
    tail = run.catch(() => {});
    return run;
  }

  /**
   * 端末と同期先を突き合わせる。読み書きの本体。
   *
   * 同期先のファイルが無ければ、手元の内容をそのまま登録する(初回のサインイン)。
   * 読めないファイルは上書きせずに `corrupt` で返す。新しい版のアプリが書いた
   * 文書かもしれず、消すと取り返しがつかない。
   */
  async function sync(): Promise<{ data: UserData; reason: UnsyncedReason | null }> {
    const local = await options.local.read();
    if ((await options.auth.accessToken()) === null) {
      return { data: local, reason: 'signed-out' };
    }

    // 読めなかった(通信できない)のか、ファイルが無いのかで次の動きが変わる。
    const remote = await options.remote.read().catch(() => null);
    if (remote === null) {
      return { data: local, reason: 'offline' };
    }

    if (remote.status === 'missing') {
      try {
        await options.remote.write(serializeUserData(local));
      } catch {
        return { data: local, reason: 'offline' };
      }
      return { data: local, reason: null };
    }

    const remoteData = parseUserData(remote.text);
    if (remoteData === null) {
      return { data: local, reason: 'corrupt' };
    }

    const merged = mergeUserData(local, remoteData);
    if (merged.fromRemote.length > 0) {
      await options.local.write(merged.data);
    }
    if (merged.fromLocal.length > 0) {
      try {
        await options.remote.write(serializeUserData(merged.data));
      } catch {
        return { data: merged.data, reason: 'offline' };
      }
    }
    return { data: merged.data, reason: null };
  }

  return {
    async load() {
      return serial(async () => {
        const result = await sync();
        return result.reason === null
          ? { status: 'synced', data: result.data }
          : { status: 'local', data: result.data, reason: result.reason };
      });
    },

    async save(key, value) {
      return serial(async () => {
        const local = await options.local.read();
        // 端末へ先に書く。ここで落ちたら同期先へは送らない(送ったのに端末に無い、
        // という食い違いを作らない)。
        await options.local.write(
          updateSection(local, key, value, new Date(options.now()).toISOString()),
        );

        const result = await sync();
        return result.reason === null
          ? { status: 'saved' }
          : { status: 'pending', reason: result.reason };
      });
    },

    async signIn() {
      return serial(async () => {
        const attempt = await options.auth.signIn();
        if (attempt.status === 'cancelled') return { status: 'cancelled' };
        if (attempt.status === 'failed') return { status: 'failed', error: attempt.error };

        // サインインでアカウントが変わりうる。前のアカウントのファイル id を
        // 持ち越すと、切り替え先ではその id が見えず、ファイルが無いと読み違えて
        // 空の文書を書いてしまう。
        options.remote.forget();

        const result = await sync();
        return { status: 'signed-in', data: result.data, pending: result.reason };
      });
    },

    async signOut() {
      return serial(async () => {
        await options.auth.signOut();
        options.remote.forget();
        // 端末のキャッシュも消す。残すと、次に別のアカウントでサインインしたときに
        // 前の人のデータをそのアカウントの Drive へ送ってしまう。
        await options.local.remove();
      });
    },

    async deleteAll() {
      return serial(async () => {
        // 消すのはデータだけ。サインインはそのまま(アカウントから出るのは signOut)。
        if ((await options.auth.accessToken()) !== null) {
          try {
            await options.remote.remove();
          } catch {
            // 端末だけ先に消すと、次の起動で Drive から戻ってくる。消せたことを
            // 確かめてから端末を消す。
            return { status: 'pending', reason: 'offline' };
          }
        }
        await options.local.remove();
        return { status: 'deleted' };
      });
    },
  };
}
