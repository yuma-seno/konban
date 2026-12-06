// 3 案の同じ画面部品を並べた見本。文字は ASCII(この環境に日本語フォントが無い)。
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');

const P = {
  A: { name:'A  paper + deep green', background:'#f3f1e9', surface:'#fbfaf4', text:'#1f2a26',
       textMuted:'#55625b', border:'#d8d5c7', accent:'#2e6b5c', accentSoft:'#d9e4db',
       number:'#16453c', notice:'#835422', noticeSoft:'#f5ead7' },
  B: { name:'B  cool teal', background:'#f2f6f6', surface:'#fdfefe', text:'#1a2428',
       textMuted:'#52626b', border:'#cfdadd', accent:'#256b82', accentSoft:'#dbe9ef',
       number:'#123c4e', notice:'#7d5b26', noticeSoft:'#f2ecdd' },
  C: { name:'C  warm amber', background:'#faf3e9', surface:'#fffdf8', text:'#2a2320',
       textMuted:'#655a50', border:'#e4dac9', accent:'#9a5029', accentSoft:'#f4e2d1',
       number:'#4f3018', notice:'#78481c', noticeSoft:'#f7e9d2' },
  T: { name:'T  today (placeholder)', background:'#f4f8f4', surface:'#ffffff', text:'#1a1f1a',
       textMuted:'#5c6b5e', border:'#dde6dd', accent:'#7fa88a', accentSoft:'#e3eee5',
       number:'#1f2a26', notice:'#55625b', noticeSoft:'#e3eee5' },
};
const W = 300, H = 470, GAP = 24, PAD = 28;
const keys = ['A','B','C','T'];
const totalW = PAD*2 + W*keys.length + GAP*(keys.length-1);
const totalH = H + PAD*2 + 46;
const F = 'Liberation Sans, Lato, sans-serif';

const panel = (p, x, y) => `
  <g transform="translate(${x} ${y})">
    <rect width="${W}" height="${H}" rx="18" fill="${p.background}"/>
    <rect x="14" y="14" width="${W-28}" height="150" rx="12" fill="${p.surface}" stroke="${p.border}" stroke-width="1.5"/>
    <text x="32" y="48" font-family="${F}" font-size="15" font-weight="600" fill="${p.text}">Tue 12/06 &#183; dinner</text>
    <text x="32" y="70" font-family="${F}" font-size="12" fill="${p.textMuted}">1,842 of 2,000 kcal &#183; 92%</text>
    <text x="32" y="118" font-family="${F}" font-size="36" font-weight="700" fill="${p.number}">1,842</text>
    <text x="138" y="118" font-family="${F}" font-size="13" fill="${p.textMuted}">kcal</text>
    <text x="32" y="140" font-family="${F}" font-size="12" fill="${p.textMuted}">P 118 g &#183; F 54 g &#183; C 210 g</text>

    <rect x="14" y="176" width="${W-28}" height="44" rx="22" fill="${p.accent}"/>
    <text x="${W/2}" y="204" font-family="${F}" font-size="15" font-weight="600" text-anchor="middle" fill="${p.surface}">Save tonight</text>

    <rect x="14" y="234" width="104" height="30" rx="15" fill="${p.accentSoft}"/>
    <text x="66" y="254" font-family="${F}" font-size="13" font-weight="600" text-anchor="middle" fill="${p.accent}">declared</text>
    <rect x="128" y="234" width="104" height="30" rx="15" fill="none" stroke="${p.border}" stroke-width="1.5"/>
    <text x="180" y="254" font-family="${F}" font-size="13" text-anchor="middle" fill="${p.textMuted}">not yet</text>

    <rect x="14" y="278" width="${W-28}" height="62" rx="12" fill="${p.noticeSoft}"/>
    <text x="30" y="302" font-family="${F}" font-size="12" font-weight="600" fill="${p.notice}">Note</text>
    <text x="30" y="322" font-family="${F}" font-size="11" fill="${p.notice}">2 recipes have no protein</text>

    <text x="14" y="380" font-family="${F}" font-size="12" fill="${p.textMuted}">1,842 kcal across 3 meals</text>
    <rect x="14" y="${H-42}" width="${W-28}" height="1.5" fill="${p.border}"/>
    <text x="14" y="${H-17}" font-family="${F}" font-size="12" font-weight="700" fill="${p.text}">${p.name}</text>
  </g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <rect width="${totalW}" height="${totalH}" fill="#ffffff"/>
  <text x="${PAD}" y="34" font-family="${F}" font-size="17" font-weight="700" fill="#1a1f1a">Konban &#8212; same parts, four palettes</text>
  <text x="${PAD}" y="52" font-family="${F}" font-size="11" fill="#5c6b5e">ASCII labels: no Japanese font in the renderer. T = the placeholder tokens shipping today.</text>
  ${keys.map((k, i) => panel(P[k], PAD + i*(W+GAP), PAD + 26)).join('\n')}
</svg>`;
writeFileSync('konban-palette-proof.svg', svg);
const img = new Resvg(svg, { font:{loadSystemFonts:true} }).render();
writeFileSync('r63-proof.png', img.asPng());
console.log(`r63-proof.png ${img.width}x${img.height}`);
