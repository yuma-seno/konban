/**
 * 画面のスクリーンショットを撮る(designs/130 との比較用)。
 *
 * 実行環境にエミュレータが無いので、画面の部品(`src/ui`)を react-native-web で
 * 描き、Chromium で 390x844 の枠ごと撮る。撮っているのは実装そのもので、違うのは
 * 描画先(ネイティブ → ブラウザ)とデータ(fixture)だけ。
 *
 * CJK のフォントは実行環境に無いので、Noto Sans JP を別に用意する。
 *
 *   npm pack @expo-google-fonts/noto-sans-jp
 *   tar xf expo-google-fonts-noto-sans-jp-*.tgz
 *   cp package/400Regular/NotoSansJP_400Regular.ttf /tmp/screen-fonts/NotoSansJP-Regular.ttf
 *   cp package/500Medium/NotoSansJP_500Medium.ttf    /tmp/screen-fonts/NotoSansJP-Medium.ttf
 *   cp package/600SemiBold/NotoSansJP_600SemiBold.ttf /tmp/screen-fonts/NotoSansJP-SemiBold.ttf
 *   cp package/700Bold/NotoSansJP_700Bold.ttf        /tmp/screen-fonts/NotoSansJP-Bold.ttf
 *
 *   npm run screens            # /tmp/konban-screens/screens.png
 *   npm run screens out.png    # 出力先を指定する
 */
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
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

for (const [file] of FONTS) {
  if (!existsSync(path.join(fontDir, file))) {
    console.error(`フォントがありません: ${path.join(fontDir, file)}`);
    console.error('このファイルの先頭に、Noto Sans JP の用意のしかたが書いてあります。');
    process.exit(1);
  }
}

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
