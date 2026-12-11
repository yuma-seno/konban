import { execFile } from 'node:child_process';
import {
  chmodSync,
  copyFileSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createServer, type Server } from 'node:http';
import { type AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { promisify } from 'node:util';

import { afterEach, describe, expect, it } from 'vitest';

// 配信スクリプトは CLI(node scripts/recipes-release.mjs)として確かめる。
// validate-recipes.mjs と同じく、デプロイが呼ぶ入口をそのまま通す。
// Cloudflare API は同じプロセスの HTTP スタブが受ける。子プロセスを同期で待つと
// このプロセスのイベントループが止まってスタブが答えられないので、execFile を
// 非同期で待つ。
const execFileAsync = promisify(execFile);
const repoRoot = new URL('../../..', import.meta.url).pathname;
const version = Number(
  readFileSync(new URL('./version.ts', import.meta.url), 'utf8').match(/RECIPES_DB_VERSION = (\d+)/)?.[1],
);
const MANIFEST_URL = 'https://pub-test.r2.dev/manifest.json';
const MANAGED_PATH = '/client/v4/accounts/test-account/r2/buckets/konban-recipes/domains/managed';
const BUCKETS_PATH = '/client/v4/accounts/test-account/r2/buckets';
const CREDENTIALS = { CLOUDFLARE_API_TOKEN: 'test-token', CLOUDFLARE_ACCOUNT_ID: 'test-account' };

type RunResult = { status: number; stdout: string; stderr: string };

async function run(args: string[], env: Record<string, string> = {}): Promise<RunResult> {
  try {
    const { stdout, stderr } = await execFileAsync(
      process.execPath,
      ['scripts/recipes-release.mjs', ...args],
      { cwd: repoRoot, encoding: 'utf8', env: { ...process.env, ...env } },
    );
    return { status: 0, stdout, stderr };
  } catch (error) {
    const thrown = error as { code?: number; stdout?: string; stderr?: string };
    return {
      status: thrown.code ?? 1,
      stdout: String(thrown.stdout ?? ''),
      stderr: String(thrown.stderr ?? ''),
    };
  }
}

/** 版が書かれた version.ts を一時ディレクトリに置く。前のコミットの版の代わり。 */
function versionFile(value: number): string {
  const path = join(mkdtempSync(join(tmpdir(), 'recipes-version-')), 'version.ts');
  writeFileSync(path, `/** 手で書く正。 */\nexport const RECIPES_DB_VERSION = ${value};\n`);
  return path;
}

/** 配信先だけを変えた src/config.ts。型の行を先に置いて、本物と同じ形にする。 */
function configSource(manifestUrl: string): string {
  return [
    'export type AppConfig = {',
    '  recipesManifestUrl: string;',
    '};',
    '',
    'export const appConfig: AppConfig = {',
    `  recipesManifestUrl: '${manifestUrl}',`,
    '};',
    '',
  ].join('\n');
}

function configFile(manifestUrl: string): string {
  const path = join(mkdtempSync(join(tmpdir(), 'recipes-config-')), 'config.ts');
  writeFileSync(path, configSource(manifestUrl));
  return path;
}

const servers: Server[] = [];

type Recorded = {
  method: string;
  url: string;
  authorization: string;
  contentType: string;
  body: Buffer;
};

type StubOptions = {
  domain?: string;
  enabled?: boolean;
  /** managed domain の GET/PUT をこの状態コードで失敗させる(バケットはある前提)。 */
  managedStatus?: number;
  /** オブジェクトの PUT の状態コード。 */
  uploadStatus?: number;
  /** バケットが無い状態から始める。作成(POST)が通れば以後は見えるようになる。 */
  bucketMissing?: boolean;
  /** バケット作成(POST)の状態コード。省略すると作れたことにする。 */
  createStatus?: number;
  /** バケット作成(POST)の応答。 */
  createBody?: unknown;
};

type Stub = {
  requests: Recorded[];
  endpoint: string;
  /** スタブが持っている状態。PUT で有効になったか、POST でバケットが生えたかを見る。 */
  state: { enabled: boolean; bucketExists: boolean };
};

/**
 * Cloudflare API の代役。バケットの作成(POST)、公開ドメイン(GET/PUT)、
 * オブジェクトの PUT を受ける。受け取ったリクエストを順に残す。
 */
async function startStub(options: StubOptions = {}): Promise<Stub> {
  const domain = options.domain ?? 'pub-test.r2.dev';
  const state = { enabled: options.enabled ?? true, bucketExists: options.bucketMissing !== true };
  const requests: Recorded[] = [];
  const server = createServer((request, response) => {
    const chunks: Buffer[] = [];
    request.on('data', (chunk: Buffer) => chunks.push(chunk));
    request.on('end', () => {
      const url = request.url ?? '';
      requests.push({
        method: request.method ?? '',
        url,
        authorization: String(request.headers.authorization ?? ''),
        contentType: String(request.headers['content-type'] ?? ''),
        body: Buffer.concat(chunks),
      });

      const send = (status: number, payload: unknown) => {
        response.writeHead(status, { 'content-type': 'application/json' });
        response.end(JSON.stringify(payload));
      };

      if (url === BUCKETS_PATH && request.method === 'POST') {
        const status = options.createStatus ?? 200;
        // 2xx は作れた、409 は既にあった。どちらも以後はバケットが見える。
        if (status < 300 || status === 409) {
          state.bucketExists = true;
        }
        send(status, options.createBody ?? { success: true, errors: [], result: { name: 'konban-recipes' } });
        return;
      }

      if (url === MANAGED_PATH) {
        if (!state.bucketExists) {
          send(404, { success: false, errors: [{ code: 10006, message: 'The specified bucket does not exist' }] });
          return;
        }
        if (options.managedStatus !== undefined) {
          send(options.managedStatus, { success: false, errors: [{ code: 10000, message: 'denied' }] });
          return;
        }
        if (request.method === 'PUT') {
          state.enabled = true;
        }
        send(200, { success: true, errors: [], result: { domain, enabled: state.enabled } });
        return;
      }

      const status = options.uploadStatus ?? 200;
      send(status, { success: status < 300, errors: [] });
    });
  });
  servers.push(server);
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address() as AddressInfo;
  return { requests, endpoint: `http://127.0.0.1:${port}`, state };
}

afterEach(async () => {
  await Promise.all(
    servers.splice(0).map((server) => new Promise<void>((resolve) => server.close(() => resolve()))),
  );
});

async function builtRelease(baseUrl = 'https://pub-test.r2.dev'): Promise<string> {
  const out = mkdtempSync(join(tmpdir(), 'recipes-release-'));
  const result = await run(['build', '--base-url', baseUrl, '--out', out]);
  expect(result.status, result.stderr).toBe(0);
  return out;
}

describe('recipes-release check-version', () => {
  it('版が上がっていなければ落ちて、手で上げるよう促す', async () => {
    const result = await run(['check-version', '--previous-version-file', versionFile(version)]);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('RECIPES_DB_VERSION');
    expect(result.stderr).toContain('版が上がっていません');
  });

  it('版が上がっていれば通る', async () => {
    const result = await run(['check-version', '--previous-version-file', versionFile(version - 1)]);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain(String(version));
  });
});

describe('recipes-release base-url', () => {
  it('バケットの公開ドメインを配信先にして、設定すべき URL を notice に出す', async () => {
    const stub = await startStub();
    const result = await run(
      ['base-url', '--config', configFile(''), '--endpoint', stub.endpoint],
      CREDENTIALS,
    );

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim()).toBe('https://pub-test.r2.dev');
    expect(result.stderr).toContain('::notice');
    expect(result.stderr).toContain('https://pub-test.r2.dev/manifest.json');
    expect(stub.requests.map((request) => `${request.method} ${request.url}`)).toEqual([
      `GET ${MANAGED_PATH}`,
    ]);
    expect(stub.requests[0].authorization).toBe('Bearer test-token');
  });

  it('公開が無効なら有効にしてから使う', async () => {
    const stub = await startStub({ enabled: false });
    const result = await run(
      ['base-url', '--config', configFile('https://pub-test.r2.dev/manifest.json'), '--endpoint', stub.endpoint],
      CREDENTIALS,
    );

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim()).toBe('https://pub-test.r2.dev');
    expect(stub.requests.map((request) => request.method)).toEqual(['GET', 'PUT']);
    expect(JSON.parse(stub.requests[1].body.toString('utf8'))).toEqual({ enabled: true });
    expect(stub.state.enabled).toBe(true);
  });

  it('設定済みで R2 のドメインと一致すれば、そのまま使う', async () => {
    const stub = await startStub();
    const result = await run(['base-url', '--config', configFile(MANIFEST_URL), '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim()).toBe('https://pub-test.r2.dev');
    expect(result.stderr).not.toContain('::notice');
  });

  it('設定済みで食い違えば、配信せずに落ちる', async () => {
    const stub = await startStub();
    const result = await run(
      ['base-url', '--config', configFile('https://pub-other.r2.dev/manifest.json'), '--endpoint', stub.endpoint],
      CREDENTIALS,
    );

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('pub-other.r2.dev');
    expect(result.stderr).toContain('pub-test.r2.dev');
  });

  it('403 はトークンの権限を名指しする', async () => {
    const stub = await startStub({ managedStatus: 403 });
    const result = await run(['base-url', '--config', configFile(''), '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('R2:Edit');
    expect(result.stderr).toContain('Public Development URL');
  });

  it('バケットが無ければ作ってから公開ドメインを読み直す', async () => {
    const stub = await startStub({ bucketMissing: true });
    const result = await run(['base-url', '--config', configFile(''), '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim()).toBe('https://pub-test.r2.dev');
    expect(stub.requests.map((request) => `${request.method} ${request.url}`)).toEqual([
      `GET ${MANAGED_PATH}`,
      `POST ${BUCKETS_PATH}`,
      `GET ${MANAGED_PATH}`,
    ]);
    expect(stub.requests[1].authorization).toBe('Bearer test-token');
    expect(JSON.parse(stub.requests[1].body.toString('utf8'))).toEqual({
      name: 'konban-recipes',
      // 場所は最初の作成でしか効かないので、作成のリクエストに載っていること自体を見る。
      locationHint: 'apac',
    });
    expect(stub.state.bucketExists).toBe(true);
  });

  it('作成が「既にある」を返しても、読み直して通ればそのまま続ける', async () => {
    // バケットは既にあるのに managed domain の GET が 404 を返した、という食い違い。
    // 作成 API の応答の形は実機で未確認なので、判定は読み直しの側に置いてある。
    const stub = await startStub({
      bucketMissing: true,
      createStatus: 409,
      createBody: {
        success: false,
        errors: [{ code: 10004, message: 'The bucket you tried to create already exists' }],
      },
    });
    const result = await run(['base-url', '--config', configFile(''), '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim()).toBe('https://pub-test.r2.dev');
    expect(stub.requests.map((request) => `${request.method} ${request.url}`)).toEqual([
      `GET ${MANAGED_PATH}`,
      `POST ${BUCKETS_PATH}`,
      `GET ${MANAGED_PATH}`,
    ]);
  });

  it('バケット作成が 403 なら、トークンの権限を名指しして落ちる', async () => {
    const stub = await startStub({
      bucketMissing: true,
      createStatus: 403,
      createBody: { success: false, errors: [{ code: 10000, message: 'denied' }] },
    });
    const result = await run(['base-url', '--config', configFile(''), '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('R2:Edit');
    expect(result.stderr).toContain('Create bucket');
    // 権限が無いまま読み直しても同じ 403 なので、作成で止める。
    expect(stub.requests.map((request) => request.method)).toEqual(['GET', 'POST']);
  });

  it('作ったのにまだ 404 なら、作成 API の応答を添えて落ちる', async () => {
    const stub = await startStub({ managedStatus: 404 });
    const result = await run(['base-url', '--config', configFile(''), '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('konban-recipes');
    expect(result.stderr).toContain('まだ見つかりません');
    expect(result.stderr).toContain('作成 API の応答');
  });

  it('トークンが無ければ、何を入れればよいかを言って落ちる', async () => {
    const stub = await startStub();
    const result = await run(['base-url', '--config', configFile(''), '--endpoint', stub.endpoint], {
      CLOUDFLARE_API_TOKEN: '',
      CLOUDFLARE_ACCOUNT_ID: 'test-account',
    });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('CLOUDFLARE_API_TOKEN');
    expect(stub.requests).toEqual([]);
  });
});

describe('recipes-release build', () => {
  it('recipes-<版>.db と manifest.json を書き、dbUrl は配信先の下を指す', async () => {
    const out = mkdtempSync(join(tmpdir(), 'recipes-release-'));
    const result = await run(['build', '--base-url', 'https://pub-test.r2.dev/', '--out', out]);
    expect(result.status, result.stderr).toBe(0);

    const manifest = JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8'));
    expect(manifest).toEqual({
      version,
      dbUrl: `https://pub-test.r2.dev/recipes-${version}.db`,
    });

    const db = new DatabaseSync(join(out, `recipes-${version}.db`), { readOnly: true });
    try {
      expect(Number(db.prepare('PRAGMA user_version').get()?.user_version)).toBe(version);
    } finally {
      db.close();
    }
  });

  it('配信先が無ければ落ちる', async () => {
    const result = await run(['build', '--out', mkdtempSync(join(tmpdir(), 'recipes-release-'))]);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('配信先');
  });
});

describe('recipes-release upload', () => {
  it('db を先に、manifest を最後に、決まったキーで上げる', async () => {
    const out = await builtRelease();
    const stub = await startStub();

    const result = await run(['upload', '--dir', out, '--endpoint', stub.endpoint], CREDENTIALS);
    expect(result.status, result.stderr).toBe(0);

    expect(stub.requests.map((request) => request.url)).toEqual([
      `/client/v4/accounts/test-account/r2/buckets/konban-recipes/objects/recipes-${version}.db`,
      '/client/v4/accounts/test-account/r2/buckets/konban-recipes/objects/manifest.json',
    ]);
    for (const request of stub.requests) {
      expect(request.method).toBe('PUT');
      expect(request.authorization).toBe('Bearer test-token');
    }
    expect(stub.requests[1].contentType).toBe('application/json');
    expect(JSON.parse(stub.requests[1].body.toString('utf8'))).toEqual({
      version,
      dbUrl: `https://pub-test.r2.dev/recipes-${version}.db`,
    });
    expect(stub.requests[0].body.length).toBe(statSync(join(out, `recipes-${version}.db`)).size);
  });

  it('配信物の形が違えば、上げずに落ちる', async () => {
    const out = await builtRelease();
    const manifestPath = join(out, 'manifest.json');
    writeFileSync(
      manifestPath,
      JSON.stringify({ ...JSON.parse(readFileSync(manifestPath, 'utf8')), extra: true }),
    );
    const stub = await startStub();

    const result = await run(['upload', '--dir', out, '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('version と dbUrl');
    expect(stub.requests).toEqual([]);
  });

  it('R2 が拒否したら落ちて、状態コードを出す', async () => {
    const out = await builtRelease();
    const stub = await startStub({ uploadStatus: 403 });

    const result = await run(['upload', '--dir', out, '--endpoint', stub.endpoint], CREDENTIALS);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('403');
  });

  it('トークンが無ければ、何を入れればよいかを言って落ちる', async () => {
    const out = await builtRelease();

    const result = await run(['upload', '--dir', out], {
      CLOUDFLARE_API_TOKEN: '',
      CLOUDFLARE_ACCOUNT_ID: 'test-account',
    });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('CLOUDFLARE_API_TOKEN');
  });
});

/**
 * CD の入口(scripts/recipes-cd.sh)。
 *
 * deploy のチェックアウトは深さ 1 で前のコミットが無く、このセッションのシェルは
 * git の書き換えを受け付けないので、git だけを差し替える。差し替えた git が返すのは
 * deploy で本物が返すのと同じ形(変更されたパスの一覧と、前のコミットの version.ts)
 * だけなので、確かめているのは「どの条件で何をするか」であって git の挙動ではない。
 *
 * diff は「指定された 2 点」でだけ変更ありを返す(FAKE_CHANGED_RANGE)。gate がどの
 * コミットを比べたかは、これで外から決められる。
 */
function fakeGit(dir: string, changed: string, previousVersion: number): string {
  const bin = join(dir, 'bin');
  mkdirSync(bin, { recursive: true });
  const shim = join(bin, 'git');
  writeFileSync(
    shim,
    [
      '#!/bin/sh',
      'case "$1" in',
      // rev-parse: HEAD はチェックアウトしたコミット、それ以外は自分自身。
      '  rev-parse) if [ "$2" = "HEAD" ]; then echo "$FAKE_HEAD"; else echo "$2"; fi ;;',
      // cat-file は「そのコミットが手元にあるか」。ここでは全部あることにする。
      '  cat-file) exit 0 ;;',
      '  fetch) exit 0 ;;',
      '  diff) [ "$3 $4" = "$FAKE_CHANGED_RANGE" ] && printf "%s" "$FAKE_CHANGED"; exit 0 ;;',
      '  show) printf "export const RECIPES_DB_VERSION = %s;\\n" "$FAKE_PREVIOUS_VERSION" ;;',
      '  *) echo "unexpected git: $*" >&2; exit 1 ;;',
      'esac',
      '',
    ].join('\n'),
  );
  chmodSync(shim, 0o755);
  return bin;
}

/** スクリプトが読むものだけを置いた作業ディレクトリ(スクリプト自身の相対パスに合わせる)。 */
function cdWorkspace(manifestUrl: string): string {
  const dir = mkdtempSync(join(tmpdir(), 'recipes-cd-'));
  cpSync(join(repoRoot, 'scripts'), join(dir, 'scripts'), { recursive: true });
  mkdirSync(join(dir, 'src'), { recursive: true });
  writeFileSync(join(dir, 'src', 'config.ts'), configSource(manifestUrl));
  mkdirSync(join(dir, 'assets', 'db'), { recursive: true });
  copyFileSync(join(repoRoot, 'assets', 'db', 'recipes.db'), join(dir, 'assets', 'db', 'recipes.db'));
  return dir;
}

async function runCdIn(dir: string, args: string[] = [], env: Record<string, string> = {}): Promise<RunResult> {
  try {
    const { stdout, stderr } = await execFileAsync('bash', ['scripts/recipes-cd.sh', ...args], {
      cwd: dir,
      encoding: 'utf8',
      env: {
        ...process.env,
        PATH: `${join(dir, 'bin')}:${process.env.PATH ?? ''}`,
        RUNNER_TEMP: dir,
        // ここでは Cloudflare を叩かない(叩く経路はスタブを見るテストが持つ)。
        CLOUDFLARE_API_TOKEN: '',
        CLOUDFLARE_ACCOUNT_ID: '',
        // gate の比較対象。CI の外でも同じ条件で走らせるため、run の環境変数は消す
        // (GITHUB_SHA が残っていると、その run のコミットを比べてしまう)。
        GITHUB_SHA: '',
        ATOMATON_PUSH_BEFORE: '',
        ATOMATON_PUSH_AFTER: '',
        FAKE_HEAD: '60cd742aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        FAKE_CHANGED_RANGE: 'HEAD^ HEAD',
        ...env,
      },
    });
    return { status: 0, stdout, stderr };
  } catch (error) {
    const thrown = error as { code?: number; stdout?: string; stderr?: string };
    return {
      status: thrown.code ?? 1,
      stdout: String(thrown.stdout ?? ''),
      stderr: String(thrown.stderr ?? ''),
    };
  }
}

async function runCd(
  manifestUrl: string,
  changed: string,
  previousVersion: number,
  args: string[] = [],
): Promise<RunResult> {
  const dir = cdWorkspace(manifestUrl);
  fakeGit(dir, changed, previousVersion);
  return runCdIn(dir, args, {
    FAKE_CHANGED: changed,
    FAKE_PREVIOUS_VERSION: String(previousVersion),
  });
}

/** CD のテスト用に node を差し替える。manifest-url と base-url にだけ答え、呼び出しを残す。 */
function fakeNode(dir: string): string {
  const calls = join(dir, 'calls.txt');
  const node = join(dir, 'bin', 'node');
  writeFileSync(
    node,
    [
      '#!/bin/sh',
      `echo "$*" >> "${calls}"`,
      'case "$2" in',
      '  manifest-url) printf "%s" "$FAKE_MANIFEST_URL" ;;',
      '  base-url) echo "https://pub-test.r2.dev" ;;',
      'esac',
      'exit 0',
      '',
    ].join('\n'),
  );
  chmodSync(node, 0o755);
  return calls;
}

describe('recipes-cd.sh', () => {
  it('配信先が設定済みで recipes/ も変わっていない push では何もしない', async () => {
    const result = await runCd(MANIFEST_URL, '', version);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain('recipes/ に変更が無い');
    expect(result.stdout).not.toContain('初回の配信');
  });

  it('配信先が未設定なら、recipes/ に変更が無くても初回の配信へ進む', async () => {
    const result = await runCd('', '', version);

    // 資格情報は無いので配信先を取るところで止まるが、変更が無いとは言わない。
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('初回の配信');
    expect(result.stdout).not.toContain('recipes/ に変更が無い');
    expect(result.stderr).toContain('CLOUDFLARE_API_TOKEN');
  });

  it('recipes/ が変わって版がそのままなら失敗する', async () => {
    const result = await runCd(MANIFEST_URL, 'recipes/carbonara.yaml', version);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('版が上がっていません');
  });

  // deploy のジョブは宣言順に 1 つずつ走り、チェックアウトはジョブが始まった時点の
  // ブランチ先端を取る。先のジョブがビルドしている間に main が進むと、後続のジョブの
  // HEAD は配るコミットではなくなる(run 48813336776)。gate はそこを見てはいけない。
  it('チェックアウトが進んでいても、この run が配るコミットで recipes/ の変更を見る', async () => {
    const dir = cdWorkspace(MANIFEST_URL);
    fakeGit(dir, 'recipes/carbonara.yaml', version - 1);
    const after = '7538f29bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';

    const result = await runCdIn(dir, [], {
      FAKE_CHANGED: 'recipes/carbonara.yaml',
      FAKE_PREVIOUS_VERSION: String(version - 1),
      FAKE_MANIFEST_URL: MANIFEST_URL,
      // スタブは HEAD^ HEAD では「変更なし」を返す。配る 2 点でだけ変更あり。
      FAKE_CHANGED_RANGE: `${after}^ ${after}`,
      FAKE_HEAD: '60cd742aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      GITHUB_SHA: after,
    });

    // gate は通る。資格情報が無いので、その先の配信先の解決で止まる。
    expect(result.status).toBe(1);
    expect(result.stdout).not.toContain('recipes/ に変更が無い');
    expect(result.stdout).toContain('配るコミットは 7538f29');
    expect(result.stderr).toContain('CLOUDFLARE_API_TOKEN');
  });

  it('シークレットが無ければ、配信先を取る時点で落ちる', async () => {
    const result = await runCd(MANIFEST_URL, 'recipes/carbonara.yaml', version - 1);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('CLOUDFLARE_API_TOKEN');
  });

  it('--republish は変更も版の比較も見ずに、配信先の解決まで進む', async () => {
    const result = await runCd(MANIFEST_URL, '', version, ['--republish']);

    expect(result.stdout).toContain('いまの版をそのまま上げ直します');
    expect(result.stderr).toContain('CLOUDFLARE_API_TOKEN');
  });

  it('解決した配信先を build と upload に渡す', async () => {
    // 呼び出しの並びだけを見るテストなので、node を差し替える(スクリプトの中身は
    // 上のテストが見ている)。
    const dir = cdWorkspace(MANIFEST_URL);
    fakeGit(dir, 'recipes/carbonara.yaml', version - 1);
    const calls = fakeNode(dir);

    const result = await runCdIn(dir, [], {
      FAKE_CHANGED: 'recipes/carbonara.yaml',
      FAKE_PREVIOUS_VERSION: String(version - 1),
      FAKE_MANIFEST_URL: MANIFEST_URL,
    });
    expect(result.status, result.stderr).toBe(0);

    const lines = readFileSync(calls, 'utf8').trim().split('\n');
    expect(lines[0]).toBe('scripts/recipes-release.mjs manifest-url');
    expect(lines[1]).toMatch(
      /^scripts\/recipes-release\.mjs check-version --previous-version-file .*recipes-version\.previous\.ts$/,
    );
    expect(lines.slice(2)).toEqual([
      'scripts/recipes-release.mjs base-url',
      'scripts/recipes-release.mjs build --base-url https://pub-test.r2.dev',
      'scripts/recipes-release.mjs upload',
    ]);
  });

  it('配信先が未設定なら、変更も版の比較も見ずに build と upload まで進む', async () => {
    const dir = cdWorkspace('');
    fakeGit(dir, '', version);
    const calls = fakeNode(dir);

    const result = await runCdIn(dir, [], {
      FAKE_CHANGED: '',
      FAKE_PREVIOUS_VERSION: String(version),
      FAKE_MANIFEST_URL: '',
    });
    expect(result.status, result.stderr).toBe(0);

    // gate(check-version と git の diff)が無いこと自体が、確認を飛ばした証拠。
    expect(readFileSync(calls, 'utf8').trim().split('\n')).toEqual([
      'scripts/recipes-release.mjs manifest-url',
      'scripts/recipes-release.mjs base-url',
      'scripts/recipes-release.mjs build --base-url https://pub-test.r2.dev',
      'scripts/recipes-release.mjs upload',
    ]);
  });
});
