/**
 * ユーザーデータの読み書き。端末を正とし、Drive を突き合わせ先にする。
 *
 * - 保存は値が変わるたびに `save` を呼ぶ(保存ボタンは無い)。
 * - 端末へ書いてから同期先へ送る。送れなくても端末に残り、次の `load` か `save` が
 *   同じ内容を送り直す。送り直し用の別のキューは持たない——セクションの更新時刻が
 *   「まだ送っていない」ことをそのまま表している。
 * - 読み込みはアプリ起動時と前面復帰時。`load` が同期先と突き合わせる。
 * - 競合はセクション単位で新しいほうを残す(`mergeUserData`)。全体は上書きしない。
 * - `app.db` に残る旧データは、決定文書 §4 の条件が揃ったときだけ1回だけ文書へ写す
 *   (`migrateLegacyOnce`)。サインインせずに写した端末は、初回のサインインでだけ
 *   採用規則(`reconcileMigrated`)を効かせる。
 */
import type { GoogleAuth } from './auth';
import { parseUserData, serializeUserData, updateSection, type SectionKey, type SectionValues, type UserData } from './document';
import type { DriveFileStore } from './drive';
import { isEmptyUserData, migrateLegacyData, type LegacyRows } from './legacy';
import type { LocalCache } from './localCache';
import { mergeUserData } from './merge';
import type { MetaStore } from './meta';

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
  /** サインインの実装がこの端末ではまだ使えない。画面は端末の中だけで続ける。 */
  | { status: 'unavailable' }
  | { status: 'failed'; error: unknown };

export type DeleteResult = { status: 'deleted' } | { status: 'pending'; reason: 'offline' };

export type UserDataStore = {
  /** 起動時と前面復帰時に呼ぶ。 */
  load(): Promise<LoadResult>;
  /** 1セクションを書き換える。端末に書いてから同期先へ送る。 */
  save<K extends SectionKey>(key: K, value: SectionValues[K]): Promise<SaveResult>;
  /** サインインして同期先から復元する。初めてなら手元の内容で登録する。 */
  signIn(): Promise<SignInResult>;
  /**
   * サインインしているか。
   *
   * アカウントの表示名は返さない。要求する権限は `drive.appdata` だけで、名前も
   * メールアドレスも読めない(`auth.ts` の `DRIVE_APPDATA_SCOPE`)。
   */
  signInStatus(): Promise<{ signedIn: boolean }>;
  signOut(): Promise<void>;
  /** アプリデータと端末のキャッシュを消す。 */
  deleteAll(): Promise<DeleteResult>;
};

/**
 * 移行の差し込み口(決定文書 §4)。
 *
 * `app.db` を読むのは端末側(`device.ts`)だけなので、何が残っているかと、移行した
 * ことを覚える印をここから受け取る。
 */
export type LegacySource = {
  /** `app.db` に残っている行。 */
  rows(): Promise<LegacyRows>;
  /** 移行の印。文書とは別の端末ローカルファイル。 */
  meta: MetaStore;
};

