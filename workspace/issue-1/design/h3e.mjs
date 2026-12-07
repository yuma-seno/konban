import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { moonAt, BOWL, G, PAPER, AMBER_D, sq } = await import('./h3.mjs');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';
// h3e: 椀の上に、濃い琥珀の三日月を 1 色で重ねる(椀を先に描く = 月が前)
const body = `<path d="${BOWL}" fill="${PAPER}"/>${moonAt(48,44,30,AMBER_D)}`;
const bbox={x:18,y:29,w:60,h:53};
const k=0.72*96/60, tx=48-k*(bbox.x+bbox.w/2), ty=48-k*(bbox.y+bbox.h/2);
const tile=`<rect width="96" height="96" fill="${G}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${body}</g>`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 260" width="520" height="260"><rect width="520" height="260" fill="#fff"/>
<text x="20" y="34" font-family="M PLUS Rounded 1c" font-size="14" fill="#1f2a26">h3e 1 色(#b8792e)で椀の上に重ねる</text>
${sq(20,50,180,tile,'z1')}${sq(220,110,60,tile,'z2')}${sq(300,130,40,tile,'z3')}${sq(360,141,29,tile,'z4')}</svg>`;
writeFileSync('h3e.svg',svg);
writeFileSync('h3e.png',new Resvg(svg,{font:{fontFiles:[FONT],loadSystemFonts:false,defaultFontFamily:'M PLUS Rounded 1c'}}).render().asPng());
console.log('ok');
