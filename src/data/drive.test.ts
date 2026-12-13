import { describe, expect, it } from 'vitest';

import { DATA_FILE_NAME, DriveError, createDriveFileStore, type DriveFetch } from './drive';

const TOKEN = 'ya29.test-token';
const DOCUMENT = '{"version":1,"sections":{}}';
const NEXT_DOCUMENT = '{"version":1,"sections":{"profile":{}}}';

type Call = {
  url: string;
  init: { method: string; headers: Record<string, string>; body?: string };
};

/** 決めた順に返す取得の口。呼ばれた URL と init を覚える。 */
function recordingFetch(answers: { status?: number; body?: string }[]) {
  const calls: Call[] = [];
  const fetch: DriveFetch = async (url, init) => {
    calls.push({ url, init });
    const answer = answers.shift();
    if (answer === undefined) throw new Error(`想定していない取得: ${url}`);
    const status = answer.status ?? 200;
    return { ok: status >= 200 && status < 300, status, text: async () => answer.body ?? '' };
  };
  return { fetch, calls };
}

function store(fetch: DriveFetch, accessToken: () => Promise<string | null> = async () => TOKEN) {
  return createDriveFileStore({ fetch, accessToken });
}

describe('drive', () => {
  it('appDataFolder のファイルを探して中身を読む', async () => {
    const request = recordingFetch([
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { body: DOCUMENT },
    ]);

    const result = await store(request.fetch).read();

    expect(result).toEqual({ status: 'ok', text: DOCUMENT });

    const list = new URL(request.calls[0].url);
    expect(list.pathname).toBe('/drive/v3/files');
    expect(list.searchParams.get('spaces')).toBe('appDataFolder');
    expect(list.searchParams.get('q')).toBe(`name = '${DATA_FILE_NAME}' and trashed = false`);
    expect(list.searchParams.get('fields')).toBe('files(id)');
    expect(request.calls[0].init.method).toBe('GET');
    expect(request.calls[0].init.headers.Authorization).toBe(`Bearer ${TOKEN}`);

    const media = new URL(request.calls[1].url);
    expect(media.pathname).toBe('/drive/v3/files/file-1');
    expect(media.searchParams.get('alt')).toBe('media');
  });

  it('ファイルがまだ無ければ missing(失敗ではない)', async () => {
    const request = recordingFetch([{ body: JSON.stringify({ files: [] }) }]);

    expect(await store(request.fetch).read()).toEqual({ status: 'missing' });
    expect(request.calls).toHaveLength(1);
  });

  it('覚えていた id が見えないときは一覧を引き直し、そこで見つかったファイルを読む', async () => {
    // アカウントが変わると、覚えている id は切り替え先のトークンでは見えない。
    // ここで引き直さずに「ファイルが無い」と答えると、手元の空が新しいファイルとして
    // 書かれ、切り替え先のデータが消える。
    const request = recordingFetch([
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { body: DOCUMENT },
      { status: 404, body: '{"error":{"code":404}}' },
      { body: JSON.stringify({ files: [{ id: 'file-2' }] }) },
      { body: NEXT_DOCUMENT },
    ]);
    const drive = store(request.fetch);
    expect(await drive.read()).toEqual({ status: 'ok', text: DOCUMENT });

    expect(await drive.read()).toEqual({ status: 'ok', text: NEXT_DOCUMENT });

    expect(request.calls).toHaveLength(5);
    expect(new URL(request.calls[3].url).searchParams.get('q')).toContain(DATA_FILE_NAME);
    expect(new URL(request.calls[4].url).pathname).toBe('/drive/v3/files/file-2');
  });

  it('一覧にもファイルが無いときだけ missing', async () => {
    const request = recordingFetch([
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { body: DOCUMENT },
      { status: 404, body: '{"error":{"code":404}}' },
      { body: JSON.stringify({ files: [] }) },
    ]);
    const drive = store(request.fetch);
    await drive.read();

    expect(await drive.read()).toEqual({ status: 'missing' });
    expect(request.calls).toHaveLength(4);
  });

  it('忘れると次の読み出しで一覧から引き直す', async () => {
    const request = recordingFetch([
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { body: DOCUMENT },
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { body: DOCUMENT },
    ]);
    const drive = store(request.fetch);
    await drive.read();

    drive.forget();
    expect(await drive.read()).toEqual({ status: 'ok', text: DOCUMENT });
    expect(request.calls).toHaveLength(4);
    expect(new URL(request.calls[2].url).pathname).toBe('/drive/v3/files');
  });

  it('初回の書き込みは appDataFolder に multipart で作る', async () => {
    const request = recordingFetch([
      { body: JSON.stringify({ files: [] }) },
      { body: JSON.stringify({ id: 'file-1' }) },
    ]);

    await store(request.fetch).write(DOCUMENT);

    const create = request.calls[1];
    const url = new URL(create.url);
    expect(create.init.method).toBe('POST');
    expect(url.pathname).toBe('/upload/drive/v3/files');
    expect(url.searchParams.get('uploadType')).toBe('multipart');
    expect(url.searchParams.get('fields')).toBe('id');

    const contentType = create.init.headers['Content-Type'];
    const boundary = /^multipart\/related; boundary=(.+)$/.exec(contentType)?.[1];
    expect(boundary).toBeTruthy();

    // メタデータ(名前と置き場所)と本文が、1回の送信にどちらも入っている。
    expect(create.init.body).toContain(JSON.stringify({ name: DATA_FILE_NAME, parents: ['appDataFolder'], mimeType: 'application/json' }));
    expect(create.init.body).toContain(DOCUMENT);
    expect(create.init.body?.endsWith(`--${boundary}--\r\n`)).toBe(true);
  });

  it('2回目からは同じファイルを PATCH で上書きする', async () => {
    const request = recordingFetch([
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { body: DOCUMENT },
      { body: '{}' },
    ]);
    const drive = store(request.fetch);
    await drive.read();

    await drive.write(NEXT_DOCUMENT);

    expect(request.calls).toHaveLength(3);
    const update = request.calls[2];
    const url = new URL(update.url);
    expect(update.init.method).toBe('PATCH');
    expect(url.pathname).toBe('/upload/drive/v3/files/file-1');
    expect(url.searchParams.get('uploadType')).toBe('media');
    expect(update.init.headers['Content-Type']).toBe('application/json');
    expect(update.init.body).toBe(NEXT_DOCUMENT);
  });

  it('消す。既に無ければ何もしない', async () => {
    const request = recordingFetch([
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { status: 204, body: '' },
      { body: JSON.stringify({ files: [] }) },
    ]);
    const drive = store(request.fetch);

    await drive.remove();
    await drive.remove();

    expect(request.calls).toHaveLength(3);
    expect(request.calls[1].init.method).toBe('DELETE');
    expect(new URL(request.calls[1].url).pathname).toBe('/drive/v3/files/file-1');
  });

  it('消そうとしたファイルが既に無ければ、消せたものとして扱う', async () => {
    const request = recordingFetch([
      { body: JSON.stringify({ files: [{ id: 'file-1' }] }) },
      { status: 404, body: '{"error":{"code":404}}' },
    ]);

    await expect(store(request.fetch).remove()).resolves.toBeUndefined();
  });

  it('サインインしていなければ Drive を叩かず 401 を返す', async () => {
    const request = recordingFetch([]);

    const error = await store(request.fetch, async () => null)
      .read()
      .catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(DriveError);
    expect((error as DriveError).status).toBe(401);
    expect(request.calls).toHaveLength(0);
  });

  it('2xx 以外は DriveError で status と本文が分かる', async () => {
    const request = recordingFetch([{ status: 500, body: '{"error":"backendError"}' }]);

    const error = await store(request.fetch)
      .read()
      .catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(DriveError);
    expect((error as DriveError).status).toBe(500);
    expect((error as DriveError).message).toContain('backendError');
  });
});
