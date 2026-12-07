import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';

const MOON = 'M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z';
const MC = { x: 49.69, y: 30.76, d: 27.75 };
const moonAt = (cx,cy,D,fill)=>{const k=D/MC.d;
  return `<g transform="translate(${(cx-k*MC.x).toFixed(2)} ${(cy-k*MC.y).toFixed(2)}) scale(${k.toFixed(4)})"><path d="${MOON}" fill="${fill}"/></g>`;};
const OLD_BOWL = 'M 18 52 H 78 C 78 68 66 80 58 81 H 38 C 30 80 18 68 18 52 Z';
const LINE = 'M 18 52 C 18 69 25 80 37 82 H 59 C 71 80 78 69 78 52';
const SOLID = `${LINE} Z`;
const G = '#1f4d42';
const lineBowl = w => `<path d="${LINE}" fill="none" stroke="#f3f1e9" stroke-width="${w}" stroke-linecap="round"/>`;

const rows = [
  { label:'いまの案', note:'間 7.1 / 月 27.4 / 椀 59.6×28.9 / 地 5.50:1', ground:'#2e6b5c',
    body:`<g transform="translate(-3.55 -4.75) scale(1.078)"><path d="${MOON}" fill="#e2b271"/><path d="${OLD_BOWL}" fill="#f3f1e9"/></g>`, bbox:{x:15.5,y:12.8,w:64.3,h:69.1} },
  { label:'d1 比率を揃える(推奨)', note:'月 30 = 椀の深さ / 間 6 = 月の 1/5 / 椀 60×30 / 地 8.45:1', ground:G,
    body:`${moonAt(48,31,30,'#e2b271')}<path d="${SOLID}" fill="#f3f1e9"/>`, bbox:{x:18,y:16,w:60,h:66} },
  { label:'h 月を縁の後ろへ', note:'接して 1 つの塊。ただし三日月が欠けて「日の出」に見える', ground:G,
    body:`<circle cx="48" cy="52" r="17" fill="#e2b271"/><path d="${SOLID}" fill="#f3f1e9"/>`, bbox:{x:18,y:35,w:60,h:47} },
  { label:'i 月を椀の中へ', note:'1 つの塊になるが、60px で琥珀の染みになる', ground:G,
    body:`<path d="${SOLID}" fill="#f3f1e9"/>${moonAt(48,69,21,'#b8792e')}`, bbox:{x:18,y:52,w:60,h:30} },
  { label:'線で描いた椀(却下)', note:'60px 以下で口が笑顔に見え、器に戻らない', ground:G,
    body:`${moonAt(48,29,28,'#e2b271')}${lineBowl(6.4)}`, bbox:{x:15,y:13,w:66,h:71} },
];
function tile(r){const k=0.72*96/Math.max(r.bbox.w,r.bbox.h);
  const tx=48-k*(r.bbox.x+r.bbox.w/2), ty=48-k*(r.bbox.y+r.bbox.h/2);
  return `<rect width="96" height="96" fill="${r.ground}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${r.body}</g>`;}
const sq=(x,y,s,b,id)=>`<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs><g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${b}</g></g></g>`;
const W=940, ROW=200, TOP=64;
const out = rows.map((r,i)=>{
  const y=TOP+i*ROW, b=tile(r);
  return `<text x="20" y="${y+6}" font-family="M PLUS Rounded 1c" font-size="19" font-weight="700" fill="#f2f6f4">${r.label}</text>
  <text x="20" y="${y+27}" font-family="M PLUS Rounded 1c" font-size="12.5" fill="#93a4a0">${r.note}</text>
  ${sq(20,y+38,130,b,'a'+i)} ${sq(176,y+38,96,b,'b'+i)} ${sq(292,y+38,60,b,'c'+i)} ${sq(366,y+56,40,b,'d'+i)} ${sq(420,y+66,29,b,'e'+i)}
  <text x="176" y="${y+164}" font-family="M PLUS Rounded 1c" font-size="11" fill="#7d8d89">130 / 96 / 60 / 40 / 29 px</text>`;
}).join('\n');
const H = TOP + rows.length*ROW + 16;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0d1211"/>${out}</svg>`;
writeFileSync('sheet-icon.svg', svg);
writeFileSync('sheet-icon.png', new Resvg(svg,{font:{fontFiles:[FONT],loadSystemFonts:false,defaultFontFamily:'M PLUS Rounded 1c'}}).render().asPng());
console.log('ok', W, H);
