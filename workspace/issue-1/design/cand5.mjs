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
// 器の形: 口 60 (18..78)、底 22 (37..59)、深さ 30 (52..82)
const BOWL = 'M 18 52 C 18 69 25 80 37 82 H 59 C 71 80 78 69 78 52 Z';
const RIM = '<path d="M 22.5 55.5 C 22.5 68 28.5 75.5 38 77.2 H 58 C 67.5 75.5 73.5 68 73.5 55.5" fill="none" stroke="#1f4d42" stroke-width="2.4"/>';
const G = '#1f4d42';

const d1 = `${moonAt(48,31,30,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>`;
const d2 = `${moonAt(48,31,30,'#e2b271')}<path d="${BOWL}" fill="#f3f1e9"/>${RIM}`;
const hz = `<circle cx="48" cy="52" r="17" fill="#e2b271"/><path d="${BOWL}" fill="#f3f1e9"/>`;
const inb = `<path d="${BOWL}" fill="#f3f1e9"/>${moonAt(48,69,21,'#b8792e')}`;

const marks = {
  now: { body:`<g transform="translate(-3.55 -4.75) scale(1.078)"><path d="${MOON}" fill="#e2b271"/><path d="M 18 52 H 78 C 78 68 66 80 58 81 H 38 C 30 80 18 68 18 52 Z" fill="#f3f1e9"/></g>`, bbox:{x:15.5,y:12.8,w:64.3,h:69.1}, ground:'#2e6b5c', label:'いまの案(間 7.1 / 比率ばらばら)' },
  d1: { body:d1, bbox:{x:18,y:16,w:60,h:66}, ground:G, label:'d1 比率を揃える(月 30 = 椀の深さ、間 6)' },
  d2: { body:d2, bbox:{x:18,y:16,w:60,h:66}, ground:G, label:'d2 d1 + 椀に縁を 1 本' },
  hz: { body:hz, bbox:{x:18,y:35,w:60,h:47}, ground:G, label:'h  月を縁の後ろへ(地平線で 1 つの塊)' },
  inb:{ body:inb, bbox:{x:18,y:52,w:60,h:30}, ground:G, label:'i  月を椀の中へ(1 つの塊)' },
};
function tile(k){const m=marks[k];const kk=0.72*96/Math.max(m.bbox.w,m.bbox.h);
 const tx=48-kk*(m.bbox.x+m.bbox.w/2),ty=48-kk*(m.bbox.y+m.bbox.h/2);
 return `<rect width="96" height="96" fill="${m.ground}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${kk.toFixed(4)})">${m.body}</g>`;}
const sq=(x,y,s,b,id)=>`<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs><g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${b}</g></g></g>`;
const keys=['now','d1','d2','hz','inb'];
const W=900,ROW=190;
const out=keys.map((key,i)=>{const y=16+i*ROW,b=tile(key);
 return `<text x="16" y="${y+18}" font-family="Liberation Sans, sans-serif" font-size="13" font-weight="700" fill="#e9eef7">${i}. ${marks[key].label.replace(/[^\x00-\x7F]/g,'').trim()}</text>
 ${sq(16,y+30,150,b,'a'+i)} ${sq(186,y+30,96,b,'b'+i)} ${sq(300,y+30,60,b,'c'+i)} ${sq(378,y+50,40,b,'d'+i)} ${sq(436,y+60,29,b,'e'+i)}
 ${sq(500,y+30,150,marks[key].body,'f'+i)}`;}).join('\n');
const H=16+keys.length*ROW;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0e1218"/>${out}</svg>`;
writeFileSync('cand5.svg',svg);
writeFileSync('cand5.png',new Resvg(svg,{font:{loadSystemFonts:true}}).render().asPng());
console.log('ok');
