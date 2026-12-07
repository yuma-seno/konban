import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { MARKS, tile, sq } = await import('./h3.mjs');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';
const opt = { font: { fontFiles: [FONT], loadSystemFonts: false, defaultFontFamily: 'M PLUS Rounded 1c' } };

// ---- A: サイズ比較
const keys = ['d1','h','h2','h3e'];
const labels = { d1:'d1 月は上のまま', h:'h 月が縁の後ろ', h2:'h2 三日月が椀の中', h3e:'h3 三日月が前面に重なる' };
const notes = { d1:'間 6。いちばん素直で、小さいサイズでも崩れない', h:'接して 1 つの塊。ただし三日月が欠ける', h2:'1 つの塊。椀の中に月が入る', h3e:'月が椀の口を覆う。縁の線が月で切れる' };
const ROW=170, W=820;
const a = keys.map((k,i)=>{
  const y=16+i*ROW, b=tile(k);
  return `<text x="16" y="${y+20}" font-family="M PLUS Rounded 1c" font-size="17" font-weight="700" fill="#f2f6f4">${labels[k]}</text>
  <text x="16" y="${y+40}" font-family="M PLUS Rounded 1c" font-size="12" fill="#93a4a0">${notes[k]}</text>
  ${sq(16,y+50,110,b,'a'+i)} ${sq(140,y+50,96,b,'b'+i)} ${sq(250,y+50,60,b,'c'+i)} ${sq(324,y+68,40,b,'d'+i)} ${sq(378,y+78,29,b,'e'+i)}`;
}).join('\n');
const AH = 16 + keys.length*ROW;
const svgA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${AH}" width="${W}" height="${AH}"><rect width="${W}" height="${AH}" fill="#0d1211"/>${a}</svg>`;
writeFileSync('sheet-4up.svg', svgA);
writeFileSync('sheet-4up.png', new Resvg(svgA, opt).render().asPng());

// ---- B: App Store(検索結果 4 列 + 各列の下にプロダクトページの頭)
const wmSvg = readFileSync('/tmp/atomaton-workspace/publish63/svg/konban-wordmark.svg','utf8');
const wmInner = wmSvg.replace(/<!--[\s\S]*?-->/g,'').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const wmVb = wmSvg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const wordmark=(x,y,h,fill)=>`<g transform="translate(${x} ${y}) scale(${(h/wmVb[3]).toFixed(4)}) translate(${-wmVb[0]} ${-wmVb[1]})" fill="${fill}">${wmInner.replace(/fill="#2e6b5c"/g, `fill="${fill}"`)}</g>`;
const F='Liberation Sans, Helvetica, sans-serif';
const generics = [
  `<rect width="96" height="96" fill="#f2a03d"/><circle cx="48" cy="48" r="22" fill="#fff" opacity="0.92"/>`,
  `<rect width="96" height="96" fill="#7a5cd6"/>${[0,1,2].map(i=>`<rect x="${26+i*16}" y="${26+(i%2)*12}" width="10" height="${40-(i%2)*12}" rx="5" fill="#fff"/>`).join('')}`,
  `<rect width="96" height="96" fill="#2f7fd6"/><path d="M48 22 L70 70 H26 Z" fill="#fff" opacity="0.92"/>`,
];
const row=(x,y,w,body,name,sub,id)=>`<g transform="translate(${x} ${y})">
  ${sq(0,0,60,body,id)}
  <text x="74" y="24" font-family="${F}" font-size="15" font-weight="600" fill="#111">${name}</text>
  <text x="74" y="42" font-family="${F}" font-size="12" fill="#6b6b70">${sub}</text>
  <rect x="${w-62}" y="14" width="62" height="28" rx="14" fill="#eef0f2"/>
  <text x="${w-31}" y="32" font-family="${F}" font-size="12" font-weight="700" text-anchor="middle" fill="#0a84ff">GET</text>
  <rect x="0" y="70" width="${w}" height="1" fill="#e4e4e7"/></g>`;
const CW=360, GAP=20, TOP=72;
const cols = keys.map((k,i)=>{
  const x=20+i*(CW+GAP), b=tile(k);
  return `<g transform="translate(${x} ${TOP})">
    <text x="0" y="-30" font-family="M PLUS Rounded 1c" font-size="15" font-weight="700" fill="#1f2a26">${labels[k]}</text>
    <text x="0" y="-12" font-family="M PLUS Rounded 1c" font-size="11" fill="#8a8a90">${notes[k]}</text>
    <rect width="${CW}" height="500" fill="#ffffff"/>
    <rect x="0" y="0" width="${CW}" height="40" fill="#f2f2f7"/>
    <text x="14" y="25" font-family="${F}" font-size="13" fill="#6b6b70">konban</text>
    ${row(14,48,CW-28,b,'Konban','Dinner decided for you','p'+i)}
    ${row(14,126,CW-28,generics[0],'Kitchen','Recipes and shopping lists','q'+i)}
    ${row(14,204,CW-28,generics[1],'Pantry','Track what you already have','r'+i)}
    ${row(14,282,CW-28,generics[2],'Mealboard','Weekly meal planning','s'+i)}
    <rect x="0" y="360" width="${CW}" height="1" fill="#e4e4e7"/>
    ${sq(14,376,64,b,'t'+i)}
    ${wordmark(92,388,18,'#1f2a26')}
    <rect x="${CW-92}" y="380" width="70" height="26" rx="13" fill="#0a84ff"/>
    <text x="${CW-57}" y="397" font-family="${F}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">GET</text>
    <text x="92" y="418" font-family="${F}" font-size="10" fill="#6b6b70">Dinner decided before you get home</text>
    <text x="14" y="470" font-family="${F}" font-size="10" fill="#8a8a90">4.8 *****  120 ratings</text>
  </g>`;
}).join('\n');
const BW = 40 + keys.length*(CW+GAP), BH = TOP + 500 + 20;
const svgB = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BW} ${BH}" width="${BW}" height="${BH}">
<rect width="${BW}" height="${BH}" fill="#f7f7f9"/>${cols}</svg>`;
writeFileSync('store-4up.svg', svgB);
writeFileSync('store-4up.png', new Resvg(svgB, opt).render().asPng());
console.log('sheets ok', BW, BH);
