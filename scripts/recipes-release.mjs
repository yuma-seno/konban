// レシピ配信の配信物を作り、Cloudflare R2 へ上げる。
//
// `scripts/recipes-cd.sh` から呼ばれる(呼び出し元は .github/atomaton/config.yaml の
// `deploy.on_merge`)。トークンが無くても `check-version` と `build` は動くので、
// 実アップロードの代わりに配信物の形(ファイルの存在・manifest のキー・dbUrl)を
// ここまでで確かめられる。
//
// 終了コード: 0 成功、1 失敗、2(`manifest-url` だけ)配信先が未設定。
//
// 版の正は src/db/recipes/version.ts。ただ「いま配るものの版」は生成された db の
// `PRAGMA user_version` を見る。両者が一致することは src/db/schema.test.ts が見張って
// いるので、ここでは「実際に配るファイル」の側を見て、版を埋め損ねた db を上げない。
import { Buffer } from 'node:buffer';
import { closeSync, copyFileSync, mkdirSync, openSync, readFileSync, readSync, statSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const builtDbPath = join(root, 'assets', 'db', 'recipes.db');
const configPath = join(root, 'src', 'config.ts');
const MANIFEST_NAME = 'manifest.json';
const DEFAULT_BUCKET = 'konban-recipes';
const DEFAULT_ENDPOINT = 'https://api.cloudflare.com';
const DEFAULT_OUT = 'build/recipes-release';

// 終了コード。`manifest-url` は「配信先が未設定」と「設定はあるが壊れている」を
// 分けて返す。呼び出し側(scripts/recipes-cd.sh)は前者だけ飛ばし、後者で落ちる。
const EXIT_FAILED = 1;
const EXIT_UNCONFIGURED = 2;

function fail(message, code = EXIT_FAILED) {
  console.error(message);
  process.exit(code);
}

/** 生成されたレシピDBの版。無ければ「先に生成しろ」と言って落ちる。 */
function readBuiltVersion() {
  let db;
  try {
    db = new DatabaseSync(builtDbPath, { readOnly: true });
  } catch {
    fail('assets/db/recipes.db を開けません。先に npm run db:recipes を走らせてください');
  }
  try {
    const version = Number(db.prepare('PRAGMA user_version').get()?.user_version);
    if (!Number.isInteger(version) || version < 1) {
      fail('assets/db/recipes.db の PRAGMA user_version が読めません');
    }
    return version;
  } finally {
    db.close();
  }
}

/** version.ts のテキストから版を読む。前のコミットの版と比べるのに使う。 */
function readVersionSource(path) {
  let source;
  try {
    source = readFileSync(path, 'utf8');
  } catch {
    fail(`${path} が読めません`);
  }
  const match = source.match(/RECIPES_DB_VERSION = (\d+)/);
  if (!match) {
    fail(`${path} の RECIPES_DB_VERSION が読めません`);
  }
  return Number(match[1]);
}

/**
 * アプリが読む `manifest.json` の URL(配信先)。
 *
 * CD と端末で同じ 1 か所から決めたいので、`src/config.ts` の `recipesManifestUrl` を
 * 読む。TS を評価せずに 1 行のリテラルだけを見る。
 */
function readManifestUrl(path) {
  let source;
  try {
    source = readFileSync(path, 'utf8');
  } catch {
    fail(`${path} が読めません`);
  }
  const match = source.match(/recipesManifestUrl:\s*(['"])([^'"]*)\1/);
  if (!match) {
    fail(`${path} の recipesManifestUrl が読めません(文字列リテラルで書いてください)`);
  }
  return match[2].trim();
}

/** `.../manifest.json` の URL から、配信物を置くディレクトリの URL を作る。 */
function baseUrlFromManifest(manifestUrl) {
  const trimmed = (manifestUrl ?? '').trim().replace(/\/+$/, '');
  if (!trimmed.endsWith(`/${MANIFEST_NAME}`)) {
    fail(`manifest の URL は .../${MANIFEST_NAME} を指している必要があります(いま: ${manifestUrl})`);
  }
  const base = trimmed.slice(0, -`/${MANIFEST_NAME}`.length);
  let url;
  try {
    url = new URL(base);
  } catch {
    fail(`manifest の URL が URL として読めません: ${manifestUrl}`);
  }
  if (url.protocol !== 'https:') {
    fail(`manifest の URL は https にしてください: ${manifestUrl}`);
  }
  return base;
}

/** `recipes-<版>.db` が SQLite で、manifest と同じ版を持っているか。 */
function dbProblems(dbPath, version) {
  const problems = [];
  const header = Buffer.alloc(16);
  const fd = openSync(dbPath, 'r');
  try {
    readSync(fd, header, 0, 16, 0);
  } finally {
    closeSync(fd);
  }
  if (header.toString('latin1') !== 'SQLite format 3\u0000') {
    problems.push(`${basename(dbPath)} が SQLite ファイルではありません`);
    return problems;
  }
  const db = new DatabaseSync(dbPath, { readOnly: true });
  try {
    const actual = Number(db.prepare('PRAGMA user_version').get()?.user_version);
    if (actual !== version) {
      problems.push(
        `${basename(dbPath)} の PRAGMA user_version が ${actual} で、manifest.version の ${version} と違います`,
      );
    }
  } finally {
    db.close();
  }
  return problems;
}

/**
 * 配信物の形を確かめる。
 *
 * `build` が書いた直後と `upload` が上げる直前の両方がここを通るので、スタブで
 * 確かめた形と実際に上げるものが同じになる。`baseUrl` を渡すと dbUrl が公開 URL と
 * 一致するかまで見る(渡さないときはファイル名まで)。
 */
function verifyRelease(dir, baseUrl) {
  const manifestPath = join(dir, MANIFEST_NAME);
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  } catch (error) {
    fail(`${manifestPath} が manifest.json として読めません: ${error.message}`);
  }

  const keys = Object.keys(manifest).sort();
  if (keys.join(',') !== 'dbUrl,version') {
    fail(`${MANIFEST_NAME} のキーは version と dbUrl だけにしてください(いま: ${keys.join(', ') || 'なし'})`);
  }
  const version = manifest.version;
  if (!Number.isInteger(version) || version < 1) {
    fail(`manifest.version は 1 以上の整数にしてください(いま: ${JSON.stringify(version)})`);
  }

  const problems = [];
  const dbName = `recipes-${version}.db`;
  const dbPath = join(dir, dbName);
  let dbSize = -1;
  try {
    dbSize = statSync(dbPath).size;
  } catch {
    problems.push(`${dbPath} がありません`);
  }
  if (dbSize === 0) {
    problems.push(`${dbName} が空です`);
  }
  if (dbSize > 0) {
    problems.push(...dbProblems(dbPath, version));
  }

  const dbUrl = manifest.dbUrl;
  if (typeof dbUrl !== 'string' || dbUrl === '') {
    problems.push('manifest.dbUrl が空です');
  } else {
    if (dbUrl.split('/').pop() !== dbName) {
      problems.push(`manifest.dbUrl のファイル名が ${dbName} ではありません(${dbUrl})`);
    }
    try {
      new URL(dbUrl);
    } catch {
      problems.push(`manifest.dbUrl が絶対 URL ではありません(${dbUrl})`);
    }
    if (baseUrl && dbUrl !== `${baseUrl}/${dbName}`) {
      problems.push(`manifest.dbUrl が公開 URL と違います(期待 ${baseUrl}/${dbName} / いま ${dbUrl})`);
    }
  }

  if (problems.length > 0) {
    fail(`配信物の形が想定と違います:\n  - ${problems.join('\n  - ')}`);
  }
}

function checkVersion({ previousVersionFile }) {
  const current = readBuiltVersion();
  if (!previousVersionFile) {
    console.log(`版: ${current}(前の版とは比べていません)`);
    return;
  }
  const previous = readVersionSource(previousVersionFile);
  if (current <= previous) {
    fail(
      [
        `レシピDBの版が上がっていません(前 ${previous} / いま ${current})。`,
        'recipes/*.yaml を変えたら src/db/recipes/version.ts の RECIPES_DB_VERSION を上げてください。',
        '端末は manifest.json の版を比べて取りに来るので、版が同じままだと新しいレシピは配られません。',
        '版上げを CI に書かせないのは、version.ts が「手書きの正」で schema.test.ts が見張っているからです。',
      ].join('\n'),
    );
  }
  console.log(`OK: 版が ${previous} から ${current} に上がっています`);
}

function build({ manifestUrl, out }) {
  const base = baseUrlFromManifest(manifestUrl);
  const version = readBuiltVersion();

  mkdirSync(out, { recursive: true });
  const dbName = `recipes-${version}.db`;
  copyFileSync(builtDbPath, join(out, dbName));
  const dbUrl = `${base}/${dbName}`;
  writeFileSync(join(out, MANIFEST_NAME), `${JSON.stringify({ version, dbUrl }, null, 2)}\n`);
  verifyRelease(out, base);

  console.log(`配信物を作りました: ${out}`);
  console.log(`  ${dbName} (${statSync(join(out, dbName)).size} bytes)`);
  console.log(`  ${MANIFEST_NAME} {version: ${version}, dbUrl: "${dbUrl}"}`);
}

async function upload({ dir, endpoint, bucket }) {
  const token = (process.env.CLOUDFLARE_API_TOKEN ?? '').trim();
  const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID ?? '').trim();
  if (token === '') {
    fail('CLOUDFLARE_API_TOKEN がありません。R2 書き込み権限つきの API トークンを環境変数で渡してください');
  }
  if (accountId === '') {
    fail('CLOUDFLARE_ACCOUNT_ID がありません。Cloudflare のアカウント ID を環境変数で渡してください');
  }

  verifyRelease(dir, null);
  const manifest = JSON.parse(readFileSync(join(dir, MANIFEST_NAME), 'utf8'));
  const dbName = `recipes-${manifest.version}.db`;

  const objects = [
    { key: dbName, path: join(dir, dbName), contentType: 'application/octet-stream' },
    // manifest は最後。先に上げると、まだ R2 に無い db を指す版を端末が読む。
    { key: MANIFEST_NAME, path: join(dir, MANIFEST_NAME), contentType: 'application/json' },
  ];

  for (const object of objects) {
    const url = `${endpoint}/client/v4/accounts/${encodeURIComponent(accountId)}/r2/buckets/${encodeURIComponent(bucket)}/objects/${encodeURIComponent(object.key)}`;
    const body = readFileSync(object.path);
    const response = await fetch(url, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': object.contentType },
      body,
    });
    if (!response.ok) {
      fail(`R2 へのアップロードに失敗しました: ${object.key} (HTTP ${response.status})\n${await response.text()}`);
    }
    console.log(`uploaded ${bucket}/${object.key} (${body.length} bytes)`);
  }
}

function parseArgs(argv) {
  const options = { command: argv[0] ?? '' };
  for (let index = 1; index < argv.length; index += 1) {
    const arg = argv[index];
    if (!arg.startsWith('--')) {
      fail(`引数の形が違います: ${arg}`);
    }
    options[arg.slice(2)] = argv[index + 1] ?? '';
    index += 1;
  }
  return options;
}

const usage = [
  '使い方:',
  '  node scripts/recipes-release.mjs check-version [--previous-version-file <path>]',
  '  node scripts/recipes-release.mjs manifest-url [--config <path>]',
  '  node scripts/recipes-release.mjs build --manifest-url <URL> [--out <dir>]',
  '  node scripts/recipes-release.mjs upload [--dir <dir>] [--endpoint <URL>] [--bucket <name>]',
].join('\n');

const options = parseArgs(process.argv.slice(2));
switch (options.command) {
  case 'check-version':
    checkVersion({ previousVersionFile: options['previous-version-file'] });
    break;
  case 'manifest-url': {
    // 空(未設定)は 2、それ以外の「読めない・形が違う」は 1。混ぜると、設定を間違えた
    // まま deploy が緑で何も配らない状態になる。
    const manifestUrl = readManifestUrl(options.config ?? configPath);
    if (manifestUrl === '') {
      fail(
        `${options.config ?? configPath} の recipesManifestUrl が空です(配信先が未設定)`,
        EXIT_UNCONFIGURED,
      );
    }
    baseUrlFromManifest(manifestUrl);
    console.log(manifestUrl);
    break;
  }
  case 'build':
    build({ manifestUrl: options['manifest-url'], out: options.out ?? DEFAULT_OUT });
    break;
  case 'upload':
    await upload({
      dir: options.dir ?? DEFAULT_OUT,
      endpoint: options.endpoint ?? DEFAULT_ENDPOINT,
      bucket: options.bucket ?? DEFAULT_BUCKET,
    });
    break;
  default:
    fail(usage);
}
