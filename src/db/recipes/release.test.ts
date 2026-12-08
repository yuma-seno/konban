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
// アップロードは R2 の代わりに同じプロセスの HTTP スタブが受ける。子プロセスを
// 同期で待つとこのプロセスのイベントループが止まってスタブが答えられないので、
// execFile を非同期で待つ。
const execFileAsync = promisify(execFile);
const repoRoot = new URL('../../..', import.meta.url).pathname;
const version = Number(
  readFileSync(new URL('./version.ts', import.meta.url), 'utf8').match(/RECIPES_DB_VERSION = (\d+)/)?.[1],
);
const MANIFEST_URL = 'https://pub-example.r2.dev/manifest.json';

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

/** R2 のオブジェクト PUT を受ける代役。受け取ったリクエストを順に残す。 */
async function startStub(status: number): Promise<{ requests: Recorded[]; endpoint: string }> {
  const requests: Recorded[] = [];
  const server = createServer((request, response) => {
    const chunks: Buffer[] = [];
    request.on('data', (chunk: Buffer) => chunks.push(chunk));
    request.on('end', () => {
      requests.push({
        method: request.method ?? '',
        url: request.url ?? '',
        authorization: String(request.headers.authorization ?? ''),
        contentType: String(request.headers['content-type'] ?? ''),
        body: Buffer.concat(chunks),
      });
      response.writeHead(status, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ success: status < 300, errors: [] }));
    });
  });
  servers.push(server);
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address() as AddressInfo;
  return { requests, endpoint: `http://127.0.0.1:${port}` };
}

afterEach(async () => {
  await Promise.all(
    servers.splice(0).map((server) => new Promise<void>((resolve) => server.close(() => resolve()))),
  );
});

async function builtRelease(): Promise<string> {
  const out = mkdtempSync(join(tmpdir(), 'recipes-release-'));
  const result = await run(['build', '--manifest-url', MANIFEST_URL, '--out', out]);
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

describe('recipes-release manifest-url', () => {
  it('アプリが読む manifest の URL を配信先として返す', async () => {
    const result = await run(['manifest-url', '--config', configFile(MANIFEST_URL)]);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim()).toBe(MANIFEST_URL);
  });

  it('公開 URL が入るまでは 2(未設定)で終わる', async () => {
    const result = await run(['manifest-url', '--config', configFile('')]);

    expect(result.status).toBe(2);
    expect(result.stderr).toContain('recipesManifestUrl');
  });

  it('設定はあるが壊れていれば、未設定と区別して 1 で終わる', async () => {
    const wrongFile = await run(['manifest-url', '--config', configFile('https://pub-example.r2.dev/other.json')]);
    expect(wrongFile.status).toBe(1);
    expect(wrongFile.stderr).toContain('manifest.json');

    const notHttps = await run(['manifest-url', '--config', configFile('http://pub-example.r2.dev/manifest.json')]);
    expect(notHttps.status).toBe(1);
    expect(notHttps.stderr).toContain('https');

    const noLiteral = await run(['manifest-url', '--config', versionFile(version)]);
    expect(noLiteral.status).toBe(1);
    expect(noLiteral.stderr).toContain('recipesManifestUrl');
  });
});

