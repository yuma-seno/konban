import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
import { inflateSync } from 'node:zlib';
const SVG = '/tmp/atomaton-workspace/publish63/svg';

// 1) 旧ロックアップのインク右端を測る(ワードマークの終わり)
function inkBBox(path) {
  const buf = readFileSync(path); let off=8,w=0,h=0,ct=0; const idat=[];
  while (off < buf.length) { const len=buf.readUInt32BE(off), t=buf.toString('ascii',off+4,off+8), d=buf.subarray(off+8,off+8+len);
    if (t==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);ct=d[9];} if (t==='IDAT') idat.push(d); off+=len+12; }
  const raw = inflateSync(Buffer.concat(idat)); const ch = ct===6?4:3, stride=w*ch; const out=Buffer.alloc(w*h*ch);
  for (let y=0;y<h;y++){ const f=raw[y*(stride+1)], line=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1));
    for (let x=0;x<stride;x++){ const a=x>=ch?out[y*stride+x-ch]:0, b=y>0?out[(y-1)*stride+x]:0, c=(x>=ch&&y>0)?out[(y-1)*stride+x-ch]:0;
      let v=line[x]; if(f===1)v+=a; else if(f===2)v+=b; else if(f===3)v+=(a+b)>>1;
      else if(f===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c); v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?b:c);}
      out[y*stride+x]=v&0xff; } }
  let minx=w, maxx=-1, miny=h, maxy=-1;
  for (let y=0;y<h;y++) for (let x=0;x<w;x++){ const i=(y*w+x)*ch; const alpha = ch===4?out[i+3]:255;
    if (alpha>8) { if(x<minx)minx=x; if(x>maxx)maxx=x; if(y<miny)miny=y; if(y>maxy)maxy=y; } }
  return { minx, maxx, miny, maxy, w, h };
}
const old = readFileSync(`${SVG}/konban-lockup.svg`,'utf8');
const vb = old.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const SCALE = 10;
const oldPng = `/tmp/atomaton-workspace/design/lockup-old-x10.png`;
writeFileSync(oldPng, new Resvg(old.replace('<svg','<svg width="'+(vb[2]*SCALE)+'" height="'+(vb[3]*SCALE)+'"'),{}).render().asPng());
const bb = inkBBox(oldPng);
const rightX = vb[0] + bb.maxx/SCALE;
console.log('旧ロックアップの右端(vb 座標):', rightX.toFixed(2), '下端:', (vb[1]+bb.maxy/SCALE).toFixed(2));

// 2) 新しいマーク(h)を置く
const MH = 54;                       // マークの高さ = キャップハイト 45 の 1.2 倍
const S = MH/47;                       // マークの高さ 47 → 54
const GAP = 22.5;                      // マークとワードマークの間 = キャップハイトの半分
const WM_LEFT = 92.87;                 // 旧ワードマークの左端
const markLeft = WM_LEFT - GAP - 34*S; // マークの左端
const tx = markLeft - 31*S, ty = -82*S; // (31,82) を (markLeft, 0) へ
console.log('マーク左端', markLeft.toFixed(2), '右端', (markLeft+34*S).toFixed(2));
const wm = old.match(/<g fill="#2e6b5c">[\s\S]*<\/g>/)[0];
const wmInner = wm.replace(/^<g fill="#2e6b5c">/,'').replace(/<\/g>$/,'');

const mk = (mode) => mode === 'color'
  ? `<circle cx="48" cy="52" r="17" fill="#b8792e"/>\n    <path d="M 18 52 C 18 69 25 80 37 82 H 59 C 71 80 78 69 78 52 Z" fill="#2e6b5c"/>`
  : `<circle cx="48" cy="52" r="17" fill="#1f2a26"/>\n    <path d="M 18 52 C 18 69 25 80 37 82 H 59 C 71 80 78 69 78 52 Z" fill="#1f2a26"/>\n    <path d="M 18 52 H 78" stroke="#f3f1e9" stroke-width="2.6"/>`;

function build(mode) {
  const ink = mode === 'color' ? '#2e6b5c' : '#1f2a26';
  const xmin = markLeft - 16, xmax = rightX + 16;
  const ymin = -MH - 15.5, ymax = 16.7;
  const body = `  <!--
    コンバン ロックアップ(2026-12-07、マークを満月に統一)。
    マークの高さ 54 = 文字のキャップハイト 45 の 1.2 倍。間隔 22.5 = キャップハイトの半分。
    マークと文字は同じベースライン(y=0 = 椀の底)。
    ${mode === 'mono' ? 'モノクロ版は、椀の口の線だけを紙色で抜く。1 色で接すると、月と椀が 1 つの塊になるため。' : '色版は、月 #b8792e(紙に対して 3.19:1)、椀 #2e6b5c。'}
  -->`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${xmin.toFixed(2)} ${ymin.toFixed(2)} ${(xmax-xmin).toFixed(2)} ${(ymax-ymin).toFixed(2)}">
${body}
  <g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${S.toFixed(4)})">
    ${mk(mode)}
  </g>
  <g fill="${ink}">${wmInner}</g>
</svg>
`;
}
writeFileSync(`${SVG}/konban-lockup.svg`, build('color'));
writeFileSync(`${SVG}/konban-lockup-mono.svg`, build('mono'));
console.log('lockups written');
