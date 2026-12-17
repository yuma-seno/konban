/**
 * Google のサインインと、得たアクセストークンの管理。
 *
 * 同意画面そのものはここに無い。Expo が案内しているのはネイティブの Google
 * サインイン(`@react-native-google-signin/google-signin` など)で、development build
 * が前提になる。ブラウザ経由の OAuth は Android でカスタム URL スキームの
 * リダイレクトが使えない。データ層は「サインインするとトークンが返る」口
 * (`GoogleAuthProvider`)だけを決め、実装は画面側の issue が差し込む。
 *
 * 保存したトークンが切れていたら、同意画面を出さずに取り直す(`restore`)。毎回
 * ログインさせないため。取り直せないときだけ「サインインしていない」に戻る。
 */

/**
 * 要求する権限。これ1つだけ。
 *
 * `drive.appdata` はアプリ専用フォルダの中だけを見せる。ユーザーの Drive にある
 * ほかのファイルは見えないし、同意画面にもそう出る。広げないこと。
 */
export const DRIVE_APPDATA_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';

export type GoogleTokens = {
  accessToken: string;
  /**
   * 期限(epoch ミリ秒)。
   *
   * サインインの実装が期限を知らなければ、短めに見積もる。切れていたら
   * `restore` が取り直すので、長く見積もるより短く見積もるほうが安全。
   */
  expiresAt: number;
};

export type GoogleAuthProvider = {
  /** 同意画面を出してサインインする。ユーザーが取り消したら null。 */
  signIn(): Promise<GoogleTokens | null>;
  /** 同意画面を出さずに取り直す。できないときは null。 */
  restore(): Promise<GoogleTokens | null>;
  signOut(): Promise<void>;
};

/**
 * サインインの実装が「この端末ではまだ使えない」を表すのに投げる。
 *
 * `null`(利用者が同意画面を取り消した)とは別。取り消しは利用者の意思だが、こちらは
 * 実装がまだ無いという事情なので、画面は「このまま端末だけで続ける」と案内する。
 */
export class SignInUnavailableError extends Error {
  constructor(message = 'この端末では Google サインインを使えません') {
    super(message);
    this.name = 'SignInUnavailableError';
  }
}

/**
 * サインイン失敗を画面に出す文言にする。ネイティブの失敗は `code`(`DEVELOPER_ERROR` など)を
 * 持つので、メッセージだけでは切り分けられないために添える。`DEVELOPER_ERROR` は
 * Android で署名鍵の SHA-1 が Google Cloud に未登録のときに返る。
 */
export function describeSignInError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';
  if (code === '') return message;
  const hint = code === 'DEVELOPER_ERROR' ? '(SHA-1 が未登録の可能性があります)' : '';
  return `${message} [${code}]${hint}`;
}

/** トークンの置き場所。端末では expo-secure-store、テストではメモリ。 */
export type TokenStorage = {
  read(): Promise<string | null>;
  write(text: string): Promise<void>;
  remove(): Promise<void>;
};

export type SignInAttempt =
  | { status: 'signed-in' }
  | { status: 'cancelled' }
  /** 実装がこの端末では使えない(`SignInUnavailableError`)。 */
  | { status: 'unavailable' }
  | { status: 'failed'; error: unknown };

export type GoogleAuth = {
  /** いま使えるアクセストークン。サインインしていない・取り直せないときは null。 */
  accessToken(): Promise<string | null>;
  signIn(): Promise<SignInAttempt>;
  signOut(): Promise<void>;
};

/** 期限ぎりぎりのトークンで API を叩かないための余裕。 */
const EXPIRY_MARGIN_MS = 60_000;

export function createGoogleAuth(options: {
  provider: GoogleAuthProvider;
  storage: TokenStorage;
  /** 現在時刻(epoch ミリ秒)。 */
  now: () => number;
}): GoogleAuth {
  async function saved(): Promise<GoogleTokens | null> {
    return parseTokens(await options.storage.read());
  }

  async function save(tokens: GoogleTokens): Promise<void> {
    await options.storage.write(JSON.stringify(tokens));
  }

  return {
    async accessToken() {
      const tokens = await saved();
      if (tokens === null) return null;
      if (tokens.expiresAt > options.now() + EXPIRY_MARGIN_MS) return tokens.accessToken;

      let restored: GoogleTokens | null = null;
      try {
        restored = await options.provider.restore();
      } catch {
        // 取り直せないだけ。サインインし直せば済む。
        restored = null;
      }
      if (restored === null) return null;
      await save(restored);
      return restored.accessToken;
    },

    async signIn() {
      try {
        const tokens = await options.provider.signIn();
        if (tokens === null) return { status: 'cancelled' };
        await save(tokens);
        return { status: 'signed-in' };
      } catch (error) {
        if (error instanceof SignInUnavailableError) return { status: 'unavailable' };
        return { status: 'failed', error };
      }
    },

    async signOut() {
      await options.provider.signOut();
      await options.storage.remove();
    },
  };
}

/** 保存されていたトークン。壊れていれば null(サインインしていない扱い)。 */
function parseTokens(text: string | null): GoogleTokens | null {
  if (text === null) return null;
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof value !== 'object' || value === null) return null;
  const { accessToken, expiresAt } = value as { accessToken?: unknown; expiresAt?: unknown };
  if (typeof accessToken !== 'string' || typeof expiresAt !== 'number') return null;
  return { accessToken, expiresAt };
}
