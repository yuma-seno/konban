import { describe, expect, it } from 'vitest';

import { createGoogleAuth, SignInUnavailableError, type GoogleAuthProvider } from './auth';
import { emptyUserData, parseUserData, serializeUserData, updateSection, type UserData } from './document';
import { createLocalCache } from './localCache';
import { NO_LEGACY_ROWS, type LegacyRows } from './legacy';
import type { MigrationState } from './meta';
import { createUserDataStore } from './store';
import {
  EARLIER,
  LATER,
  memoryDrive,
  memoryFile,
  memoryMeta,
  memoryTokenStorage,
  samplePantry,
  sampleProfile,
  sequentialIds,
} from './testing';

const NOW = Date.parse('2026-01-02T00:00:00.000Z');

/** 端末・Drive・トークンをメモリで満たしたデータ層。 */
function setup(
  options: {
    local?: UserData;
    remote?: string | null;
    signedIn?: boolean;
    provider?: Partial<GoogleAuthProvider>;
    /** 端末の読み書きにかかる時間。並行した呼び出しの窓を広げる。 */
    fileDelay?: number;
    /** Drive との往復にかかる時間。 */
    driveDelay?: number;
    /** `app.db` に残っている行。 */
    legacy?: LegacyRows;
    /** 移行の印。 */
    migration?: MigrationState;
  } = {},
) {
  const now = () => NOW;
  const file = memoryFile(
    options.local === undefined ? null : serializeUserData(options.local),
    options.fileDelay ?? 0,
  );
  const drive = memoryDrive(options.remote ?? null, options.driveDelay ?? 0);
  const tokens = memoryTokenStorage(
    options.signedIn === false ? null : JSON.stringify({ accessToken: 'token', expiresAt: NOW + 3_600_000 }),
  );
  const provider: GoogleAuthProvider = {
    signIn: async () => ({ accessToken: 'token', expiresAt: NOW + 3_600_000 }),
    restore: async () => null,
    signOut: async () => {},
    ...options.provider,
  };
  const auth = createGoogleAuth({ provider, storage: tokens, now });
  const meta = memoryMeta(options.migration);
  const legacy = options.legacy ?? NO_LEGACY_ROWS;
  const store = createUserDataStore({
    local: createLocalCache(file),
    remote: drive,
    auth,
    legacy: { rows: async () => legacy, meta },
    now,
    newId: sequentialIds(),
  });
  return { store, file, drive, tokens, meta };
}

/** 端末に置いてある文書を読む。 */
function cached(file: { content: string | null }): UserData {
  return parseUserData(file.content ?? '') ?? emptyUserData();
}

