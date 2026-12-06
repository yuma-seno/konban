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
const near=(c,hex)=>{const [R,G,B]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));return Math.abs(c[0]-R)+Math.abs(c[1]-G)+Math.abs(c[2]-B)<100;};
const {w,h,px}=decode('gap-0.32.png');
let best=0, yBest=0;
for (let y=0;y<h;y++){ let run=0;
  for (let x=0;x<200;x++){ if(near(px(x,y),'#b8792e')){run++; if(run>best){best=run;yBest=y;}} else run=0; }
}
const scale = 1052/277.0;
console.log(`三日月の水平の最大の太さ ${best}px (y=${yBest}) → 96 升目で ${(best/scale).toFixed(2)} 単位`);
console.log(`コの縦棒 24px → ${(24/scale).toFixed(2)} 単位`);
