#!/usr/bin/env node
/**
 * 実装した画面のスクリーンショットを撮る(開発用)。
 *
 *   npm run screenshots:shopping
 *   npm run screenshots:shopping -- --out /tmp/shots --font-dir /path/to/noto-sans-jp
 *
 * 画面の部品(`src/screens/`)を react-native-web で HTML にし、chromium の
 * ヘッドレスで 390x844 を撮る。`designs/130` のモックと同じ大きさなので、並べて
 * 構成・階層・余白を見比べられる。iPhone の実機の字の形や行の高さとは違うので、
 * 画素単位の一致を確かめる道具ではない。
 *
 * 日本語のフォントは実行環境に無いことが多い(このリポジトリの CI の runner には
 * 入っていない)。`@expo-google-fonts/noto-sans-jp` の ttf を `--font-dir` で渡すか、
 * `node_modules` に入れておくこと。無い場合は豆腐(□)で撮れてしまうので、先に確かめて
 * 止まる。
 */
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** 撮るもの。`?screen=` の値と、出力するファイル名。 */
const SCREENS = [
  { screen: 'shopping', file: '06-shopping.png' },
  { screen: 'shopping-tabs', file: '06-shopping-tabs.png' },
  { screen: 'shopping-checked', file: '06-shopping-checked.png' },
  { screen: 'range', file: '06-range.png' },
  { screen: 'pantry', file: '07-pantry.png' },
  { screen: 'pantry-edit', file: '07-pantry-edit.png' },
  { screen: 'pantry-add', file: '07-pantry-add.png' },
  { screen: 'profiles', file: '07-profiles.png' },
];

/** 撮る大きさ(iPhone 14 相当)。デザインの枠と同じ 390x844。 */
const PHONE = { width: 390, height: 844 };

const run = promisify(execFile);

const FONT_WEIGHTS = ['400', '500', '600', '700'];

function parseArgs(argv) {
  const args = { out: '/tmp/konban-screenshots', fontDir: null };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out') args.out = resolve(argv[i + 1]);
    else if (argv[i] === '--font-dir') args.fontDir = resolve(argv[i + 1]);
  }
  return args;
}

function findFonts(explicit) {
  const directories = [explicit, join(REPO, 'node_modules/@expo-google-fonts/noto-sans-jp')].filter(
    Boolean,
  );
  for (const directory of directories) {
    const fonts = FONT_WEIGHTS.map((weight) => join(directory, `${weight}`, `${weight}.ttf`));
    if (fonts.every((font) => existsSync(font))) return fonts;
    const nested = FONT_WEIGHTS.map((weight) => {
      const names = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
      return join(directory, `${weight}${names[weight]}`, `NotoSansJP_${weight}${names[weight]}.ttf`);
    });
    if (nested.every((font) => existsSync(font))) return nested;
  }
  return null;
}

function findChrome() {
  for (const name of ['google-chrome', 'chromium', 'chromium-browser']) {
    try {
      execFileSync('which', [name], { stdio: 'ignore' });
      return name;
    } catch {
      // 次の候補へ。
    }
  }
  return null;
}

function writeHarness(directory, fonts) {
  const faces = FONT_WEIGHTS.map(
    (weight, index) =>
      `@font-face{font-family:"Noto Sans JP";font-weight:${weight};src:url("./fonts/${index}.ttf") format("truetype")}`,
  ).join('\n');

  writeFileSync(
    join(directory, 'index.html'),
    `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
${faces}
*{font-family:"Noto Sans JP",sans-serif !important;box-sizing:border-box}
html,body,#root{margin:0;padding:0;background:${'#F3F1E9'}}
</style></head><body><div id="root"></div>
<script type="module" src="./bundle.js"></script></body></html>
`,
    'utf8',
  );

  // フォントは同じディレクトリに写す。file:// ではなく http:// で開くので相対で読める。
  mkdirSync(join(directory, 'fonts'), { recursive: true });
  fonts.forEach((font, index) => {
    writeFileSync(join(directory, 'fonts', `${index}.ttf`), readFileSync(font));
  });

  writeFileSync(
    join(directory, 'vite.config.mjs'),
    `export default {
  root: ${JSON.stringify(REPO)},
  base: './',
  resolve: { alias: { 'react-native': 'react-native-web' } },
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: ${JSON.stringify(directory)},
    emptyOutDir: false,
    rollupOptions: {
      input: ${JSON.stringify(join(REPO, 'scripts/screenshots-shopping/entry.tsx'))},
      output: { entryFileNames: 'bundle.js', assetFileNames: '[name][extname]' },
    },
  },
};
`,
    'utf8',
  );
}

/** 撮った画面を配るだけのサーバー。chromium は file:// の module script を読めない。 */
function serve(directory) {
  const server = createServer((request, response) => {
    const path = new URL(request.url ?? '/', 'http://localhost').pathname;
    const file = join(directory, path === '/' ? 'index.html' : path.slice(1));
    if (!existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    const type = file.endsWith('.js')
      ? 'text/javascript'
      : file.endsWith('.ttf')
        ? 'font/ttf'
        : 'text/html; charset=utf-8';
    // 接続を張ったままにしない。chromium は通信が静まるまで待つので、keep-alive が
    // 残っていると `--screenshot` が返ってこない。
    response
      .writeHead(200, { 'content-type': type, connection: 'close' })
      .end(readFileSync(file));
  });
  return new Promise((ready) => {
    server.listen(0, '127.0.0.1', () => ready(server));
  });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const fonts = findFonts(args.fontDir);
  if (!fonts) {
    console.error(
      '日本語のフォントが見つかりません。`--font-dir` に @expo-google-fonts/noto-sans-jp を渡してください。',
    );
    process.exit(1);
  }
  const chrome = findChrome();
  if (!chrome) {
    console.error('chromium (または google-chrome) が見つかりません。');
    process.exit(1);
  }

  const work = join(args.out, '.harness');
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });
  writeHarness(work, fonts);

  const vite = join(REPO, 'node_modules/vite/bin/vite.js');
  if (!existsSync(vite)) {
    console.error('vite が見つかりません。`npm install` のあとに実行してください。');
    process.exit(1);
  }

  execFileSync(process.execPath, [vite, 'build', '--config', join(work, 'vite.config.mjs')], {
    stdio: 'inherit',
    cwd: REPO,
  });

  const server = await serve(work);
  const port = server.address().port;

  try {
    for (const { screen, file } of SCREENS) {
      // 同期で待つと、同じプロセスで動かしている配る側のサーバーが止まる(撮れないまま
      // 終わらない)。chromium の終了は非同期に待つ。
      await run(
        chrome,
        [
          '--headless',
          '--no-sandbox',
          '--disable-gpu',
          '--hide-scrollbars',
          '--virtual-time-budget=4000',
          '--force-device-scale-factor=2',
          `--window-size=${PHONE.width},${PHONE.height}`,
          `--screenshot=${join(args.out, file)}`,
          `http://127.0.0.1:${port}/?screen=${screen}`,
        ],
        { maxBuffer: 1 << 20 },
      );
      console.log(`${file}`);
    }
  } finally {
    server.close();
    rmSync(work, { recursive: true, force: true });
  }
}

await main();
