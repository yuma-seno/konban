import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { ICONS, squircle } = await import('./icons.mjs');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';

const MOON = 'M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z';
const MC = { x: 49.69, y: 30.76, d: 27.75 };
const moonAt=(cx,cy,D,fill)=>{const k=D/MC.d;
  return `<g transform="translate(${(cx-k*MC.x).toFixed(2)} ${(cy-k*MC.y).toFixed(2)}) scale(${k.toFixed(4)})"><path d="${MOON}" fill="${fill}"/></g>`;};
const SOLID = 'M 18 52 C 18 69 25 80 37 82 H 59 C 71 80 78 69 78 52 Z';
const d1 = `<rect width="96" height="96" fill="#1f4d42"/><g transform="translate(-2.26 -3.31) scale(1.047)">${moonAt(48,31,30,'#e2b271')}<path d="${SOLID}" fill="#f3f1e9"/></g>`;

// homeScreen 相当を、アイコン本体だけ差し替えて 2 枚
const W = 390, H = 844;
function screen(iconBody) {
  const src = ICONS.v2(96); // 構造だけ借りる
  return genHome(iconBody);
}
// icons.mjs の homeScreen は非公開なので、ここで同じ配置を組む
const APPS = [['Mail','#3b7bf0'],['Notes','#f7d154'],['Music','#e8506e'],['Camera','#5a5c63'],['Maps','#4aa06a'],['Photos','#ffffff'],['Clock','#1b1d21'],['Messages','#4cc46a'],['Calendar','#ffffff'],['Settings','#8b8f96'],['Health','#ffffff'],['Books','#f08a3c']];
const glyphs = ['M 30 40 h 36 a 6 6 0 0 1 6 6 v 20 l -8 8 h -34 z','M 30 36 h 36 v 44 h -36 z','M 40 66 V 34 l 16 10 -16 10 z','M 32 44 h 32 v 20 h -32 z','M 48 30 L 66 62 H 30 Z','M 48 48 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0','M 48 48 m -16 0 a 16 16 0 1 0 32 0 a 16 16 0 1 0 -32 0','M 32 40 h 32 v 18 h -18 l -14 8 z','M 32 36 h 32 v 28 h -32 z','M 48 48 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0','M 48 58 C 32 48 34 34 48 42 C 62 34 64 48 48 58 Z','M 34 34 h 10 v 32 h -10 z M 50 38 h 10 v 28 h -10 z'];
function genHome(iconBody, at = 5) {
  const S = 60, GX = 27, GY = 34, X0 = 24, Y0 = 96;
  let idx = 0; const cells = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
    const x = X0 + c*(S+GX), y = Y0 + r*(S+GY);
    if (idx === at) { cells.push(squircle(x, y, S, iconBody, 'kb')); cells.push(`<text x="${x+S/2}" y="${y+S+15}" font-family="Helvetica, sans-serif" font-size="11" fill="#fff" text-anchor="middle">Konban</text>`); }
    else { const [name, base] = APPS[idx % APPS.length];
      cells.push(`${squircle(x, y, S, `<rect width="96" height="96" fill="${base}"/><path d="${glyphs[idx % glyphs.length]}" fill="${base === '#ffffff' ? '#c9ccd2' : '#ffffff'}" opacity="0.95"/>`, 'a'+idx)}<text x="${x+S/2}" y="${y+S+15}" font-family="Helvetica, sans-serif" font-size="11" fill="#fff" text-anchor="middle">${name}</text>`); }
    idx++;
  }
  const dock = [0,1,2,3].map(i => { const [, base] = APPS[(i+7)%APPS.length];
    return squircle(20 + i*(S+GX), 740, S, `<rect width="96" height="96" fill="${base}"/><path d="${glyphs[(i+7)%glyphs.length]}" fill="#ffffff" opacity="0.95"/>`, 'd'+i); }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <text x="24" y="40" font-family="Helvetica, sans-serif" font-size="15" font-weight="700" fill="#fff">9:41</text>
  ${cells.join('\n')}
  <rect x="20" y="726" width="${W-40}" height="86" rx="26" fill="#ffffff" opacity="0.18"/>
  ${dock}</svg>`;
}
const panels = [
  { label: 'いまの案', body: ICONS.v2(96), g: '#2e6b5c' },
  { label: 'd1 比率を揃えた案', body: d1, g: '#1f4d42' },
];
const inner = panels.map((p, i) => {
  const svg = genHome(p.body).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<g transform="translate(${20 + i*(W+20)} 64)">${svg.replace(/url\(#wall\)/g, 'url(#wall'+i+')')}</g>
  <text x="${20 + i*(W+20)}" y="50" font-family="M PLUS Rounded 1c" font-size="16" font-weight="700" fill="#e9eef7">${p.label}</text>`;
});
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${20 + 2*(W+20)} ${64+H+20}" width="${20 + 2*(W+20)}" height="${64+H+20}">
<defs>
<linearGradient id="wall0" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#243050"/><stop offset="0.55" stop-color="#3a4a6b"/><stop offset="1" stop-color="#1c2438"/></linearGradient>
<linearGradient id="wall1" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#243050"/><stop offset="0.55" stop-color="#3a4a6b"/><stop offset="1" stop-color="#1c2438"/></linearGradient>
</defs>
<rect width="100%" height="100%" fill="#10141c"/>
${inner.join('')}</svg>`;
writeFileSync('home-compare.svg', sheet);
writeFileSync('home-compare.png', new Resvg(sheet, { font: { fontFiles: [FONT], loadSystemFonts: true, defaultFontFamily: 'M PLUS Rounded 1c' } }).render().asPng());
console.log('ok');
