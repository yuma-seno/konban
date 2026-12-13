/**
 * Drive の `appDataFolder` に置く JSON 1ファイルの読み書き。
 *
 * 使うのは Drive API v3 の5つだけ(一覧・取得・作成・更新・削除)。要求する権限は
 * `drive.appdata` ひとつで、ユーザーの Drive のほかのファイルには触れない。
 *
 * 取得の口を差し替えられるようにしてあるのは、本物の Drive が CI に無いため。
 * テストはスタブでリクエストとレスポンスの形を確かめる(`drive.test.ts`)。
 */

/** Drive に置くファイル名。 */
export const DATA_FILE_NAME = 'konban.json';

const DRIVE_FILES = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';

/**
 * Drive への取得の口。端末では `fetch` をそのまま渡す。
 * 使うのはこの3つだけなので、`Response` 全体ではなく必要な形で受ける。
 */
export type DriveFetch = (
  url: string,
  init: { method: string; headers: Record<string, string>; body?: string },
) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

/** Drive が 2xx 以外を返した。`status` はその HTTP の status。 */
export class DriveError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'DriveError';
  }
}

/** 読み出した結果。ファイルがまだ無いのは失敗ではない(初回のサインイン)。 */
export type RemoteFile = { status: 'ok'; text: string } | { status: 'missing' };

export type DriveFileStore = {
  /** ファイルの中身。無ければ `missing`。 */
  read(): Promise<RemoteFile>;
  /** 中身を上書きする。無ければ `appDataFolder` に作る。 */
  write(text: string): Promise<void>;
  /** ファイルを消す。無ければ何もしない。 */
  remove(): Promise<void>;
  /**
   * 覚えているファイル id を忘れる。
   *
   * アカウントを切り替えると、別のアカウントのファイル id を持ち越す。忘れずに
   * 持ち越すと、切り替え先ではその id が見えず、ファイルが無いと読み違える。
   * サインインとサインアウトで呼ぶ。
   */
  forget(): void;
};

/**
 * 1ファイルの読み書き。ファイル名は固定で、`appDataFolder` の中に1つだけ置く。
 *
 * 見つけたファイルの id は覚えて使い回す(毎回一覧を引くと往復が増える)。消えた
 * ことを 404 で知ったら忘れて、次の読み書きで引き直す。
 */
export function createDriveFileStore(options: {
  fetch: DriveFetch;
  /** いまのアクセストークン。サインインしていなければ null。 */
  accessToken: () => Promise<string | null>;
}): DriveFileStore {
  let fileId: string | null = null;

  async function request(
    url: string,
    init: { method: string; headers?: Record<string, string>; body?: string },
  ): Promise<string> {
    const token = await options.accessToken();
    if (token === null) {
      throw new DriveError(401, 'サインインしていません');
    }
    const response = await options.fetch(url, {
      ...init,
      headers: { Accept: 'application/json', ...init.headers, Authorization: `Bearer ${token}` },
    });
    const body = await response.text();
    if (!response.ok) {
      throw new DriveError(response.status, `Drive が ${response.status} を返しました: ${body.slice(0, 200)}`);
    }
    return body;
  }

  /** `appDataFolder` にあるファイルの id。無ければ null。 */
  async function find(): Promise<string | null> {
    if (fileId !== null) return fileId;
    const query = encodeURIComponent(`name = '${DATA_FILE_NAME}' and trashed = false`);
    const fields = encodeURIComponent('files(id)');
    const body = await request(`${DRIVE_FILES}?spaces=appDataFolder&q=${query}&fields=${fields}`, {
      method: 'GET',
    });
    const found = JSON.parse(body) as { files?: { id?: unknown }[] };
    const id = found.files?.[0]?.id;
    fileId = typeof id === 'string' ? id : null;
    return fileId;
  }

  /**
   * ファイルの中身。404 なら null(その id のファイルはもう無い)。
   *
   * 404 を「無い」と読み違えないように、呼ぶ側は一覧を引き直してから決める。
   */
  async function readMedia(id: string): Promise<string | null> {
    try {
      return await request(`${DRIVE_FILES}/${id}?alt=media`, { method: 'GET' });
    } catch (error) {
      if (error instanceof DriveError && error.status === 404) return null;
      throw error;
    }
  }

  return {
    async read() {
      const id = await find();
      if (id === null) return { status: 'missing' };

      const text = await readMedia(id);
      if (text !== null) return { status: 'ok', text };

      // 覚えていた id が見えない(アカウントが変わった、ファイルが消えた)。
      // 一覧を引き直し、それでも無いときだけ「無い」と答える。ここで引き直さずに
      // missing を返すと、呼ぶ側は手元の空を新しいファイルとして書いてしまう。
      fileId = null;
      const found = await find();
      if (found === null) return { status: 'missing' };
      const retried = await readMedia(found);
      return retried === null ? { status: 'missing' } : { status: 'ok', text: retried };
    },

    async write(text) {
      const id = await find();
      if (id !== null) {
        await request(`${DRIVE_UPLOAD}/${id}?uploadType=media`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: text,
        });
        return;
      }

      // 初回は本文とメタデータを1回の multipart で送る。2回に分けると、途中で
      // 落ちたときに名前だけのファイルが残る。
      const boundary = `konban-${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`;
      const metadata = JSON.stringify({
        name: DATA_FILE_NAME,
        parents: ['appDataFolder'],
        mimeType: 'application/json',
      });
      const body = [
        `--${boundary}`,
        'Content-Type: application/json; charset=UTF-8',
        '',
        metadata,
        `--${boundary}`,
        'Content-Type: application/json',
        '',
        text,
        `--${boundary}--`,
        '',
      ].join('\r\n');
      const created = await request(
        `${DRIVE_UPLOAD}?uploadType=multipart&fields=${encodeURIComponent('id')}`,
        {
          method: 'POST',
          headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
          body,
        },
      );
      const createdId = (JSON.parse(created) as { id?: unknown }).id;
      if (typeof createdId !== 'string') {
        throw new Error('Drive が作ったファイルの id を返しませんでした');
      }
      fileId = createdId;
    },

    async remove() {
      const id = await find();
      if (id === null) return;
      try {
        await request(`${DRIVE_FILES}/${id}`, { method: 'DELETE' });
      } catch (error) {
        // 消えているなら目的は果たしている。
        if (!(error instanceof DriveError && error.status === 404)) throw error;
      }
      fileId = null;
    },

    forget() {
      fileId = null;
    },
  };
}
