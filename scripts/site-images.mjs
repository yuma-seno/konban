/**
 * 公開ページ(docs/)に載せる画像を作る(#245)。
 *
 * `store-assets/play-*.png`(ストア用のスクリーンショット。画面は `scripts/screenshots*.mjs` で
 * 撮ったもの)から、見出しの帯を除いた「端末の枠つきの画面」だけを切り出し、角を丸く透過して
 * `docs/img/screen-*.png` に書く。アイコンも同じ元から写す。
 *
 *   node scripts/site-images.mjs
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

import { ROOT } from './browser.mjs';

const { PNG } = createRequire(import.meta.url)('pngjs');

/** 元画像で端末の枠が占める範囲(4枚とも同じ位置。上の見出しの帯は含めない)。 */
const BOX = { x: 239, y: 413, w: 601, h: 1400 };
/** 端末の枠の角の半径(元画像の画素)。 */
const RADIUS = 92;

const SCREENS = { home: 'play-1-home', shopping: 'play-2-shopping', nutrition: 'play-3-nutrition', declare: 'play-4-declare' };

/** 角の外側の透明度(0〜1)。境界の1画素はなめらかにして、ぎざぎざを避ける。 */
function coverage(x, y) {
  const cx = x < RADIUS ? RADIUS : x >= BOX.w - RADIUS ? BOX.w - RADIUS : x;
  const cy = y < RADIUS ? RADIUS : y >= BOX.h - RADIUS ? BOX.h - RADIUS : y;
  const dist = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
  return Math.max(0, Math.min(1, RADIUS - dist + 0.5));
}

const outDir = join(ROOT, 'docs/img');
mkdirSync(outDir, { recursive: true });

for (const [name, source] of Object.entries(SCREENS)) {
  const src = PNG.sync.read(readFileSync(join(ROOT, 'store-assets', `${source}.png`)));
  const out = new PNG({ width: BOX.w, height: BOX.h });
  for (let y = 0; y < BOX.h; y += 1) {
    for (let x = 0; x < BOX.w; x += 1) {
      const from = ((y + BOX.y) * src.width + x + BOX.x) * 4;
      const to = (y * BOX.w + x) * 4;
      out.data.set(src.data.subarray(from, from + 3), to);
      out.data[to + 3] = Math.round(255 * coverage(x, y));
    }
  }
  writeFileSync(join(outDir, `screen-${name}.png`), PNG.sync.write(out, { colorType: 6 }));
}

copyFileSync(join(ROOT, 'store-assets/icon-512.png'), join(outDir, 'icon-512.png'));
copyFileSync(join(ROOT, 'store-assets/icon-48.png'), join(outDir, 'icon-48.png'));
