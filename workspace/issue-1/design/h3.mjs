import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';

export const MOON = 'M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z';
export const MC = { x: 49.69, y: 30.76, d: 27.75 };
export const moonAt=(cx,cy,D,fill)=>{const k=D/MC.d;
  return `<g transform="translate(${(cx-k*MC.x).toFixed(2)} ${(cy-k*MC.y).toFixed(2)}) scale(${k.toFixed(4)})"><path d="${MOON}" fill="${fill}"/></g>`;};
export const BOWL = 'M 18 52 C 18 69 25 80 37 82 H 59 C 71 80 78 69 78 52 Z';
export const G = '#1f4d42', PAPER = '#f3f1e9', AMBER_D = '#b8792e', AMBER_L = '#e2b271';

export const MARKS = {
  d1: { bbox:{x:18,y:16,w:60,h:66}, label:'d1 月は上のまま・寸法を揃えた',
        body:(id)=>`${moonAt(48,31,30,AMBER_L)}<path d="${BOWL}" fill="${PAPER}"/>` },
  h:  { bbox:{x:18,y:35,w:60,h:47}, label:'h 月が縁の後ろ(沈む)',
        body:(id)=>`<circle cx="48" cy="52" r="17" fill="${AMBER_L}"/><path d="${BOWL}" fill="${PAPER}"/>` },
  h2: { bbox:{x:18,y:52,w:60,h:30}, label:'h2 三日月が椀の中',
        body:(id)=>`<path d="${BOWL}" fill="${PAPER}"/>${moonAt(48,66,23,AMBER_D)}` },
  h3a:{ bbox:{x:18,y:29,w:60,h:53}, label:'h3a 前(抜き線 2.2)',
        body:(id)=>`${moonAt(48,44,30,AMBER_L)}<path d="${BOWL}" fill="${PAPER}"/>`+
          `<g transform="translate(${(48-1.0811*MC.x).toFixed(2)} ${(44-1.0811*MC.y).toFixed(2)}) scale(1.0811)"><path d="${MOON}" fill="none" stroke="${G}" stroke-width="2.2" stroke-linejoin="round"/></g>` },
  h3b:{ bbox:{x:18,y:29,w:60,h:53}, label:'h3b 前(縁から下を濃い琥珀に)',
        body:(id)=>`${moonAt(48,44,30,AMBER_L)}<path d="${BOWL}" fill="${PAPER}"/><defs><clipPath id="cl${id}"><path d="${BOWL}"/></clipPath></defs><g clip-path="url(#cl${id})">${moonAt(48,44,30,AMBER_D)}</g>` },
  h3e:{ bbox:{x:18,y:29,w:60,h:53}, label:'h3 三日月が前面に重なる',
        body:(id)=>`<path d="${BOWL}" fill="${PAPER}"/>${moonAt(48,44,30,AMBER_D)}` },
  h3c:{ bbox:{x:18,y:29,w:60,h:53}, label:'h3c 前(地の色で抜く)',
        body:(id)=>`<path d="${BOWL}" fill="${PAPER}"/><defs><clipPath id="cl${id}"><path d="${BOWL}"/></clipPath></defs><g clip-path="url(#cl${id})">${moonAt(48,44,30,G)}</g>` },
};
export function tile(key, h=0.72) {
  const m = MARKS[key]; const k = h*96/Math.max(m.bbox.w, m.bbox.h);
  const tx = 48 - k*(m.bbox.x + m.bbox.w/2), ty = 48 - k*(m.bbox.y + m.bbox.h/2);
  return `<rect width="96" height="96" fill="${G}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${m.body(key)}</g>`;
}
export const sq=(x,y,s,b,id)=>`<defs><clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath></defs><g transform="translate(${x} ${y})"><g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${b}</g></g></g>`;

if (process.argv[1].endsWith('h3.mjs')) {
  const keys=['d1','h2','h3a','h3b','h3c'];
  const W=940, ROW=180;
  const out=keys.map((key,i)=>{const y=16+i*ROW,b=tile(key);
   return `<text x="16" y="${y+18}" font-family="M PLUS Rounded 1c" font-size="15" font-weight="700" fill="#f2f6f4">${MARKS[key].label}</text>
   ${sq(16,y+28,130,b,'a'+i)} ${sq(170,y+28,96,b,'b'+i)} ${sq(284,y+28,60,b,'c'+i)} ${sq(358,y+46,40,b,'d'+i)} ${sq(412,y+56,29,b,'e'+i)}`;}).join('\n');
  const H=16+keys.length*ROW;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0d1211"/>${out}</svg>`;
  writeFileSync('h3.svg',svg);
  writeFileSync('h3.png',new Resvg(svg,{font:{fontFiles:[FONT],loadSystemFonts:false,defaultFontFamily:'M PLUS Rounded 1c'}}).render().asPng());
  console.log('ok');
}
