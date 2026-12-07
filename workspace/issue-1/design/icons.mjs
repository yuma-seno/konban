// アイコン案と、ホーム画面・ストアでの合成。座標は pt。
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');

const MOON = 'M 48.77 17.05 A 14 14 0 1 0 63.5 34.72 A 11.5 11.5 0 1 1 48.77 17.05 Z';
const BOWL = 'M 18 52 H 78 C 78 68 66 80 58 81 H 38 C 30 80 18 68 18 52 Z';
const TEAL = '#2e6b5c', PAPER = '#f3f1e9', AMBER = '#b8792e', AMBER_L = '#e2b271';

// マークを 96 の升目に置く。h = 絵の高さの割合、色は差し替え可
function markIn(box, { h = 0.72, dy = 0, moon = AMBER_L, bowl = PAPER, ground = TEAL } = {}) {
  const k = (h * box) / 64.12;
  const tx = box / 2 - k * 47.82, ty = box / 2 - k * 48.94 + dy;
  return `<rect width="${box}" height="${box}" fill="${ground}"/>
  <g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">
    <path d="${MOON}" fill="${moon}"/><path d="${BOWL}" fill="${bowl}"/>
  </g>`;
}
export const ICONS = {
  // いまの案: 青緑の地に、絵は 56%
  v1: (b) => markIn(b, { h: 0.56, moon: AMBER_L, bowl: PAPER, ground: TEAL }),
  // 絵を 72% に大きく
  v2: (b) => markIn(b, { h: 0.72, moon: AMBER_L, bowl: PAPER, ground: TEAL }),
  // 紙色の地に青緑の椀
  v3: (b) => markIn(b, { h: 0.72, moon: AMBER, bowl: TEAL, ground: PAPER }),
  // 絵を 80% まで
  v4: (b) => markIn(b, { h: 0.80, moon: AMBER_L, bowl: PAPER, ground: TEAL }),
  // 72% のまま、椀の重さぶんを上へ 1.6 単位だけ光学的に補正
  v5: (b) => markIn(b, { h: 0.72, dy: -1.6, moon: AMBER_L, bowl: PAPER, ground: TEAL }),
};
const squircle = (x, y, s, body, id) => `
  <g transform="translate(${x} ${y})">
    <clipPath id="${id}"><rect width="${s}" height="${s}" rx="${(s*0.224).toFixed(2)}"/></clipPath>
    <g clip-path="url(#${id})"><g transform="scale(${(s/96).toFixed(4)})">${body}</g></g>
  </g>`;