describe('userDataStore', () => {
  it('サインインしていなければ端末の内容を返し、Drive は触らない', async () => {
    const local = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, drive } = setup({ local, signedIn: false });

    const result = await store.load();

    expect(result).toEqual({ status: 'local', data: local, reason: 'signed-out' });
    expect(drive.writes).toEqual([]);
    expect(drive.content).toBeNull();
  });

  it('初めてのサインインは手元の内容をそのまま登録する', async () => {
    const local = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, drive } = setup({ local });

    const result = await store.load();

    expect(result).toEqual({ status: 'synced', data: local });
    expect(parseUserData(drive.content ?? '')).toEqual(local);
    expect(drive.writes).toHaveLength(1);
  });

  it('Drive のほうが新しいセクションは取り込み、端末へ書き戻す', async () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, file } = setup({ remote: serializeUserData(remote) });

    const result = await store.load();

    expect(result).toEqual({ status: 'synced', data: remote });
    expect(cached(file)).toEqual(remote);
  });

  it('端末のほうが新しいセクションは Drive へ送る', async () => {
    const local = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(古い)'), EARLIER);
    const { store, drive } = setup({ local, remote: serializeUserData(remote) });

    await store.load();

    expect(parseUserData(drive.content ?? '')).toEqual(local);
  });

  it('両方の端末が別のセクションを編集していても、セクションごとに新しいほうが残る', async () => {
    const local = updateSection(
      updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(端末)'), EARLIER),
      'pantry',
      { items: samplePantry('卵') },
      LATER,
    );
    const remote = updateSection(
      updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(クラウド)'), LATER),
      'pantry',
      { items: samplePantry('牛乳') },
      EARLIER,
    );
    const { store, file, drive } = setup({ local, remote: serializeUserData(remote) });

    const result = await store.load();

    const expected = updateSection(
      updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(クラウド)'), LATER),
      'pantry',
      { items: samplePantry('卵') },
      LATER,
    );
    expect(result).toEqual({ status: 'synced', data: expected });
    expect(cached(file)).toEqual(expected);
    expect(parseUserData(drive.content ?? '')).toEqual(expected);
  });

  it('保存が重なっても、どちらの変更も残る', async () => {
    const { store, file } = setup({ fileDelay: 5, driveDelay: 5 });

    await Promise.all([
      store.save('pantry', { items: samplePantry('卵') }),
      store.save('profile', sampleProfile('ゆうま')),
    ]);

    expect(cached(file).sections.pantry.value).toEqual({ items: samplePantry('卵') });
    expect(cached(file).sections.profile.value).toEqual(sampleProfile('ゆうま'));
  });

  it('読み込みの最中に着地した保存も消えない', async () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, file } = setup({ remote: serializeUserData(remote), fileDelay: 5, driveDelay: 5 });

    await Promise.all([store.load(), store.save('pantry', { items: samplePantry('卵') })]);

    expect(cached(file).sections.pantry.value).toEqual({ items: samplePantry('卵') });
    expect(cached(file).sections.profile.value).toEqual(sampleProfile('ゆうま'));
  });

  it('保存は端末に書いてから Drive へ送る', async () => {
    const { store, file, drive } = setup({});

    const result = await store.save('pantry', { items: samplePantry('卵') });

    expect(result).toEqual({ status: 'saved' });
    expect(cached(file).sections.pantry).toEqual({
      updatedAt: new Date(NOW).toISOString(),
      value: { items: samplePantry('卵') },
    });
    expect(parseUserData(drive.content ?? '')).toEqual(cached(file));
  });

  it('送れなくても端末に残り、次の読み込みで送り直す', async () => {
    const { store, file, drive } = setup({});
    drive.failure = new Error('通信できません');

    expect(await store.save('pantry', { items: samplePantry('卵') })).toEqual({
      status: 'pending',
      reason: 'offline',
    });
    expect(cached(file).sections.pantry.value).toEqual({ items: samplePantry('卵') });
    expect(drive.content).toBeNull();

    drive.failure = null;

    expect(await store.load()).toEqual({ status: 'synced', data: cached(file) });
    expect(parseUserData(drive.content ?? '')).toEqual(cached(file));
  });

  it('Drive のファイルが読めないときは、上書きしない', async () => {
    const broken = '{"version":2,"sections":';
    const { store, drive } = setup({ remote: broken });

    expect(await store.load()).toEqual({
      status: 'local',
      data: emptyUserData(),
      reason: 'corrupt',
    });

    expect(await store.save('pantry', { items: samplePantry('卵') })).toEqual({
      status: 'pending',
      reason: 'corrupt',
    });
    expect(drive.content).toBe(broken);
    expect(drive.writes).toEqual([]);
  });

  it('版 1 の文書は読めないものとして扱い、上書きしない', async () => {
    const previous = JSON.parse(
      serializeUserData(updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER)),
    );
    previous.version = 1;
    const { store, drive } = setup({ remote: JSON.stringify(previous) });

    expect(await store.load()).toEqual({
      status: 'local',
      data: emptyUserData(),
      reason: 'corrupt',
    });
    expect(drive.writes).toEqual([]);
    expect(drive.content).toBe(JSON.stringify(previous));
  });

  it('サインインすると Drive から復元する', async () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, tokens } = setup({ remote: serializeUserData(remote), signedIn: false });

    const result = await store.signIn();

    expect(result).toEqual({ status: 'signed-in', data: remote, pending: null });
    expect(JSON.parse(tokens.content ?? '')).toMatchObject({ accessToken: 'token' });
  });

  it('サインインを取り消したら何もしない', async () => {
    const { store, drive, tokens } = setup({ signedIn: false, provider: { signIn: async () => null } });

    expect(await store.signIn()).toEqual({ status: 'cancelled' });
    expect(drive.writes).toEqual([]);
    expect(tokens.content).toBeNull();
  });

  it('サインインの実装がこの端末では使えないときは、そう返してサインインしない', async () => {
    const { store, drive, tokens } = setup({
      signedIn: false,
      provider: {
        signIn: async () => {
          throw new SignInUnavailableError();
        },
      },
    });

    expect(await store.signIn()).toEqual({ status: 'unavailable' });
    expect(drive.writes).toEqual([]);
    expect(tokens.content).toBeNull();
  });

  it('サインインとサインアウトで、覚えていた Drive のファイル id を忘れる', async () => {
    const local = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, drive } = setup({ local });
    await store.load();
    expect(drive.forgets).toBe(0);

    await store.signOut();
    expect(drive.forgets).toBe(1);

    await store.signIn();
    expect(drive.forgets).toBe(2);
  });

  it('サインアウトで端末のキャッシュを消す。Drive のデータは残す', async () => {
    const local = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, file, drive, tokens } = setup({ local });
    await store.load();

    await store.signOut();

    expect(file.content).toBeNull();
    expect(tokens.content).toBeNull();
    expect(parseUserData(drive.content ?? '')).toEqual(local);
  });

  it('サインインしているかを返す。サインアウトすると していない になる', async () => {
    const { store } = setup({ signedIn: true });

    expect(await store.signInStatus()).toEqual({ signedIn: true });

    await store.signOut();
    expect(await store.signInStatus()).toEqual({ signedIn: false });
  });

  it('削除は Drive のファイルと端末のキャッシュの両方を消す', async () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, file, drive } = setup({ remote: serializeUserData(remote) });

    expect(await store.deleteAll()).toEqual({ status: 'deleted' });
    expect(drive.removes).toBe(1);
    expect(drive.content).toBeNull();
    expect(file.content).toBeNull();
  });

  it('Drive を消せなかったときは端末を消さない(次の起動で戻ってくるため)', async () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, file, drive } = setup({ local: remote, remote: serializeUserData(remote) });
    drive.failure = new Error('通信できません');

    expect(await store.deleteAll()).toEqual({ status: 'pending', reason: 'offline' });
    expect(file.content).not.toBeNull();
    expect(drive.content).toBe(serializeUserData(remote));
  });

  it('サインインしていないときの削除は端末のキャッシュだけを消す', async () => {
    const local = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const { store, file, drive } = setup({ local, signedIn: false });

    expect(await store.deleteAll()).toEqual({ status: 'deleted' });
    expect(file.content).toBeNull();
    expect(drive.removes).toBe(0);
  });
});

