import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decode(path){ const buf=readFileSync(path); let off=8,w,h,ct,idat=[];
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
const near=(rgb,hex)=>{const [R,G,B]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));return Math.abs(rgb[0]-R)+Math.abs(rgb[1]-G)+Math.abs(rgb[2]-B)<90;};
for (const f of ['r63-mark-24.png','r63-tight-24.png','r63-mark-48.png','r63-tight-48.png']) {
  const {w,h,px}=decode(f); const moon=[],bowl=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=px(x,y); if(near(c,'#b8792e'))moon.push([x,y]); if(near(c,'#2e6b5c'))bowl.push([x,y]);}
  const bb=(p)=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];};
  const mb=bb(moon), bd=bb(bowl);
  // 月の欠けの深さ: 月の各段で、最右端の x と、右半分の「凹み」を測る代わりに最上段から数えた行ごとの幅
  const rows={}; for(const [x,y] of moon)(rows[y]||=[]).push(x);
  const widths=Object.entries(rows).sort((a,b)=>Number(a[0])-Number(b[0])).map(([y,xs])=>`y${y}:${xs.length}`);
  console.log(`${f} 月 bbox x${mb[0]}-${mb[2]} y${mb[1]}-${mb[3]} (${mb[2]-mb[0]+1}x${mb[3]-mb[1]+1}, ${moon.length}px) 椀 bbox x${bd[0]}-${bd[2]} y${bd[1]}-${bd[3]} (${bd[2]-bd[0]+1}x${bd[3]-bd[1]+1}, ${bowl.length}px) 縦の空き ${bd[1]-mb[3]}px`);
  if (w<=24) console.log(`   月の行ごとの幅: ${widths.join(' ')}`);
}