// 他のアプリのアイコン(架空。色と形だけで、実在のブランドは描かない)
const glyph = {
  mail: (s) => `<rect x="${s*.22}" y="${s*.32}" width="${s*.56}" height="${s*.36}" rx="${s*.05}" fill="none" stroke="#fff" stroke-width="${s*.055}"/><path d="M${s*.24} ${s*.35} L${s*.5} ${s*.55} L${s*.76} ${s*.35}" fill="none" stroke="#fff" stroke-width="${s*.055}" stroke-linecap="round"/>`,
  notes: (s) => [0.28,0.42,0.56].map((y,i)=>`<rect x="${s*.24}" y="${s*(y)}" width="${s*(i===0?0.52:0.4)}" height="${s*.05}" rx="${s*.025}" fill="#8a7020" opacity="0.8"/>`).join(''),
  music: (s) => `<circle cx="${s*.5}" cy="${s*.58}" r="${s*.17}" fill="#fff"/><rect x="${s*.62}" y="${s*.26}" width="${s*.05}" height="${s*.32}" rx="${s*.025}" fill="#fff"/>`,
  camera: (s) => `<circle cx="${s*.5}" cy="${s*.52}" r="${s*.17}" fill="none" stroke="#fff" stroke-width="${s*.06}"/><rect x="${s*.32}" y="${s*.2}" width="${s*.16}" height="${s*.08}" rx="${s*.04}" fill="#fff"/>`,
  maps: (s) => `<path d="M${s*.2} ${s*.75} Q${s*.42} ${s*.5} ${s*.5} ${s*.3} Q${s*.58} ${s*.5} ${s*.8} ${s*.75}" fill="none" stroke="#fff" stroke-width="${s*.06}" stroke-linecap="round"/>`,
  photos: (s) => [...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<circle cx="${(s*.5+Math.cos(a)*s*.16).toFixed(2)}" cy="${(s*.5+Math.sin(a)*s*.16).toFixed(2)}" r="${s*.09}" fill="${['#f5b400','#f5b400','#f07b3f','#e94b4b','#b05cd6','#4b7be9','#3fb98c','#7ac943'][i]}"/>`;}).join(''),
  clock: (s) => `<circle cx="${s*.5}" cy="${s*.5}" r="${s*.3}" fill="#fff"/><path d="M${s*.5} ${s*.5} V${s*.32} M${s*.5} ${s*.5} H${s*.64}" stroke="#111" stroke-width="${s*.045}" stroke-linecap="round"/>`,
  messages: (s) => `<path d="M${s*.26} ${s*.34} h${s*.48} a${s*.06} ${s*.06} 0 0 1 ${s*.06} ${s*.06} v${s*.2} a${s*.06} ${s*.06} 0 0 1 -${s*.06} ${s*.06} h${s*.28} l${s*.1} ${s*.1} v-${s*.1} a${s*.06} ${s*.06} 0 0 1 -${s*.06} -${s*.06} v-${s*.2} a${s*.06} ${s*.06} 0 0 1 ${s*.06} -${s*.06} z" fill="#fff"/>`,
  calendar: (s) => `<rect x="${s*.24}" y="${s*.3}" width="${s*.52}" height="${s*.44}" rx="${s*.06}" fill="#fff"/><rect x="${s*.24}" y="${s*.3}" width="${s*.52}" height="${s*.12}" fill="#e0554a"/><text x="${s*.5}" y="${s*.66}" font-family="Liberation Sans, sans-serif" font-size="${s*.22}" font-weight="700" text-anchor="middle" fill="#333">18</text>`,
  settings: (s) => `<circle cx="${s*.5}" cy="${s*.5}" r="${s*.2}" fill="none" stroke="#fff" stroke-width="${s*.08}"/><circle cx="${s*.5}" cy="${s*.5}" r="${s*.08}" fill="#fff"/>`,
  health: (s) => `<path d="M${s*.5} ${s*.7} C${s*.2} ${s*.5} ${s*.28} ${s*.24} ${s*.5} ${s*.36} C${s*.72} ${s*.24} ${s*.8} ${s*.5} ${s*.5} ${s*.7} Z" fill="#f0546a"/>`,
  books: (s) => `<rect x="${s*.26}" y="${s*.28}" width="${s*.2}" height="${s*.44}" rx="${s*.04}" fill="#fff"/><rect x="${s*.52}" y="${s*.34}" width="${s*.2}" height="${s*.38}" rx="${s*.04}" fill="#fff" opacity="0.85"/>`,
};
const APPS = [
  ['Mail', '#3b7bf0', glyph.mail], ['Notes', '#f7d154', glyph.notes], ['Music', '#e8506e', glyph.music], ['Camera', '#5a5c63', glyph.camera],
  ['Maps', '#4aa06a', glyph.maps], ['Photos', '#ffffff', glyph.photos], ['Clock', '#1b1d21', glyph.clock], ['Messages', '#4cc46a', glyph.messages],
  ['Calendar', '#ffffff', glyph.calendar], ['Settings', '#8b8f96', glyph.settings], ['Health', '#ffffff', glyph.health], ['Books', '#f08a3c', glyph.books],
];

function homeScreen(iconBody, { wallpaper = 'url(#wall)', placeAt = 5 } = {}) {
  const W = 390, H = 844, S = 60, GX = 27, GY = 34, X0 = 24, Y0 = 96;
  let idx = 0; const cells = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
    const x = X0 + c * (S + GX), y = Y0 + r * (S + GY);
    if (idx === placeAt) cells.push(squircle(x, y, S, iconBody, 'konban'));
    else { const [name, base, g] = APPS[idx % APPS.length];
      cells.push(`${squircle(x, y, S, `<rect width="96" height="96" fill="${base}"/>${g(96)}`, 'a'+idx)}
        <text x="${x + S/2}" y="${y + S + 15}" font-family="Liberation Sans, sans-serif" font-size="11" fill="#fff" text-anchor="middle">${name}</text>`); }
    cells.push(idx === placeAt ? `<text x="${x + S/2}" y="${y + S + 15}" font-family="Liberation Sans, sans-serif" font-size="11" fill="#fff" text-anchor="middle">Konban</text>` : '');
    idx++;
  }
  const dock = [0,1,2,3].map((i) => { const [name, base, g] = APPS[(i + 7) % APPS.length];
    return squircle(20 + i * (S + GX), 740, S, `<rect width="96" height="96" fill="${base}"/>${g(96)}`, 'd'+i); }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs><linearGradient id="wall" x1="0" y1="0" x2="0.4" y2="1">
    <stop offset="0" stop-color="#243050"/><stop offset="0.55" stop-color="#3a4a6b"/><stop offset="1" stop-color="#1c2438"/>
  </linearGradient></defs>
  <rect width="${W}" height="${H}" fill="${wallpaper}"/>
  <text x="24" y="40" font-family="Liberation Sans, sans-serif" font-size="15" font-weight="700" fill="#fff">9:41</text>
  <g fill="#fff" opacity="0.9"><rect x="300" y="30" width="3" height="6" rx="1"/><rect x="306" y="27" width="3" height="9" rx="1"/><rect x="312" y="24" width="3" height="12" rx="1"/><rect x="318" y="21" width="3" height="15" rx="1"/><rect x="330" y="24" width="22" height="11" rx="3" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.7"/><rect x="332" y="26" width="16" height="7" rx="2"/></g>
  ${cells.join('\n')}
  <rect x="14" y="726" width="${W-28}" height="98" rx="30" fill="#ffffff" opacity="0.16"/>
  ${dock}
  <circle cx="${W/2 - 8}" cy="826" r="3.5" fill="#fff"/><circle cx="${W/2}" cy="826" r="3.5" fill="#fff" opacity="0.4"/>
  </svg>`;
}
export { squircle, markIn };

// ホーム画面 3 案
const W = 390, H = 844;
const labels = {
  v1: 'v1  56%',
  v2: 'v2  72%',
  v4: 'v4  80%',
};
const parts = ['v1','v2','v4'].map((v, i) => {
  const svg = homeScreen(ICONS[v](96));
  writeFileSync(`/tmp/atomaton-workspace/design/home-${v}.svg`, svg);
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<g transform="translate(${20 + i*(W+20)} 64)">${inner.replace(/url\(#wall\)/g, 'url(#wall'+i+')')}</g>
    <text x="${20 + i*(W+20)}" y="50" font-family="Liberation Sans, sans-serif" font-size="15" font-weight="700" fill="#e9eef7">${labels[v].replace(/[^\x00-\x7F]/g,'').trim()}</text>`;
});
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${20 + 3*(W+20)} ${64+H+20}" width="${20 + 3*(W+20)}" height="${64+H+20}">
  <defs>
    <linearGradient id="wall0" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#243050"/><stop offset="0.55" stop-color="#3a4a6b"/><stop offset="1" stop-color="#1c2438"/></linearGradient>
    <linearGradient id="wall1" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#243050"/><stop offset="0.55" stop-color="#3a4a6b"/><stop offset="1" stop-color="#1c2438"/></linearGradient>
    <linearGradient id="wall2" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#243050"/><stop offset="0.55" stop-color="#3a4a6b"/><stop offset="1" stop-color="#1c2438"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#10141c"/>
  ${parts.join('')}
</svg>`;
writeFileSync('/tmp/atomaton-workspace/design/home-sheet.svg', sheet);
writeFileSync('/tmp/atomaton-workspace/design/home-sheet.png', new Resvg(sheet, { font: { loadSystemFonts: true } }).render().asPng());
console.log('home sheet ok');
