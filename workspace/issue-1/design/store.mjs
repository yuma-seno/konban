import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { ICONS, squircle } = await import('./icons.mjs');
// 比較用の他人のアプリ(架空)。マークとは無関係の形・色にしてある。
const generics = {
  a: `<rect width="96" height="96" fill="#f2a03d"/><circle cx="48" cy="48" r="22" fill="#fff" opacity="0.92"/>`,
  b: `<rect width="96" height="96" fill="#7a5cd6"/>${[0,1,2].map(i=>`<rect x="${26+i*16}" y="${26+(i%2)*12}" width="10" height="${40-(i%2)*12}" rx="5" fill="#fff"/>`).join('')}`,
  c: `<rect width="96" height="96" fill="#2f7fd6"/><path d="M48 22 L70 70 H26 Z" fill="#fff" opacity="0.92"/>`,
};

const A = { background:'#f3f1e9', surface:'#fbfaf4', text:'#1f2a26', textMuted:'#55625b',
  border:'#d8d5c7', accent:'#2e6b5c', accentSoft:'#d9e4db', number:'#16453c', notice:'#835422', noticeSoft:'#f5ead7' };
const F = 'Liberation Sans, sans-serif';
const WM = readFileSync('/tmp/atomaton-workspace/publish63/svg/konban-wordmark.svg','utf8');
const wmInner = WM.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const wmVb = WM.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const wordmark = (x, y, h, fill) => `<g transform="translate(${x} ${y}) scale(${(h/wmVb[3]).toFixed(4)}) translate(${-wmVb[0]} ${-wmVb[1]})" fill="${fill}">${wmInner.replace(/fill="#2e6b5c"/g, `fill="${fill}"`)}</g>`;

const searchRow = (x, y, w, body, name, sub, get = true) => `
  <g transform="translate(${x} ${y})">
    ${squircle(0, 0, 60, body, 's'+Math.round(x)+Math.round(y))}
    <text x="74" y="24" font-family="${F}" font-size="15" font-weight="600" fill="#111">${name}</text>
    <text x="74" y="42" font-family="${F}" font-size="12" fill="#6b6b70">${sub}</text>
    <rect x="${w-62}" y="14" width="62" height="28" rx="14" fill="#eef0f2"/>
    <text x="${w-31}" y="32" font-family="${F}" font-size="12" font-weight="700" text-anchor="middle" fill="#0a84ff">GET</text>
    <rect x="0" y="70" width="${w}" height="1" fill="#e4e4e7"/>
  </g>`;

function miniScreen(x, y, w, h) {
  const s = w / 190;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect width="190" height="410" rx="18" fill="${A.background}"/>
    <text x="16" y="34" font-family="${F}" font-size="15" font-weight="700" fill="${A.text}">Tonight</text>
    <text x="16" y="52" font-family="${F}" font-size="10" fill="${A.textMuted}">Tue 12/06</text>
    <rect x="12" y="64" width="166" height="86" rx="10" fill="${A.surface}" stroke="${A.border}"/>
    <text x="26" y="112" font-family="${F}" font-size="30" font-weight="700" fill="${A.number}">1,842</text>
    <text x="112" y="112" font-family="${F}" font-size="11" fill="${A.textMuted}">kcal</text>
    <text x="26" y="134" font-family="${F}" font-size="10" fill="${A.textMuted}">P 118 g  F 54 g  C 210 g</text>
    ${[0,1,2].map(i=>`<rect x="12" y="${156 + i*54}" width="166" height="46" rx="10" fill="${A.surface}" stroke="${A.border}"/>
      <text x="24" y="${174 + i*54}" font-family="${F}" font-size="11" fill="${A.textMuted}">${['breakfast','lunch','dinner'][i]}</text>
      <text x="24" y="${190 + i*54}" font-family="${F}" font-size="12" font-weight="600" fill="${A.text}">${['Oat and yogurt','Chicken rice','Miso salmon'][i]}</text>
      <text x="152" y="${190 + i*54}" font-family="${F}" font-size="11" fill="${A.number}">${[420,660,762][i]}</text>`).join('')}
    <rect x="12" y="358" width="166" height="38" rx="19" fill="${A.accent}"/>
    <text x="95" y="382" font-family="${F}" font-size="13" font-weight="600" text-anchor="middle" fill="${A.surface}">Save tonight</text>
    <rect x="12" y="322" width="166" height="26" rx="8" fill="${A.noticeSoft}"/>
    <text x="24" y="339" font-family="${F}" font-size="9" fill="${A.notice}">2 recipes have no protein source</text>
  </g>`;
}

// 検索結果 3 列(各列で 1 案を 1 番上に置く)
const cols = ['v1','v2','v3'];
const W = 390, GAP = 24;
const rows = cols.map((v, i) => {
  const x = 20 + i * (W + GAP);
  return `<g transform="translate(${x} 56)">
    <rect width="${W}" height="560" fill="#ffffff"/>
    <text x="16" y="-22" font-family="${F}" font-size="15" font-weight="700" fill="#111">${v}</text>
    <rect x="0" y="0" width="${W}" height="44" fill="#f2f2f7"/>
    <text x="16" y="28" font-family="${F}" font-size="14" fill="#6b6b70">konban</text>
    ${searchRow(16, 58, W-32, ICONS[v](96), 'Konban', 'Dinner decided before you get home')}
    ${searchRow(16, 136, W-32, generics.a, 'Kitchen', 'Recipes and shopping lists')}
    ${searchRow(16, 214, W-32, generics.b, 'Pantry', 'Track what you already have')}
    ${searchRow(16, 292, W-32, generics.c, 'Mealboard', 'Weekly meal planning')}
  </g>`;
});

// プロダクトページ(v2 を推奨として)
const prod = `<g transform="translate(${20 + 3*(W+GAP)} 56)">
  <rect width="${W}" height="560" fill="#ffffff"/>
  <text x="0" y="-22" font-family="${F}" font-size="15" font-weight="700" fill="#111">product page</text>
  ${squircle(16, 12, 116, ICONS.v2(96), 'prod')}
  ${wordmark(148, 22, 30, '#1f2a26')}
  <text x="148" y="76" font-family="${F}" font-size="12" fill="#6b6b70">Dinner decided before</text>
  <text x="148" y="92" font-family="${F}" font-size="12" fill="#6b6b70">you get home</text>
  <rect x="148" y="104" width="70" height="28" rx="14" fill="#0a84ff"/>
  <text x="183" y="122" font-family="${F}" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">GET</text>
  <text x="16" y="164" font-family="${F}" font-size="11" fill="#6b6b70">4.8  *****   120 ratings</text>
  <rect x="0" y="180" width="${W}" height="1" fill="#e4e4e7"/>
  ${miniScreen(16, 200, 168, 362)}
  ${miniScreen(196, 200, 168, 362)}
  <text x="16" y="584" font-family="${F}" font-size="12" fill="#111">What's new</text>
</g>`;

const totalW = 40 + 3*(W+GAP) + W, totalH = 56 + 600;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <rect width="${totalW}" height="${totalH}" fill="#f7f7f9"/>
  ${rows.join('\n')}
  ${prod}
</svg>`;
writeFileSync('/tmp/atomaton-workspace/design/store-sheet.svg', svg);
writeFileSync('/tmp/atomaton-workspace/design/store-sheet.png', new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
console.log('store sheet ok');
