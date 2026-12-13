/**
 * 画面のスクリーンショットを撮る(designs/130 との比較用)。
 *
 * 実行環境にエミュレータが無いので、画面の部品(`src/ui`)を react-native-web で
 * 描き、Chromium で 390x844 の枠ごと撮る。撮っているのは実装そのもので、違うのは
 * 描画先(ネイティブ → ブラウザ)とデータ(fixture)だけ。
 *
 * CJK のフォントは実行環境に無いので、Noto Sans JP を npm から取り寄せる。
 * `/tmp` は実行ごとに消えるので、無ければこのスクリプトが自分で用意する
 * (`SCREEN_FONT_DIR` を置けば、そこに在るものを使う)。
 *
 *   npm run screens            # /tmp/konban-screens/screens.png
 *   npm run screens out.png    # 出力先を指定する
 *
 * 栄養画面(#135)を撮る `scripts/screenshots.mjs` とは別の道具。描き方
 * (react-native-web + chromium)は同じなので、いずれ1本に寄せられる。
 */
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';

const repo = path.resolve(import.meta.dirname, '..');
const outDir = process.env.SCREENS_OUT_DIR ?? '/tmp/konban-screens/dist';
const fontDir = process.env.SCREEN_FONT_DIR ?? '/tmp/screen-fonts';
const target = path.resolve(process.argv[2] ?? '/tmp/konban-screens/screens.png');
const prefix = target.replace(/\.png$/, '');

/** 撮る画面。`scripts/screens/entry.tsx` の PANELS と同じ名前。 */
const PANELS = ['today', 'month', 'sheet', 'day'];

const FONTS = [
  ['NotoSansJP-Regular.ttf', 400],
  ['NotoSansJP-Medium.ttf', 500],
  ['NotoSansJP-SemiBold.ttf', 600],
  ['NotoSansJP-Bold.ttf', 700],
];

/** フォントの元。`npm pack` で取れる tgz の中の、ウェイトごとのファイル。 */
const FONT_PACKAGE = '@expo-google-fonts/noto-sans-jp';
const FONT_SOURCES = [
  ['400Regular/NotoSansJP_400Regular.ttf', 'NotoSansJP-Regular.ttf'],
  ['500Medium/NotoSansJP_500Medium.ttf', 'NotoSansJP-Medium.ttf'],
  ['600SemiBold/NotoSansJP_600SemiBold.ttf', 'NotoSansJP-SemiBold.ttf'],
  ['700Bold/NotoSansJP_700Bold.ttf', 'NotoSansJP-Bold.ttf'],
];

/** 足りないフォントを `npm pack` から用意する。2回目以降は何もしない。 */
function ensureFonts() {
  if (FONTS.every(([file]) => existsSync(path.join(fontDir, file)))) return;
  console.log(`${FONT_PACKAGE} からフォントを用意します`);
  const work = path.join(outDir.replace(/\/dist$/, ''), 'font-pack');
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });
  // `npm pack` は tgz をカレントに置くので、作業ディレクトリで走らせる。
  execFileSync('npm', ['pack', FONT_PACKAGE], { cwd: work, stdio: 'ignore' });
  const archive = readdirSync(work).find((name) => name.endsWith('.tgz'));
  if (archive === undefined) {
    console.error(`${FONT_PACKAGE} を取ってこられませんでした。`);
    process.exit(1);
  }
  execFileSync('tar', ['-xzf', path.join(work, archive), '-C', work], { stdio: 'ignore' });
  mkdirSync(fontDir, { recursive: true });
  for (const [source, target] of FONT_SOURCES) {
    copyFileSync(path.join(work, 'package', source), path.join(fontDir, target));
  }
  rmSync(work, { recursive: true, force: true });
}

ensureFonts();

rmSync(outDir, { recursive: true, force: true });

execFileSync(
  process.execPath,
  [
    path.join(repo, 'node_modules/vite/bin/vite.js'),
    'build',
    '--config',
    path.join(repo, 'scripts/screens/vite.config.mts'),
  ],
  { stdio: 'inherit', cwd: repo, env: { ...process.env, SCREENS_OUT_DIR: outDir } },
);

mkdirSync(path.join(outDir, 'fonts'), { recursive: true });
for (const [file] of FONTS) {
  copyFileSync(path.join(fontDir, file), path.join(outDir, 'fonts', file));
}

mkdirSync(path.dirname(target), { recursive: true });

// file:// だと ES モジュールが CORS で読まれないので、出来たものを小さなサーバーから
// 配って撮る。
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.ttf': 'font/ttf',
  '.css': 'text/css; charset=utf-8',
};
const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://127.0.0.1');
  const name = path.normalize(decodeURIComponent(pathname)).replace(/^\/+/, '');
  const file = path.join(outDir, name === '' ? 'index.html' : name);
  // `..` で dist の外を配らない。127.0.0.1 の開発用スクリプトだが、閉じられるなら閉じる。
  if (!file.startsWith(outDir + path.sep)) {
    response.writeHead(403);
    response.end('forbidden');
    return;
  }
  try {
    const body = await readFile(file);
    response.writeHead(200, {
      'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream',
    });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end('not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

// 2x で撮る。デザインの PNG と同じく、文字と線が読める解像度にする。
//
// 撮影はこのプロセスが立てたサーバーから配るので、同期的に待つとサーバーが止まって
// デッドロックする。子プロセスは非同期に待つ。
const shoot = async (file, query, width, height) => {
  await promisify(execFile)(
    'chromium',
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=2',
      '--virtual-time-budget=8000',
      `--window-size=${width},${height}`,
      `--screenshot=${file}`,
      `http://127.0.0.1:${port}/index.html${query}`,
    ],
    { timeout: 120_000 },
  );
  console.log(`撮りました: ${file}`);
};

try {
  // 画面ごとに1枚。端末の画面と同じ 390x844 で撮るので、designs/130 の枠と重ねられる。
  for (const panel of PANELS) {
    await shoot(`${prefix}-${panel}.png`, `?panel=${panel}`, 390, 844);
  }
  // 4画面を並べた1枚(見比べる用)。
  await shoot(target, '', 852, 1900);
} finally {
  server.close();
}

console.log(`4画面の並び: ${target}`);
