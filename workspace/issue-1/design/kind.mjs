// 比較用: システムフォントで「コンバン」を描いた参照画像
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="140" viewBox="0 0 260 70">
 <rect width="260" height="70" fill="#ffffff"/>
 <text x="10" y="52" font-size="52" font-family="Noto Sans CJK JP, Noto Sans JP, IPAPGothic, sans-serif" fill="#2e6b5c">コンバン</text>
</svg>`;
writeFileSync('ref-word.png', new Resvg(svg, { font:{loadSystemFonts:true} }).render().asPng());
console.log('ok');
