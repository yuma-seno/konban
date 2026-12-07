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
const RIM = (dy) => `<path d="M 22 ${52+dy} A 26 ${22} 0 0 0 74 ${52+dy}" fill="none" stroke="#1f4d42" stroke-width="2.6"/>`;

// 1) 幾何 + 縁 + 深い地
const p1 = `${moonAt(48,31,30,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>${RIM(3)}`;
// 2) 幾何 + 月を縁へ寄せる(間 3)
const p2 = `${moonAt(48,34,30,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>`;
// 3) 幾何 + 縁 + 月を寄せる
const p3 = `${moonAt(48,34,30,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>${RIM(3)}`;
// 4) 月の下端を縁の後ろへ 2 だけ潜らせる + 縁
const p4 = `${moonAt(48,39,30,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>${RIM(3)}`;

const marks = {
  now: { body: `<g transform="translate(-3.55 -4.75) scale(1.078)"><path d="${MOON}" fill="#e2b271"/><path d="M 18 52 H 78 C 78 68 66 80 58 81 H 38 C 30 80 18 68 18 52 Z" fill="#f3f1e9"/></g>`, bbox: {x:15.5,y:12.8,w:64.3,h:69.1}, ground:'#2e6b5c', label:'いま公開している案' },
  p1: { body: p1, bbox: {x:18,y:16,w:60,h:66}, ground:'#1f4d42', label:'p1 幾何 + 縁 + 深い地' },
  p2: { body: p2, bbox: {x:18,y:19,w:60,h:63}, ground:'#1f4d42', label:'p2 幾何 + 月を縁へ (間 3)' },
  p3: { body: p3, bbox: {x:18,y:19,w:60,h:63}, ground:'#1f4d42', label:'p3 幾何 + 縁 + 月を縁へ' },
  p4: { body: p4, bbox: {x:18,y:24,w:60,h:58}, ground:'#1f4d42', label:'p4 月を縁の後ろへ 2' },
};
function tile(k) {
  const m = marks[k]; const kk = 0.72 * 96 / Math.max(m.bbox.w, m.bbox.h);
  const tx = 48 - kk * (m.bbox.x + m.bbox.w/2), ty = 48 - kk * (m.bbox.y + m.bbox.h/2);
  return `<rect width="96" height="96" fill="${m.ground}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${kk.toFixed(4)})">${m.body}</g>`;
}
const sq = (x,y,s,body,id) => `<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs><g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${body}</g></g></g>`;
const keys = ['now','p1','p2','p3','p4'];
const W = 760, ROW = 190;
const out = keys.map((key,i) => {
  const y = 16 + i*ROW; const body = tile(key);
  return `<text x="16" y="${y+18}" font-family="Liberation Sans, sans-serif" font-size="13" font-weight="700" fill="#e9eef7">${i+1}. ${marks[key].label.replace(/[^\x00-\x7F]/g,'').trim()}</text>
  ${sq(16,y+30,150,body,'a'+i)} ${sq(186,y+30,96,body,'b'+i)} ${sq(300,y+30,60,body,'c'+i)}
  ${sq(378,y+50,40,body,'d'+i)} ${sq(436,y+60,29,body,'e'+i)}`;
}).join('\n');
const H = 16 + keys.length*ROW;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0e1218"/>${out}</svg>`;
writeFileSync('cand3.svg', svg);
writeFileSync('cand3.png', new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
console.log('ok');