describe('recipes-release build', () => {
  it('recipes-<版>.db と manifest.json を書き、dbUrl は公開 URL の下を指す', async () => {
    const out = mkdtempSync(join(tmpdir(), 'recipes-release-'));
    const result = await run(['build', '--manifest-url', `${MANIFEST_URL}/`, '--out', out]);
    expect(result.status, result.stderr).toBe(0);

    const manifest = JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8'));
    expect(manifest).toEqual({
      version,
      dbUrl: `https://pub-example.r2.dev/recipes-${version}.db`,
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
    expect(result.stderr).toContain('manifest.json');
  });
});

describe('recipes-release upload', () => {
  it('db を先に、manifest を最後に、決まったキーで上げる', async () => {
    const out = await builtRelease();
    const stub = await startStub(200);

    const result = await run(['upload', '--dir', out, '--endpoint', stub.endpoint], {
      CLOUDFLARE_API_TOKEN: 'test-token',
      CLOUDFLARE_ACCOUNT_ID: 'test-account',
    });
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
      dbUrl: `https://pub-example.r2.dev/recipes-${version}.db`,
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
    const stub = await startStub(200);

    const result = await run(['upload', '--dir', out, '--endpoint', stub.endpoint], {
      CLOUDFLARE_API_TOKEN: 'test-token',
      CLOUDFLARE_ACCOUNT_ID: 'test-account',
    });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('version と dbUrl');
    expect(stub.requests).toEqual([]);
  });

  it('R2 が拒否したら落ちて、状態コードを出す', async () => {
    const out = await builtRelease();
    const stub = await startStub(403);

    const result = await run(['upload', '--dir', out, '--endpoint', stub.endpoint], {
      CLOUDFLARE_API_TOKEN: 'test-token',
      CLOUDFLARE_ACCOUNT_ID: 'test-account',
    });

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
 * CD の入口(scripts/recipes-cd.sh)の分岐。
 *
 * deploy のチェックアウトは深さ 1 で前のコミットが無く、このセッションのシェルは
 * git の書き換えを受け付けないので、git だけを差し替える。差し替えた git が返すのは
 * deploy で本物が返すのと同じ形(変更されたパスの一覧と、前のコミットの version.ts)
 * だけなので、確かめているのは「どの条件で何をするか」であって git の挙動ではない。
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
      // 前のコミットはある(add されていたら深くしない)。
      '  rev-parse) exit 0 ;;',
      '  diff) printf "%s" "$FAKE_CHANGED" ;;',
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

async function runCd(
  manifestUrl: string,
  changed: string,
  previousVersion: number,
  args: string[] = [],
): Promise<RunResult> {
  const dir = cdWorkspace(manifestUrl);
  const bin = fakeGit(dir, changed, previousVersion);
  try {
    const { stdout, stderr } = await execFileAsync('bash', ['scripts/recipes-cd.sh', ...args], {
      cwd: dir,
      encoding: 'utf8',
      env: {
        ...process.env,
        PATH: `${bin}:${process.env.PATH ?? ''}`,
        FAKE_CHANGED: changed,
        FAKE_PREVIOUS_VERSION: String(previousVersion),
        RUNNER_TEMP: dir,
        CLOUDFLARE_API_TOKEN: '',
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

describe('recipes-cd.sh', () => {
  it('recipes/ が変わっていない push では何もしない', async () => {
    const result = await runCd(MANIFEST_URL, '', version);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain('recipes/ に変更が無い');
  });

  it('recipes/ が変わって版がそのままなら失敗する', async () => {
    const result = await runCd(MANIFEST_URL, 'recipes/carbonara.yaml', version);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('版が上がっていません');
  });

  it('版が上がっていても配信先が未設定なら、notice を出して飛ばす', async () => {
    const result = await runCd('', 'recipes/carbonara.yaml', version - 1);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain('配信先が未設定');
  });

  it('配信先の設定が壊れていたら、飛ばさずに失敗する', async () => {
    // 未設定(2)ではなく 1 なので、notice で飛ばさずジョブを落とす。
    const result = await runCd('https://pub-example.r2.dev/wrong.json', 'recipes/carbonara.yaml', version - 1);

    expect(result.status).toBe(1);
    expect(result.stdout).not.toContain('配信先が未設定');
  });

  it('--republish は変更も版の比較も見ずに、いまの版を上げ直そうとする', async () => {
    // 配信先は未設定なので、上げ直しの手前で止まる(ここでは git を一度も呼ばない)。
    const result = await runCd('', '', version, ['--republish']);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain('いまの版をそのまま上げ直します');
    expect(result.stdout).toContain('配信先が未設定');
  });
});
