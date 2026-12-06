import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const [svgPath, pngPath, width, bg] = process.argv.slice(2);
const w = Number(width);
let svg = readFileSync(svgPath, 'utf8');
// 明示の width/height を SVG に与える(resvg-js の fitTo は効かなかった)
svg = svg.replace(/<svg([^>]*)>/, (m, attrs) => {
  const a = attrs.replace(/\s(width|height)="[^"]*"/g, '');
  return `<svg${a} width="${w}" height="${w}">`;
});
const img = new Resvg(svg, { background: bg||undefined, font:{loadSystemFonts:true} }).render();
const png = img.asPng();
writeFileSync(pngPath, png);
console.log(`${pngPath} ${img.width}x${img.height}`);
