import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { moonAt, BOWL, G, PAPER, AMBER_D, AMBER_L, sq } = await import('./h3.mjs');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';
// h3d: 濃い琥珀の三日月 + 上辺にだけ明るい琥珀のリムライト(明るい方を 2.6 上へずらして重ねる)
const h3d = `${moonAt(48,44,30,AMBER_L)}${moonAt(48,46.6,30,AMBER_D)}<path d="${BOWL}" fill="${PAPER}"/>`.replace(/x/g,'x');
const h3dBody = `${moonAt(48,44,30,AMBER_L)}<path d="${BOWL}" fill="${PAPER}"/><g>${moonAt(48,46.6,30,AMBER_D)}</g>`;
// ただし椀は前に描く必要がある: 月 → 椀 → 月の下半分?
const body = `${moonAt(48,44,30,AMBER_L)}<g>${moonAt(48,46.6,30,AMBER_D)}</g><path d="${BOWL}" fill="${PAPER}"/>`;
const bbox={x:18,y:29,w:60,h:53};
const k=0.72*96/60, tx=48-k*(bbox.x+bbox.w/2), ty=48-k*(bbox.y+bbox.h/2);
const tile=`<rect width="96" height="96" fill="${G}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${body}</g>`;
const W=520;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 260" width="${W}" height="260"><rect width="${W}" height="260" fill="#fff"/>
<text x="20" y="34" font-family="M PLUS Rounded 1c" font-size="14" fill="#1f2a26">h3d 濃い琥珀 + 上辺にリムライト</text>
${sq(20,50,180,tile,'z1')}${sq(220,110,60,tile,'z2')}${sq(300,130,40,tile,'z3')}${sq(360,141,29,tile,'z4')}</svg>`;
writeFileSync('h3d.svg',svg);
writeFileSync('h3d.png',new Resvg(svg,{font:{fontFiles:[FONT],loadSystemFonts:false,defaultFontFamily:'M PLUS Rounded 1c'}}).render().asPng());
console.log('ok');
