import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { ICONS, squircle } = await import('./icons.mjs');
const items = [['v2  72%', 'v2'], ['v5  72% + up 1.6', 'v5']];
const sizes = [180, 96, 60];
let x = 30; const out = [];
for (const [label, v] of items) {
  out.push(`<text x="${x}" y="34" font-family="Liberation Sans, sans-serif" font-size="13" font-weight="700" fill="#e9eef7">${label}</text>`);
  let cx = x;
  for (const s of sizes) { out.push(squircle(cx, 56, s, ICONS[v](96), `o${v}${s}`)); cx += s + 26; }
  out.push(`<text x="${x}" y="${56 + 180 + 22}" font-family="Liberation Sans, sans-serif" font-size="11" fill="#8b93a1">180 / 96 / 60 px</text>`);
  x += 180 + 96 + 60 + 52 + 60;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x} 300" width="${x}" height="300"><rect width="${x}" height="300" fill="#10141c"/>${out.join('\n')}</svg>`;
writeFileSync('/tmp/atomaton-workspace/design/icon-optical.svg', svg);
writeFileSync('/tmp/atomaton-workspace/design/icon-optical.png', new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
console.log('ok');
