/**
 * out/*.svg を PNG にする。道具は仕様と同じ @resvg/resvg-js。
 * フォントは /tmp/screen-fonts の Noto Sans JP(端末のフォントには CJK が無い)。
 *
 *   node rasterize.mjs <svg> <out.png> <width>
 *   node rasterize.mjs --all
 */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/raster/node_modules/@resvg/resvg-js');

const FONTS = [
  '/tmp/screen-fonts/NotoSansJP-Regular.ttf',
  '/tmp/screen-fonts/NotoSansJP-Medium.ttf',
  '/tmp/screen-fonts/NotoSansJP-SemiBold.ttf',
  '/tmp/screen-fonts/NotoSansJP-Bold.ttf',
].filter((path) => {
  try {
    readFileSync(path);
    return true;
  } catch {
    return false;
  }
});

function render(svgPath, outPath, width) {
  const svg = readFileSync(svgPath, 'utf8');
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: 'Noto Sans JP' },
  });
  writeFileSync(outPath, resvg.render().asPng());
  console.log(`${outPath} (${width}px)`);
}

const [svgArg, outArg, widthArg] = process.argv.slice(2);
if (svgArg === '--all') {
  const dir = '/tmp/atomaton-workspace/design/out';
  mkdirSync(dir, { recursive: true });
  render(`${dir}/icon-1024.svg`, `${dir}/icon-1024.png`, 1024);
  render(`${dir}/icon-512.svg`, `${dir}/icon-512.png`, 512);
  render(`${dir}/icon-48.svg`, `${dir}/icon-48.png`, 48);
  render(`${dir}/adaptive-foreground.svg`, `${dir}/adaptive-foreground.png`, 432);
  render(`${dir}/adaptive-background.svg`, `${dir}/adaptive-background.png`, 432);
  render(`${dir}/feature-graphic.svg`, `${dir}/feature-graphic.png`, 1024);
  for (const name of readdirSync(dir)) {
    if (name.startsWith('appstore-') && name.endsWith('.svg')) render(`${dir}/${name}`, `${dir}/${name.replace('.svg', '.png')}`, 1290);
    if (name.startsWith('play-') && name.endsWith('.svg')) render(`${dir}/${name}`, `${dir}/${name.replace('.svg', '.png')}`, 1080);
  }
} else {
  render(svgArg, outArg, Number(widthArg));
}
