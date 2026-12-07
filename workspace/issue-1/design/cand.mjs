import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');

const NOW_MOON = 'M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z';
const NOW_BOWL = 'M 18 52 H 78 C 78 68 66 80 58 81 H 38 C 30 80 18 68 18 52 Z';

// いまのマーク: 椀 59.63 x 28.88、月 27.38 x 27.75、間 7.12
// 新しいマーク: 椀 = 半径 30 の半円(60 x 30)、月 = 直径 30(いまの形を 1.0957 倍)、間 = 6
const NEW_MOON_S = 1.0957, NEW_MOON_TX = -6.45, NEW_MOON_TY = -2.70;
const NEW_BOWL = "M 18 52 A 30 30 0 0 0 78 52 Z";

const marks = {
  now: { body: `<path d="${NOW_MOON}" fill="#e2b271"/><path d="${NOW_BOWL}" fill="#f3f1e9"/>`,
         bbox: { x: 18, y: 16.88, w: 59.63, h: 64.12 } },
  geo: { body: `<g transform="translate(${NEW_MOON_TX} ${NEW_MOON_TY}) scale(${NEW_MOON_S})"><path d="${NOW_MOON}" fill="#e2b271"/></g><path d="${NEW_BOWL}" fill="#f3f1e9"/>`,
         bbox: { x: 18, y: 16, w: 60, h: 66 } },
};
function tile(markKey, ground, h = 0.72) {
  const m = marks[markKey]; const k = h * 96 / m.bbox.h;
  const tx = 48 - k * (m.bbox.x + m.bbox.w / 2), ty = 48 - k * (m.bbox.y + m.bbox.h / 2);
  return `<rect width="96" height="96" fill="${ground}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${m.body}</g>`;
}
export const CANDS = {
  now: { label: 'いまの案(青緑 #2e6b5c)', body: tile('now', '#2e6b5c') },
  geo: { label: 'c1 幾何だけ(同じ青緑)', body: tile('geo', '#2e6b5c') },
  both: { label: 'c2 幾何 + 地を深く #1f4d42', body: tile('geo', '#1f4d42') },
  color: { label: 'c3 地だけ深く', body: tile('now', '#1f4d42') },
};
const sq = (x, y, s, body, id) => `<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs>
  <g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${body}</g></g></g>`;

const rows = Object.entries(CANDS);
const W = 900, ROW = 200;
const out = rows.map(([k, c], i) => {
  const y = 16 + i * ROW;
  return `<text x="16" y="${y + 20}" font-family="Liberation Sans, sans-serif" font-size="14" font-weight="700" fill="#e9eef7">${c.label.replace(/[^\x00-\x7F]/g,'').trim() || k}</text>
  ${sq(16, y + 32, 150, c.body, 'a'+i)}
  ${sq(186, y + 32, 96, c.body, 'b'+i)}
  ${sq(302, y + 32, 60, c.body, 'c'+i)}
  ${sq(382, y + 52, 40, c.body, 'd'+i)}
  ${sq(442, y + 62, 29, c.body, 'e'+i)}
  <text x="186" y="${y + 190}" font-family="Liberation Sans, sans-serif" font-size="10" fill="#8b93a1">150 / 96 / 60 / 40 / 29 px</text>`;
}).join('\n');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${16 + rows.length*ROW}" width="${W}" height="${16 + rows.length*ROW}"><rect width="${W}" height="100%" fill="#0e1218"/>${out}</svg>`;
writeFileSync('/tmp/atomaton-workspace/design/cand.svg', svg);
writeFileSync('/tmp/atomaton-workspace/design/cand.png', new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
console.log('ok');
