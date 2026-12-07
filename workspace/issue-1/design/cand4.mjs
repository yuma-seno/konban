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
const G = '#1f4d42';

// q1: 三日月を縁の後ろへ(直径 36、中心を縁の線に置く)
const q1 = `${moonAt(48,52,36,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>`;
// q2: 満月(円)を縁の後ろへ
const q2 = `<circle cx="48" cy="52" r="17" fill="#e2b271"/><path d="${BOWL}" fill="#f3f1e9"/>`;
// q3: 三日月を縁に接させる(浮かせない)
const q3 = `${moonAt(48,37,30,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>`;
// q4: 三日月を椀の中へ(椀の底に座らせる、ブランドの琥珀)
const q4 = `<path d="${BOWL}" fill="#f3f1e9"/>${moonAt(48,68,20,'#b8792e')}`;

const marks = {
  now: { body: `<g transform="translate(-3.55 -4.75) scale(1.078)"><path d="${MOON}" fill="#e2b271"/><path d="M 18 52 H 78 C 78 68 66 80 58 81 H 38 C 30 80 18 68 18 52 Z" fill="#f3f1e9"/></g>`, bbox:{x:15.5,y:12.8,w:64.3,h:69.1}, ground:'#2e6b5c', label:'いまの案(浮いた間 7.1)' },
  q1: { body: q1, bbox:{x:18,y:34,w:60,h:48}, ground:G, label:'q1 三日月を縁の後ろ(沈む)' },
  q2: { body: q2, bbox:{x:18,y:35,w:60,h:47}, ground:G, label:'q2 満月を縁の後ろ(地平線)' },
  q3: { body: q3, bbox:{x:18,y:22,w:60,h:60}, ground:G, label:'q3 三日月を縁に接させる' },
  q4: { body: q4, bbox:{x:18,y:52,w:60,h:30}, ground:G, label:'q4 三日月を椀の中へ(一つの塊)' },
};
function tile(k) {
  const m = marks[k]; const kk = 0.72 * 96 / Math.max(m.bbox.w, m.bbox.h);
  const tx = 48 - kk*(m.bbox.x + m.bbox.w/2), ty = 48 - kk*(m.bbox.y + m.bbox.h/2);
  return `<rect width="96" height="96" fill="${m.ground}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${kk.toFixed(4)})">${m.body}</g>`;
}
const sq=(x,y,s,b,id)=>`<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs><g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${b}</g></g></g>`;
const keys=['now','q1','q2','q3','q4'];
const W=760,ROW=190;
const out=keys.map((key,i)=>{const y=16+i*ROW,b=tile(key);
 return `<text x="16" y="${y+18}" font-family="Liberation Sans, sans-serif" font-size="13" font-weight="700" fill="#e9eef7">${i}. ${marks[key].label.replace(/[^\x00-\x7F]/g,'').trim()}</text>
 ${sq(16,y+30,150,b,'a'+i)} ${sq(186,y+30,96,b,'b'+i)} ${sq(300,y+30,60,b,'c'+i)} ${sq(378,y+50,40,b,'d'+i)} ${sq(436,y+60,29,b,'e'+i)}`;}).join('\n');
const H=16+keys.length*ROW;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0e1218"/>${out}</svg>`;
writeFileSync('cand4.svg', svg);
writeFileSync('cand4.png', new Resvg(svg, {font:{loadSystemFonts:true}}).render().asPng());
console.log('ok');
