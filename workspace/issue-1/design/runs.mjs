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
console.log('image', w, h);
const runsAt=(y)=>{ const r=[]; let start=null;
  for(let x=0;x<w;x++){ const g = near(px(x,y),'#2e6b5c'); if(g&&start===null)start=x; if(!g&&start!==null){r.push([start,x-1,x-start]);start=null;} }
  if(start!==null)r.push([start,w-1,w-start]); return r; };
for (const y of [100, 130, 160, 190]) console.log(`row ${y}:`, JSON.stringify(runsAt(y)));
// 三日月の帯の太さ: 琥珀の最大の縦の連なり
const col=(x)=>{ const r=[]; let start=null;
  for(let y=0;y<h;y++){ const g=near(px(x,y),'#b8792e'); if(g&&start===null)start=y; if(!g&&start!==null){r.push([start,y-1,y-start]);start=null;} }
  return r; };
for (const x of [110, 130, 150, 170]) console.log(`col ${x} amber:`, JSON.stringify(col(x)));
