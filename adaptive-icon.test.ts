import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { PNG } from 'pngjs';
import { describe, expect, it } from 'vitest';

/**
 * Android のアダプティブアイコン。OS は前景と背景を重ねて、丸や角丸など端末ごとの形で
 * マスクする。そのため背景は画布の全面を不透明で覆い、前景の図案はマスクで切れない
 * 安全円の内側に収まっていなければならない。どちらかが崩れると、ランチャーでアイコンの
 * 周りに余白が出るか、図案の端が欠ける。
 *
 * `assets/adaptive-foreground.png` / `assets/adaptive-background.png` は
 * `store-assets/adaptive-foreground.svg` / `adaptive-background.svg` を resvg(resvg-py)で
 * 1024×1024 に描いたもの。手で描き直さず、SVG を直して描き直す。
 */
const config = JSON.parse(readFileSync(new URL('./app.json', import.meta.url), 'utf8')).expo;
const adaptiveIcon: { foregroundImage?: string; backgroundImage?: string } = config.android?.adaptiveIcon;

/** 108dp の画布に占める 66dp の安全円の半径。1024px の画布なら 313px。 */
const SAFE_RADIUS = (33 / 108) * 1024;

function png(path: string): PNG {
  return PNG.sync.read(readFileSync(fileURLToPath(new URL(path, import.meta.url))));
}

describe('Android のアダプティブアイコン', () => {
  it.each(['foregroundImage', 'backgroundImage'] as const)(
    'app.json の android.adaptiveIcon.%s は 1024×1024 の PNG',
    (key) => {
      const path = adaptiveIcon?.[key];
      expect(path).toBeTruthy();
      const image = png(path as string);
      expect([image.width, image.height]).toEqual([1024, 1024]);
    },
  );

  it('背景は全面が不透明な #1F4D42', () => {
    const { data } = png(adaptiveIcon.backgroundImage as string);
    const colours = new Map<string, number>();
    for (let i = 0; i < data.length; i += 4) {
      const pixel = `#${[data[i], data[i + 1], data[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join('')} a=${data[i + 3]}`;
      colours.set(pixel, (colours.get(pixel) ?? 0) + 1);
    }
    expect([...colours.entries()]).toEqual([['#1f4d42 a=255', 1024 * 1024]]);
  });

  it('前景の図案は安全円の内側に収まる', () => {
    const { width, height, data } = png(adaptiveIcon.foregroundImage as string);
    let furthest = 0;
    let drawn = 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (data[(y * width + x) * 4 + 3] === 0) continue;
        drawn += 1;
        furthest = Math.max(furthest, Math.hypot(x + 0.5 - width / 2, y + 0.5 - height / 2));
      }
    }
    expect(drawn).toBeGreaterThan(0);
    expect(furthest).toBeLessThanOrEqual(SAFE_RADIUS);
  });

  it('iOS とストアのアイコンはアダプティブの素材に差し替えない', () => {
    expect(config.icon).toBe('./assets/icon.png');
    expect(config.ios?.icon).toBeUndefined();
  });
});
