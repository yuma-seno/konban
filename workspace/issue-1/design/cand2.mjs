import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');

const MOON = 'M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z';
const MC = { x: 49.69, y: 30.76, d: 27.75 };
const moonAt = (cx, cy, D, fill) => {
  const k = D / MC.d;
  return `<g transform="translate(${(cx - k*MC.x).toFixed(2)} ${(cy - k*MC.y).toFixed(2)}) scale(${k.toFixed(4)})"><path d="${MOON}" fill="${fill}"/></g>`;
};
const BOWL = 'M 18 52 A 30 30 0 0 0 78 52 Z';
const GROUND = '#1f4d42';

// d1: 椀に内側の縁を 1 本入れる(器の厚み)
const d1 = `<path d="${BOWL}" fill="#f3f1e9"/><path d="M 22 55 A 26 22 0 0 0 74 55" fill="none" stroke="${GROUND}" stroke-width="2.6"/>`;
// d2: 月を椀の中へ(映り込み)。月は琥珀 #b8792e
const d2 = `<path d="${BOWL}" fill="#f3f1e9"/>${moonAt(48, 66, 22, '#b8792e')}`;
// d3: 月を縁の後ろに(沈む月)。月は直径 36 で縁の中心に置く
const d3 = `${moonAt(48, 52, 36, '#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>`;
// c2: 幾何だけ(基準)
const c2 = `${moonAt(48, 31, 30, '#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>`;

const bboxOf = { d1: {x:18,y:52,w:60,h:30}, d2: {x:18,y:52,w:60,h:30}, d3: {x:18,y:34,w:60,h:48}, c2: {x:18,y:16,w:60,h:66} };
const bodies = { d1, d2, d3, c2 };
const labels = { c2: 'c2 幾何のみ(基準)', d1: 'd1 椀に縁を入れる', d2: 'd2 月を椀の中へ(映り込み)', d3: 'd3 月を縁の後ろへ(沈む)' };

function tile(key, h = 0.72) {
  const b = bboxOf[key]; const k = h * 96 / Math.max(b.w, b.h);
  const tx = 48 - k * (b.x + b.w/2), ty = 48 - k * (b.y + b.h/2);
  return { body: `<rect width="96" height="96" fill="${GROUND}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${bodies[key]}</g>`, k };
}
const sq = (x, y, s, body, id) => `<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs><g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${body}</g></g></g>`;

const keys = ['c2','d1','d2','d3'];
const W = 820, ROW = 200;
const out = keys.map((key, i) => {
  const y = 16 + i * ROW; const t = tile(key);
  return `<text x="16" y="${y + 20}" font-family="Liberation Sans, sans-serif" font-size="13" font-weight="700" fill="#e9eef7">${labels[key].replace(/[^\x00-\x7F]/g,'').trim() || key}  (k=${t.k.toFixed(3)})</text>
  ${sq(16, y+32, 150, t.body, 'a'+i)} ${sq(186, y+32, 96, t.body, 'b'+i)} ${sq(302, y+32, 60, t.body, 'c'+i)}
  ${sq(382, y+52, 40, t.body, 'd'+i)} ${sq(442, y+62, 29, t.body, 'e'+i)}
  <text x="186" y="${y+190}" font-family="Liberation Sans, sans-serif" font-size="10" fill="#8b93a1">150 / 96 / 60 / 40 / 29 px</text>`;
}).join('\n');
const H = 16 + keys.length * ROW;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0e1218"/>${out}</svg>`;
writeFileSync('cand2.svg', svg);
writeFileSync('cand2.png', new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
console.log('ok');
