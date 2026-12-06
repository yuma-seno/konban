import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
const buf = readFileSync('r63-mark-256.png');
let off = 8, w,h,bd,ct, idat=[];
while (off < buf.length) { const len = buf.readUInt32BE(off), t = buf.toString('ascii', off+4, off+8);
  const d = buf.subarray(off+8, off+8+len);
  if (t==='IHDR'){ w=d.readUInt32BE(0); h=d.readUInt32BE(4); bd=d[8]; ct=d[9]; }
  if (t==='IDAT') idat.push(d); off += len+12; }
const raw = inflateSync(Buffer.concat(idat)); const ch = ct===6?4:3; const stride=w*ch; const out=Buffer.alloc(w*h*ch);
for (let y=0;y<h;y++){ const f=raw[y*(stride+1)], line=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1));
 for (let x=0;x<stride;x++){ const a=x>=ch?out[y*stride+x-ch]:0, b=y>0?out[(y-1)*stride+x]:0, c=(x>=ch&&y>0)?out[(y-1)*stride+x-ch]:0;
  let v=line[x]; if(f===1)v+=a; else if(f===2)v+=b; else if(f===3)v+=(a+b)>>1;
  else if(f===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c); v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?b:c);} out[y*stride+x]=v&0xff; } }
const near=(r,g,b,hex)=>{const[R,G,B]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));return Math.abs(r-R)+Math.abs(g-G)+Math.abs(b-B)<90;};
const collect=(hex)=>{const pts=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*ch;if(near(out[i],out[i+1],out[i+2],hex))pts.push([x,y]);}return pts;};
for (const [name,hex] of [['moon','#b8792e'],['bowl','#2e6b5c']]) {
  const p = collect(hex); const xs=p.map(q=>q[0]), ys=p.map(q=>q[1]);
  const bx=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  console.log(`${name}: bbox ${bx.join(' ')} → 96 升目では ${bx.map(v=>(v*96/256).toFixed(2)).join(' ')}`);
}
