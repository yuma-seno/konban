// SVG -> PNG。@resvg/resvg-js は /tmp/render-tools 側に入れてある(リポジトリにも
// workspace にも置かない: バイナリが workspace の上限を食う)。
// 使い方: node render.mjs in.svg out.png 256 [background]
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');

const [svgPath, pngPath, width, background] = process.argv.slice(2);
const svg = readFileSync(svgPath);
const resvg = new Resvg(svg, {
  fitTo: { mode: 'width', value: Number(width) },
  background: background || undefined,
  font: { loadSystemFonts: true },
});
const png = resvg.render().asPng();
writeFileSync(pngPath, png);
console.log(`${pngPath} ${resvg.width}x${resvg.height} ${png.length}B`);
