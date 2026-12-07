import { writeFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { inflateSync } from 'node:zlib';
const require = createRequire(import.meta.url);
const { Resvg } = require('/tmp/render-tools/node_modules/@resvg/resvg-js');
const { ICONS } = await import('./icons.mjs');
function decode(p){ const buf=readFileSync(p); let off=8,w,h,ct,idat=[];
 while(off<buf.length){const len=buf.readUInt32BE(off),t=buf.toString('ascii',off+4,off+8);const d=buf.subarray(off+8,off+8+len);
  if(t==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);ct=d[9];} if(t==='IDAT')idat.push(d); off+=len+12;}
 const raw=inflateSync(Buffer.concat(idat)); const ch=ct===6?4:3, stride=w*ch, out=Buffer.alloc(w*h*ch);
 for(let y=0;y<h;y++){const f=raw[y*(stride+1)],line=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1));
  for(let x=0;x<stride;x++){const a=x>=ch?out[y*stride+x-ch]:0,b=y>0?out[(y-1)*stride+x]:0,c=(x>=ch&&y>0)?out[(y-1)*stride+x-ch]:0;
   let v=line[x]; if(f===1)v+=a;else if(f===2)v+=b;else if(f===3)v+=(a+b)>>1;
   else if(f===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?b:c);}
   out[y*stride+x]=v&0xff;}}
 return {w,h,px:(x,y)=>{const i=(y*w+x)*ch;return [out[i],out[i+1],out[i+2]];}};
}
for (const v of ['v1','v2','v3','v4']) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="60" height="60">${ICONS[v](96)}</svg>`;
  const p = `/tmp/atomaton-workspace/design/ink-${v}.png`;
  writeFileSync(p, new Resvg(svg, {}).render().asPng());
  const { w, h, px } = decode(p);
  // 地の色(左上)と違う画素 = 絵
  const base = px(1,1);
  let ink = 0;
  for (let y2=0;y2<h;y2++) for (let x2=0;x2<w;x2++) { const c = px(x2,y2);
    if (Math.abs(c[0]-base[0])+Math.abs(c[1]-base[1])+Math.abs(c[2]-base[2]) > 40) ink++; }
  console.log(`${v}: 絵 ${ink}px / ${w*h}px = ${(100*ink/(w*h)).toFixed(1)}%`);
}
