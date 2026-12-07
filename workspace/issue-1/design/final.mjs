import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { MARKS, tile, sq } = await import('./h3.mjs');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';
const opt = { font: { fontFiles:[FONT], loadSystemFonts:false, defaultFontFamily:'M PLUS Rounded 1c' } };

// 確定したアイコン(h)を SVG ファイルに書く
const bodyH = tile('h');
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
  <!--
    コンバンのアプリアイコン(2026-12-07 確定)。h: 満月が椀の縁の後ろからのぼる。
    円は直径 34、中心を椀の口の線 (48,52) に置くので、見えているのは上半分の半円。
    椀は口 60 (x18..78)、底 22 (x37..59)、深さ 30 (y52..82)。
    地 #1f4d42 に対して、月 #e2b271 は 4.93:1、椀 #f3f1e9 は 8.45:1。
    角は丸めない。iOS も Android も OS 側がマスクするので、ここで丸めると二重になる。
  -->
  ${bodyH.replace(/<defs><\/defs>/g,'')}
</svg>
`;
writeFileSync('/tmp/atomaton-workspace/publish63/svg/konban-icon.svg', iconSvg);

// サイズの梯子
const sizes = [180, 120, 60, 40, 29];
const grounds = [['#ffffff','白(ストア)'],['#1b2438','暗い壁紙']];
let y = 20; const rows = [];
for (const [bg, name] of grounds) {
  const items = sizes.map((s,i)=>`${sq(0,0,s,tile('h'),'f'+name.length+i)}`);
  let x = 20; const row = [];
  for (let i=0;i<sizes.length;i++){ row.push(`<g transform="translate(${x} ${y+30})">${items[i]}</g><text x="${x}" y="${y+30+sizes[i]+14}" font-family="M PLUS Rounded 1c" font-size="10" fill="#7d8d89">${sizes[i]}</text>`); x += sizes[i] + 46; }
  rows.push(`<text x="20" y="${y+18}" font-family="M PLUS Rounded 1c" font-size="13" fill="#8a9490">${name}</text>`);
  rows.push(`<rect x="12" y="${y+22}" width="${x+10}" height="222" fill="${bg}"/>`);
  rows.push(row.join(''));
  y += 250;
}
const LW = 700, LH = 20 + grounds.length*250;
const ladder = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 ${LH}" width="700" height="${LH}"><rect width="700" height="${LH}" fill="#0d1211"/>${rows.join('')}</svg>`;
writeFileSync('icon-final-sizes.png', new Resvg(ladder, opt).render().asPng());
console.log('ok');
