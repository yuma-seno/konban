/**
 * 画面を実ブラウザで描くための共通部分。
 *
 * 使い道は2つ。`scripts/screenshots.mjs` は描いた画面を PNG に撮り、
 * `scripts/screen-e2e.ts` は描いた画面を操作して DOM を確かめる。どちらも
 * 「`src/` の画面の部品を react-native-web で束ねて、chromium の 390 × 844 の画面に
 * 出す」ところまで同じなので、そこをここに置く。
 *
 * 端末の部分(expo-router、expo-sqlite)は画面の外にあるので、ここは通らない。
 */
import { execFileSync } from 'node:child_process';
import { accessSync, constants } from 'node:fs';
import { join } from 'node:path';

export const ROOT = new URL('..', import.meta.url).pathname;

/** 画面の大きさ。デザインの PNG と同じ比率(390 × 844)。 */
export const WIDTH = 390;
export const HEIGHT = 844;

/** 実行環境によって、ブラウザの名前が違う。 */
const CHROMIUMS = ['chromium', 'chromium-browser', 'google-chrome'];

/**
 * 使うブラウザの名前。PATH を順に探し、`CHROMIUM` が入っていればそれを優先する
 * (CI の ubuntu ランナーは `google-chrome`、開発の環境は `chromium` のことがある)。
 */
export function chromiumPath() {
  const named = process.env.CHROMIUM;
  if (named) return named;
  const found = CHROMIUMS.find(onPath);
  if (found) return found;
  throw new Error(
    `chromium が見つかりません(${CHROMIUMS.join(', ')} を PATH から探しました)。CHROMIUM に場所を入れてください。`,
  );
}

/** PATH の中に、実行できる名前があるか。 */
function onPath(name) {
  for (const dir of (process.env.PATH ?? '').split(':')) {
    if (!dir) continue;
    try {
      accessSync(join(dir, name), constants.X_OK);
      return true;
    } catch {
      // その置き場所には無い。次の置き場所を見る。
    }
  }
  return false;
}

/** 画面を撮るとき・操作するときの chromium の旗。 */
export const CHROMIUM_FLAGS = [
  '--headless',
  '--no-sandbox',
  '--disable-gpu',
  '--hide-scrollbars',
  // file:// のページから同じ file:// のフォントや束を読むため。
  '--allow-file-access-from-files',
  `--window-size=${WIDTH},${HEIGHT}`,
];

/**
 * 画面の部品を1つの束にする。
 *
 * `react-native-svg` はネイティブの View を前提にした実装と、ブラウザ用の実装を同じ
 * パッケージに入れている。web 側を名指ししないと、ネイティブのコード
 * (`codegenNativeComponent` を要求する)が react-native-web の上で動いてしまう。
 */
export function bundle(entryPath, outPath) {
  execFileSync(
    join(ROOT, 'node_modules/.bin/esbuild'),
    [
      entryPath,
      '--bundle',
      `--outfile=${outPath}`,
      '--alias:react-native=react-native-web',
      '--alias:react-native-svg=react-native-svg/lib/module/ReactNativeSVG.web.js',
      // web 用の実装が `<名前>.web.js` に置かれているパッケージがある
      // (`react-native-svg` の `elements.web.js`)。先にそちらを探す。
      '--resolve-extensions=.web.tsx,.web.ts,.web.js,.tsx,.ts,.jsx,.js,.json',
      '--jsx=automatic',
      // アイコン(assets/icon.png)を1枚の束に埋め込む。
      '--loader:.png=dataurl',
      '--loader:.tsx=tsx',
      '--define:process.env.NODE_ENV="production"',
      '--define:__DEV__=false',
      '--log-level=warning',
    ],
    { cwd: ROOT, stdio: 'inherit' },
  );
}
