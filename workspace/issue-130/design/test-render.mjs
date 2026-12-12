import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const require = createRequire('/home/runner/work/_temp/node_modules/');
const { Resvg } = require('@resvg/resvg-js');
const fontDir = '/home/runner/work/_temp/node_modules/@expo-google-fonts/noto-sans-jp';
const fonts = ['400Regular/NotoSansJP_400Regular.ttf','500Medium/NotoSansJP_500Medium.ttf','600SemiBold/NotoSansJP_600SemiBold.ttf','700Bold/NotoSansJP_700Bold.ttf'].map(f => `${fontDir}/${f}`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="200" viewBox="0 0 390 200">
<rect width="390" height="200" fill="#f3f1e9"/>
<text x="24" y="50" font-family="Noto Sans JP" font-size="24" font-weight="600" fill="#1f2a26">コンバン 12月12日</text>
<text x="24" y="90" font-family="Noto Sans JP" font-size="14" font-weight="400" fill="#55625b">記録はいりません。提案どおりに食べるだけ。</text>
<rect x="24" y="110" width="342" height="56" rx="16" fill="#2e6b5c"/>
<text x="195" y="145" text-anchor="middle" font-family="Noto Sans JP" font-size="16" font-weight="600" fill="#fbfaf4">パスキーで始める</text>
<circle cx="330" cy="60" r="20" fill="none" stroke="#2e6b5c" stroke-width="2"/>
<path d="M318 60 l8 8 l16 -16" fill="none" stroke="#2e6b5c" stroke-width="2" stroke-linecap="round"/>
</svg>`;
writeFileSync('/tmp/atomaton-workspace/design/out/test.svg', svg);
const img = new Resvg(svg, { fitTo: { mode: 'width', value: 780 }, font: { fontFiles: fonts, loadSystemFonts: true, defaultFontFamily: 'Noto Sans JP' } }).render();
writeFileSync('/tmp/atomaton-workspace/design/out/test.png', img.asPng());
console.log('ok', img.width, img.height, img.asPng().length);
