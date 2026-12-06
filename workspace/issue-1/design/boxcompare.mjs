import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const moon = '<path d="M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z" fill="#b8792e"/>';
const bowl = '<path d="M 18 52 H 78 C 78 68 66 80 58 81 H 38 C 30 80 18 68 18 52 Z" fill="#2e6b5c"/>';
const S = 220, PAD = 26, GAP = 30;
const cols = [
  { label: 'as drawn (fills 66%)', g: `<g>${moon}${bowl}</g>` },
  { label: 'tight (fills 87%)', g: `<g transform="translate(48 48) scale(1.31) translate(-47.82 -48.75)">${moon}${bowl}</g>` },
];
const W = PAD*2 + S*cols.length + GAP*(cols.length-1);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${S+PAD*2+40}" width="${W}" height="${S+PAD*2+40}">
 <rect width="${W}" height="${S+PAD*2+40}" fill="#ffffff"/>
 ${cols.map((c,i)=>`
  <g transform="translate(${PAD + i*(S+GAP)} ${PAD})">
    <rect width="${S}" height="${S}" fill="#f3f1e9"/>
    <rect x="0.5" y="0.5" width="${S-1}" height="${S-1}" fill="none" stroke="#c9c5b6" stroke-dasharray="4 4"/>
    <g transform="scale(${S/96})">${c.g}</g>
    <text x="0" y="${S+22}" font-family="Liberation Sans, sans-serif" font-size="13" fill="#1f2a26">${c.label}</text>
  </g>`).join('')}
 <text x="${PAD}" y="${S+PAD*2+14}" font-family="Liberation Sans, sans-serif" font-size="11" fill="#55625b">dashed line = the 96 canvas edge</text>
</svg>`;
writeFileSync('konban-box-compare.svg', svg);
writeFileSync('r63-box-compare.png', new Resvg(svg, {font:{loadSystemFonts:true}}).render().asPng());
console.log('ok');
