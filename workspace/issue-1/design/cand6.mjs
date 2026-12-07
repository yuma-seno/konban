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
// 線で描いた器(口 60、底 22、深さ 30)
const LINE = 'M 18 52 C 18 69 25 80 37 82 H 59 C 71 80 78 69 78 52';
const lineBowl = (w, col = '#f3f1e9') => `<path d="${LINE}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const solidBowl = `<path d="${LINE} Z" fill="#f3f1e9"/>`;
const G = '#1f4d42';

const marks = {
  d1: { body:`${moonAt(48,31,30,'#e2b271')}${solidBowl}`, bbox:{x:18,y:16,w:60,h:66}, label:'d1 面で描いた器(基準)' },
  j1: { body:`${moonAt(48,31,30,'#e2b271')}${lineBowl(6)}`, bbox:{x:15,y:13,w:66,h:72}, label:'j1 線の器 + 面の月 (線 6)' },
  j2: { body:`${moonAt(48,28,28,'#e2b271')}${lineBowl(7)}`, bbox:{x:14.5,y:11,w:67,h:74.5}, label:'j2 線の器 + 面の月 (線 7・月 28)' },
  j3: { body:`${moonAt(48,33,26,'#e2b271')}${lineBowl(6)}`, bbox:{x:15,y:15,w:66,h:70}, label:'j3 線の器 + 面の月 (月 26・間 2)' },
};
function tile(k){const m=marks[k];const kk=0.72*96/Math.max(m.bbox.w,m.bbox.h);
 const tx=48-kk*(m.bbox.x+m.bbox.w/2),ty=48-kk*(m.bbox.y+m.bbox.h/2);
 return `<rect width="96" height="96" fill="${G}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${kk.toFixed(4)})">${m.body}</g>`;}
const sq=(x,y,s,b,id)=>`<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs><g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${b}</g></g></g>`;
const keys=['d1','j1','j2','j3'];
const W=760,ROW=190;
const out=keys.map((key,i)=>{const y=16+i*ROW,b=tile(key);
 return `<text x="16" y="${y+18}" font-family="Liberation Sans, sans-serif" font-size="13" font-weight="700" fill="#e9eef7">${i+1}. ${marks[key].label.replace(/[^\x00-\x7F]/g,'').trim()}</text>
 ${sq(16,y+30,150,b,'a'+i)} ${sq(186,y+30,96,b,'b'+i)} ${sq(300,y+30,60,b,'c'+i)} ${sq(378,y+50,40,b,'d'+i)} ${sq(436,y+60,29,b,'e'+i)}`;}).join('\n');
const H=16+keys.length*ROW;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0e1218"/>${out}</svg>`;
writeFileSync('cand6.svg',svg);
writeFileSync('cand6.png',new Resvg(svg,{font:{loadSystemFonts:true}}).render().asPng());
console.log('ok');
