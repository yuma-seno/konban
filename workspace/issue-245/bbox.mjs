import {PNG} from '/home/runner/work/konban/konban/node_modules/pngjs/lib/png.js';
import fs from 'fs';
for (const f of ['1-home','2-shopping','3-nutrition','4-declare']){
const p=PNG.sync.read(fs.readFileSync(`/home/runner/work/konban/konban/store-assets/play-${f}.png`));
const bg=[p.data[0],p.data[1],p.data[2]];
let x0=1e9,x1=0,y0=1e9,y1=0;
for(let y=400;y<p.height;y++)for(let x=0;x<p.width;x++){const i=(y*p.width+x)*4;
if(Math.abs(p.data[i]-bg[0])+Math.abs(p.data[i+1]-bg[1])+Math.abs(p.data[i+2]-bg[2])>30){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
console.log(f,bg,x0,x1,y0,y1);}
