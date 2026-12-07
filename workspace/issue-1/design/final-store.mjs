import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { tile, sq } = await import('./h3.mjs');
const FONT = '/tmp/font-tools/node_modules/@expo-google-fonts/m-plus-rounded-1c/700Bold/MPLUSRounded1c_700Bold.ttf';
const opt = { font: { fontFiles:[FONT], loadSystemFonts:false, defaultFontFamily:'M PLUS Rounded 1c' } };
const F='Liberation Sans, Helvetica, sans-serif';
const wmSvg = readFileSync('/tmp/atomaton-workspace/publish63/svg/konban-wordmark.svg','utf8');
const wmInner = wmSvg.replace(/<!--[\s\S]*?-->/g,'').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const wmVb = wmSvg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const wordmark=(x,y,h,fill)=>`<g transform="translate(${x} ${y}) scale(${(h/wmVb[3]).toFixed(4)}) translate(${-wmVb[0]} ${-wmVb[1]})" fill="${fill}">${wmInner.replace(/fill="#2e6b5c"/g, `fill="${fill}"`)}</g>`;
const A = { background:'#f3f1e9', surface:'#fbfaf4', text:'#1f2a26', textMuted:'#55625b', border:'#d8d5c7', accent:'#2e6b5c', number:'#16453c', notice:'#835422', noticeSoft:'#f5ead7' };
const generics = [
  `<rect width="96" height="96" fill="#f2a03d"/><circle cx="48" cy="48" r="22" fill="#fff" opacity="0.92"/>`,
  `<rect width="96" height="96" fill="#7a5cd6"/>${[0,1,2].map(i=>`<rect x="${26+i*16}" y="${26+(i%2)*12}" width="10" height="${40-(i%2)*12}" rx="5" fill="#fff"/>`).join('')}`,
  `<rect width="96" height="96" fill="#2f7fd6"/><path d="M48 22 L70 70 H26 Z" fill="#fff" opacity="0.92"/>`,
];
const row=(x,y,w,body,name,sub,id)=>`<g transform="translate(${x} ${y})">${sq(0,0,60,body,id)}
  <text x="74" y="24" font-family="${F}" font-size="15" font-weight="600" fill="#111">${name}</text>
  <text x="74" y="42" font-family="${F}" font-size="12" fill="#6b6b70">${sub}</text>
  <rect x="${w-62}" y="14" width="62" height="28" rx="14" fill="#eef0f2"/>
  <text x="${w-31}" y="32" font-family="${F}" font-size="12" font-weight="700" text-anchor="middle" fill="#0a84ff">GET</text>
  <rect x="0" y="70" width="${w}" height="1" fill="#e4e4e7"/></g>`;
function miniScreen(x,y,w,h){const s=w/190;
 return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect width="190" height="410" rx="18" fill="${A.background}"/>
  <text x="16" y="34" font-family="${F}" font-size="15" font-weight="700" fill="${A.text}">Tonight</text>
  <text x="16" y="52" font-family="${F}" font-size="10" fill="${A.textMuted}">Tue 12/06</text>
  <rect x="12" y="64" width="166" height="86" rx="10" fill="${A.surface}" stroke="${A.border}"/>
  <text x="26" y="112" font-family="${F}" font-size="30" font-weight="700" fill="${A.number}">1,842</text>
  <text x="112" y="112" font-family="${F}" font-size="11" fill="${A.textMuted}">kcal</text>
  <text x="26" y="134" font-family="${F}" font-size="10" fill="${A.textMuted}">P 118 g  F 54 g  C 210 g</text>
  ${[0,1,2].map(i=>`<rect x="12" y="${156+i*54}" width="166" height="46" rx="10" fill="${A.surface}" stroke="${A.border}"/>
    <text x="24" y="${174+i*54}" font-family="${F}" font-size="11" fill="${A.textMuted}">${['breakfast','lunch','dinner'][i]}</text>
    <text x="24" y="${190+i*54}" font-family="${F}" font-size="12" font-weight="600" fill="${A.text}">${['Oat and yogurt','Chicken rice','Miso salmon'][i]}</text>
    <text x="152" y="${190+i*54}" font-family="${F}" font-size="11" fill="${A.number}">${[420,660,762][i]}</text>`).join('')}
  <rect x="12" y="322" width="166" height="26" rx="8" fill="${A.noticeSoft}"/>
  <text x="24" y="339" font-family="${F}" font-size="9" fill="${A.notice}">2 recipes have no protein source</text>
  <rect x="12" y="358" width="166" height="38" rx="19" fill="${A.accent}"/>
  <text x="95" y="382" font-family="${F}" font-size="13" font-weight="600" text-anchor="middle" fill="${A.surface}">Save tonight</text></g>`;}
const b = tile('h');
const W=390;
const search = `<g transform="translate(20 64)">
  <rect width="${W}" height="300" fill="#fff"/>
  <text x="0" y="-14" font-family="M PLUS Rounded 1c" font-size="14" font-weight="700" fill="#1f2a26">App Store の検索結果</text>
  <rect x="0" y="0" width="${W}" height="44" fill="#f2f2f7"/>
  <text x="16" y="28" font-family="${F}" font-size="14" fill="#6b6b70">konban</text>
  ${row(16,58,W-32,b,'Konban','Dinner decided for you','k1')}
  ${row(16,136,W-32,generics[0],'Kitchen','Recipes and shopping lists','k2')}
  ${row(16,214,W-32,generics[1],'Pantry','Track what you already have','k3')}
  <rect x="0" y="292" width="${W}" height="1" fill="#e4e4e7"/>
</g>`;
const prod = `<g transform="translate(${20+W+24} 64)">
  <rect width="${W}" height="560" fill="#fff"/>
  <text x="0" y="-14" font-family="M PLUS Rounded 1c" font-size="14" font-weight="700" fill="#1f2a26">プロダクトページ</text>
  ${sq(16,12,116,b,'p1')}
  ${wordmark(148,22,30,'#1f2a26')}
  <text x="148" y="76" font-family="${F}" font-size="12" fill="#6b6b70">Dinner decided before</text>
  <text x="148" y="92" font-family="${F}" font-size="12" fill="#6b6b70">you get home</text>
  <rect x="148" y="104" width="70" height="28" rx="14" fill="#0a84ff"/>
  <text x="183" y="122" font-family="${F}" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">GET</text>
  <text x="16" y="164" font-family="${F}" font-size="11" fill="#6b6b70">4.8   120 ratings</text>
  <rect x="0" y="180" width="${W}" height="1" fill="#e4e4e7"/>
  ${miniScreen(16,200,168,362)}${miniScreen(196,200,168,362)}
</g>`;
const TW = 20 + 2*W + 24 + 20, TH = 64 + 580;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TW} ${TH}" width="${TW}" height="${TH}"><rect width="${TW}" height="${TH}" fill="#f7f7f9"/>${search}${prod}</svg>`;
writeFileSync('store-final.svg', svg);
writeFileSync('store-final.png', new Resvg(svg, opt).render().asPng());
console.log('ok');