export function createUserDataStore(options: {
  local: LocalCache;
  remote: DriveFileStore;
  auth: GoogleAuth;
  legacy: LegacySource;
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
      await settleMigration();
      return { data: local, reason: null };
    }

    const remoteData = parseUserData(remote.text);
    if (remoteData === null) {
      return { data: local, reason: 'corrupt' };
    }

    const base = await reconcileMigrated(local, remoteData);
    const merged = mergeUserData(base, remoteData);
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
    await settleMigration();
    return { data: merged.data, reason: null };
  }

  /**
   * `app.db` から文書への移行(決定文書 §4)。条件が全部揃ったときだけ、1回だけ行う。
   *
   * 条件は4つ。同期先のプロフィールセクションが空・端末の文書が空・`app.db` に
   * プロフィールの行がある・まだ移行していない。1つ目が要るのは、2台目が移行すると
   * 写したセクションの更新時刻が now になり、セクション単位のマージが Drive 側の
   * 値を丸ごと捨てて**同じ人が2人**になるため。
   *
   * サインインしていない端末は1つ目を判定できない(`sync` は Drive を読まない)。
   * 待つと、暫定サインインのままの端末で移行が永久に起きず、切り替え後に画面が空に
   * なる。そこでこの条件だけを飛ばしてローカル文書へ写し、Drive への反映は初回
   * サインインの採用規則(`reconcileMigrated`)に任せる。
   */
  async function migrateLegacyOnce(): Promise<void> {
    if ((await options.legacy.meta.read()).migrated) return;

    const rows = await options.legacy.rows();
    if (rows.profiles.length === 0) return;
    if (!isEmptyUserData(await options.local.read())) return;

    const signedIn = (await options.auth.accessToken()) !== null;
    if (signedIn && !(await isRemoteProfileEmpty())) return;

    // 順序は「ローカル文書に保存 → 印を立てる」。逆にすると、保存に失敗したときに
    // 印だけが残って移行が二度と走らない。
    await options.local.write(migrateLegacyData(rows, options));
    await options.legacy.meta.write({ migrated: true, reconciled: signedIn });
  }

  /**
   * 同期先のプロフィールセクションが空か(移行の条件 1)。
   *
   * 読めないときは空でないと答える。判断できないまま移行すると、Drive 側の値を
   * 写したセクションで上書きしてしまう。次の起動で判定し直せばよい。
   */
  async function isRemoteProfileEmpty(): Promise<boolean> {
    const remote = await options.remote.read().catch(() => null);
    if (remote === null) return false;
    if (remote.status === 'missing') return true;
    const data = parseUserData(remote.text);
    return data !== null && data.sections.profile.value.members.length === 0;
  }

  /**
   * サインインせずに移行した端末の、初回サインインの採用規則(決定文書 §4)。
   *
   * 写したセクションは更新時刻が now なので、そのままマージすると Drive 側の値を
   * 丸ごと置き換え、別の端末のプロフィール・献立を消す。Drive にその2つがあるなら
   * Drive を採り(別の端末が同じ人をすでに同期しており、そちらのほうが新しい)、
   * 空なら写したローカルを上げる。
   *
   * プロフィールと献立は一緒に決める。献立はプロフィールの id を指すので、片方だけ
   * Drive を採ると、採らなかった側の参照が宙に浮く。買い物・パントリーは参照を
   * またがないので、普通のセクション単位マージに任せる。
   */
  async function reconcileMigrated(local: UserData, remote: UserData): Promise<UserData> {
    const state = await options.legacy.meta.read();
    if (!state.migrated || state.reconciled) return local;

    const driveHasData =
      remote.sections.profile.value.members.length > 0 ||
      remote.sections.plans.value.plans.length > 0;
    if (!driveHasData) return local;

    const adopted: UserData = {
      ...local,
      sections: { ...local.sections, profile: remote.sections.profile, plans: remote.sections.plans },
    };
    await options.local.write(adopted);
    return adopted;
  }

  /**
   * 移行の印を「同期先と突き合わせ済み」に進める。
   *
   * 同期が成功した時点で、端末と同期先は同じ文書を持っている。以後は採用規則を
   * 効かせず、普通のセクション単位マージに任せる。
   */
  async function settleMigration(): Promise<void> {
    const state = await options.legacy.meta.read();
    if (!state.migrated || state.reconciled) return;
    await options.legacy.meta.write({ migrated: true, reconciled: true });
  }

  return {
    async load() {
      return serial(async () => {
        await migrateLegacyOnce();
        const result = await sync();
        return result.reason === null
          ? { status: 'synced', data: result.data }
          : { status: 'local', data: result.data, reason: result.reason };
      });
    },

    async save(key, value) {
      return serial(async () => {
        // 移行より先に書くと、写すはずだった `app.db` のデータが「文書が空でない」
        // 条件で移行されないまま残る。
        await migrateLegacyOnce();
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
        // サインインの前に移行する。ここではまだサインインしていないので、印は
        // 「サインインせずに移行した端末」として立ち、続く `sync` が採用規則を1回だけ
        // 効かせる。サインインしてから移行すると同期先を見て条件1を判定する側になり、
        // 同期先にプロフィールがある端末では移行そのものが起きない。
        await migrateLegacyOnce();

        const attempt = await options.auth.signIn();
        if (attempt.status === 'cancelled') return { status: 'cancelled' };
        if (attempt.status === 'unavailable') return { status: 'unavailable' };
        if (attempt.status === 'failed') return { status: 'failed', error: attempt.error };

        // サインインでアカウントが変わりうる。前のアカウントのファイル id を
        // 持ち越すと、切り替え先ではその id が見えず、ファイルが無いと読み違えて
        // 空の文書を書いてしまう。
        options.remote.forget();

        const result = await sync();
        return { status: 'signed-in', data: result.data, pending: result.reason };
      });
    },

    async signInStatus() {
      // トークンがあればサインインしている。直列化は要らない(端末も同期先も触らない)。
      return { signedIn: (await options.auth.accessToken()) !== null };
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
