import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { ICONS, squircle } = await import('./icons.mjs');
const sizes = [180, 120, 60, 40, 29];
const rows = [
  { bg: '#ffffff', label: 'on white (store page)' },
  { bg: '#10141c', label: 'on dark (home screen)' },
  { bg: '#3a4a6b', label: 'on wallpaper' },
];
const W = 760;
let y = 56; const out = [];
for (const [ri, r] of rows.entries()) {
  out.push(`<text x="16" y="${y - 12}" font-family="Liberation Sans, sans-serif" font-size="12" fill="#9aa4b2">${r.label}</text>`);
  out.push(`<rect x="16" y="${y}" width="${W - 32}" height="200" fill="${r.bg}"/>`);
  let x = 40;
  for (const s of sizes) {
    out.push(squircle(x, y + (200 - s) / 2, s, ICONS.v2(96), `st${ri}${s}`));
    out.push(`<text x="${x + s/2}" y="${y + 200 - 8}" font-family="Liberation Sans, sans-serif" font-size="10" fill="#8b93a1" text-anchor="middle">${s}px</text>`);
    x += s + 60;
  }
  y += 226;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${y}" width="${W}" height="${y}"><rect width="${W}" height="${y}" fill="#1a1f27"/>${out.join('\n')}</svg>`;
writeFileSync('/tmp/atomaton-workspace/design/icon-strip.svg', svg);
writeFileSync('/tmp/atomaton-workspace/design/icon-strip.png', new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
console.log('strip ok');
