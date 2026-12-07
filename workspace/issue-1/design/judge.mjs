import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { MARKS, tile, sq } = await import('./h3.mjs');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';
const keys=['d1','h','h2','h3b'];
const W=4*220+40, out=keys.map((k,i)=>{
  const x=20+i*220; const b=tile(k);
  return `<g transform="translate(${x} 60)">${sq(0,0,200,b,'j'+i)}</g>
  <text x="${x}" y="46" font-family="M PLUS Rounded 1c" font-size="14" font-weight="700" fill="#1f2a26">${k}</text>`;
}).join('\n');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 300" width="${W}" height="300"><rect width="${W}" height="300" fill="#ffffff"/>${out}</svg>`;
writeFileSync('judge.png', new Resvg(svg,{font:{fontFiles:[FONT],loadSystemFonts:false,defaultFontFamily:'M PLUS Rounded 1c'}}).render().asPng());
console.log('ok');
