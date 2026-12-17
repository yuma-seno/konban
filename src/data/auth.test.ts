import { describe, expect, it } from 'vitest';

import { createGoogleAuth, describeSignInError, type GoogleAuthProvider, type GoogleTokens } from './auth';
import { memoryTokenStorage } from './testing';

const NOW = Date.parse('2026-01-02T00:00:00.000Z');
const VALID: GoogleTokens = { accessToken: 'token-new', expiresAt: NOW + 3_600_000 };
const STALE: GoogleTokens = { accessToken: 'token-old', expiresAt: NOW - 1_000 };

/** 呼ばれた回数を数えるサインインの実装。 */
function provider(
  overrides: {
    signIn?: () => Promise<GoogleTokens | null>;
    restore?: () => Promise<GoogleTokens | null>;
    signOut?: () => Promise<void>;
  } = {},
) {
  const calls = { signIn: 0, restore: 0, signOut: 0 };
  const provider: GoogleAuthProvider = {
    async signIn() {
      calls.signIn += 1;
      return overrides.signIn ? overrides.signIn() : VALID;
    },
    async restore() {
      calls.restore += 1;
      return overrides.restore ? overrides.restore() : VALID;
    },
    async signOut() {
      calls.signOut += 1;
      await overrides.signOut?.();
    },
  };
  return { provider, calls };
}

/** 保存済みのトークンから作る。 */
function authWith(saved: GoogleTokens | null, overrides: Parameters<typeof provider>[0] = {}) {
  const storage = memoryTokenStorage(saved === null ? null : JSON.stringify(saved));
  const stub = provider(overrides);
  const auth = createGoogleAuth({ provider: stub.provider, storage, now: () => NOW });
  return { auth, storage, calls: stub.calls };
}

describe('googleAuth', () => {
  it('期限内のトークンはそのまま返し、取り直さない', async () => {
    const { auth, calls } = authWith(VALID);

    expect(await auth.accessToken()).toBe(VALID.accessToken);
    expect(calls.restore).toBe(0);
    expect(calls.signIn).toBe(0);
  });

  it('期限切れは同意画面を出さずに取り直し、保存する', async () => {
    const { auth, storage, calls } = authWith(STALE);

    expect(await auth.accessToken()).toBe(VALID.accessToken);
    expect(calls.restore).toBe(1);
    expect(calls.signIn).toBe(0);
    expect(JSON.parse(storage.content ?? '')).toEqual(VALID);
  });

  it('取り直せないときはサインインしていない扱い', async () => {
    const { auth, storage, calls } = authWith(STALE, { restore: async () => null });

    expect(await auth.accessToken()).toBeNull();
    expect(calls.restore).toBe(1);
    expect(JSON.parse(storage.content ?? '')).toEqual(STALE);
  });

  it('サインインしていなければ何も取り直さない', async () => {
    const { auth, calls } = authWith(null);

    expect(await auth.accessToken()).toBeNull();
    expect(calls.restore).toBe(0);
  });

  it('サインインで得たトークンを保存する', async () => {
    const { auth, storage } = authWith(null);

    expect(await auth.signIn()).toEqual({ status: 'signed-in' });
    expect(JSON.parse(storage.content ?? '')).toEqual(VALID);
  });

  it('取り消したら保存しない', async () => {
    const { auth, storage } = authWith(null, { signIn: async () => null });

    expect(await auth.signIn()).toEqual({ status: 'cancelled' });
    expect(storage.content).toBeNull();
  });

  it('サインインが失敗したら理由を返し、保存しない', async () => {
    const error = new Error('play services がありません');
    const { auth, storage } = authWith(null, { signIn: async () => Promise.reject(error) });

    expect(await auth.signIn()).toEqual({ status: 'failed', error });
    expect(storage.content).toBeNull();
  });

  it('サインアウトはサインインの実装と保存の両方を消す', async () => {
    const { auth, storage, calls } = authWith(VALID);

    await auth.signOut();

    expect(calls.signOut).toBe(1);
    expect(storage.content).toBeNull();
  });

  it('壊れた保存値は無いものとして扱う', async () => {
    const storage = memoryTokenStorage('{"accessToken":42}');
    const auth = createGoogleAuth({ provider: provider().provider, storage, now: () => NOW });

    expect(await auth.accessToken()).toBeNull();
  });
});

describe('describeSignInError', () => {
  it('コードがあれば文言に含める', () => {
    const error = Object.assign(new Error('失敗'), { code: 'SIGN_IN_REQUIRED' });
    expect(describeSignInError(error)).toBe('失敗 [SIGN_IN_REQUIRED]');
  });

  it('DEVELOPER_ERROR には SHA-1 未登録の可能性を添える', () => {
    const error = Object.assign(new Error('失敗'), { code: 'DEVELOPER_ERROR' });
    expect(describeSignInError(error)).toBe('失敗 [DEVELOPER_ERROR](SHA-1 が未登録の可能性があります)');
  });

  it('コードが無ければメッセージだけ', () => {
    expect(describeSignInError(new Error('失敗'))).toBe('失敗');
  });
});
