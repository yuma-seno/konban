import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';
// いまの三日月
const NOW = 'M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z';
// 幾何で組んだ三日月: 外 R=15、内 r=12、中心を 3.5 ずらす → 交点 (13.32, ±6.9)、太さ 6.5
const GEO = 'M 13.32 -6.9 A 15 15 0 1 0 13.32 6.9 A 12 12 0 0 1 13.32 -6.9 Z';
const wrap = (d, cx, cy, s, rot) => `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s}) translate(-13.32 0)"><path d="${d}" fill="#e2b271"/></g>`;
// いまの形の bbox 中心 (49.69, 30.76)、直径 27.75 → 幾何版は直径 30 なので 0.925 倍で揃える
const items = [
  { label: 'いまの三日月(手で追った形)', svg: `<g transform="translate(0 0)"><path d="${NOW}" fill="#e2b271"/></g>`, vb: '36 16 28 28' },
  { label: '幾何で組んだ三日月(左右対称)', svg: wrap(GEO, 50, 30.76, 0.925, -40), vb: '36 16 28 28' },
];
const W = 620, ROW = 150;
const out = items.map((it, i) => {
  const y = 16 + i * ROW;
  const tile = (s) => `<svg x="0" y="0" width="${s}" height="${s}" viewBox="${it.vb}">${it.svg}</svg>`;
  return `<text x="16" y="${y+18}" font-family="M PLUS Rounded 1c" font-size="15" font-weight="700" fill="#f2f6f4">${it.label}</text>
  <g transform="translate(16 ${y+30})"><rect width="110" height="110" fill="#1f4d42"/><g transform="translate(0 0)"><svg width="110" height="110" viewBox="${it.vb}">${it.svg}</svg></g></g>
  <g transform="translate(146 ${y+40})"><rect width="88" height="88" fill="#1f4d42"/><svg width="88" height="88" viewBox="${it.vb}">${it.svg}</svg></g>
  <g transform="translate(254 ${y+58})"><rect width="52" height="52" fill="#1f4d42"/><svg width="52" height="52" viewBox="${it.vb}">${it.svg}</svg></g>
  <g transform="translate(322 ${y+66})"><rect width="36" height="36" fill="#1f4d42"/><svg width="36" height="36" viewBox="${it.vb}">${it.svg}</svg></g>
  <text x="146" y="${y+30+95}" font-family="M PLUS Rounded 1c" font-size="10" fill="#7d8d89">110 / 88 / 52 / 36 px</text>`;
}).join('\n');
const H = 16 + items.length * ROW;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0d1211"/>${out}</svg>`;
writeFileSync('crescent.svg', svg);
writeFileSync('crescent.png', new Resvg(svg, { font: { fontFiles: [FONT], loadSystemFonts: false, defaultFontFamily: 'M PLUS Rounded 1c' } }).render().asPng());
console.log('ok');