describe('移行した文書の採用規則', () => {
  /** サインインせずに移行した端末の文書。更新時刻は Drive のどんな値より新しい。 */
  const migrated = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(移行)'), LATER);
  /** 別の端末がすでに同期している古い文書。 */
  const older = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(Drive・古い)'), EARLIER);

  it('突き合わせ前なら、Drive のほうが古くても Drive を採る', async () => {
    const { store, meta } = setup({
      local: migrated,
      remote: serializeUserData(older),
      migration: { migrated: true, reconciled: false },
    });

    const result = await store.load();

    // 更新時刻で比べると移行した端末が勝つ。それでは別の端末のプロフィールを
    // 消してしまうので、初回だけは Drive を採る。
    expect(result.data.sections.profile.value.members[0].name).toBe('ゆうま(Drive・古い)');
    expect(meta.state).toEqual({ migrated: true, reconciled: true });
  });

  it('突き合わせ済みなら、更新時刻どおり端末のほうを残す', async () => {
    const { store } = setup({
      local: migrated,
      remote: serializeUserData(older),
      migration: { migrated: true, reconciled: true },
    });

    const result = await store.load();

    expect(result.data.sections.profile.value.members[0].name).toBe('ゆうま(移行)');
  });

  it('Drive が空なら移行した文書を上げ、突き合わせ済みにする', async () => {
    const { store, drive, meta } = setup({
      local: migrated,
      migration: { migrated: true, reconciled: false },
    });

    await store.load();

    expect(parseUserData(drive.content ?? '')).toEqual(migrated);
    expect(meta.state).toEqual({ migrated: true, reconciled: true });
  });
});
