// PNG をほどいて、色ごとの面積と塊の間隔を測る(24px で何px 残るかの実測用)
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decode(path) {
  const buf = readFileSync(path);
  let off = 8, w, h, bd, ct, idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off), type = buf.toString('ascii', off+4, off+8);
    const data = buf.subarray(off+8, off+8+len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); bd = data[8]; ct = data[9]; }
    if (type === 'IDAT') idat.push(data);
    off += len + 12;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const ch = ct === 6 ? 4 : ct === 2 ? 3 : ct === 0 ? 1 : null;
  if (!ch || bd !== 8) throw new Error(`unsupported ct=${ct} bd=${bd}`);
  const stride = w * ch, out = Buffer.alloc(w*h*ch);
  for (let y = 0; y < h; y++) {
    const f = raw[y*(stride+1)], line = raw.subarray(y*(stride+1)+1, (y+1)*(stride+1));
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? out[y*stride + x - ch] : 0;
      const b = y > 0 ? out[(y-1)*stride + x] : 0;
      const c = (x >= ch && y > 0) ? out[(y-1)*stride + x - ch] : 0;
      let v = line[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a+b)>>1;
      else if (f === 4) { const p = a+b-c, pa = Math.abs(p-a), pb = Math.abs(p-b), pc = Math.abs(p-c);
        v += (pa<=pb && pa<=pc) ? a : (pb<=pc ? b : c); }
      out[y*stride + x] = v & 0xff;
    }
  }
  const px = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y*w + x)*ch;
    px.push({ x, y, r: out[i], g: out[i+1], b: out[i+2], a: ch === 4 ? out[i+3] : 255 });
  }
  return { w, h, px };
}
const near = (p, hex) => {
  const [r,g,b] = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16));
  return Math.abs(p.r-r) + Math.abs(p.g-g) + Math.abs(p.b-b) < 90 && p.a > 128;
};
const report = (path, hexes) => {
  const { w, h, px } = decode(path);
  console.log(`\n${path} — ${w}x${h} (${w*h}px)`);
  for (const [name, hex] of Object.entries(hexes)) {
    const hit = px.filter(p => near(p, hex));
    if (!hit.length) { console.log(`  ${name} ${hex}: 0px`); continue; }
    const xs = hit.map(p=>p.x), ys = hit.map(p=>p.y);
    console.log(`  ${name} ${hex}: ${hit.length}px (${(100*hit.length/(w*h)).toFixed(1)}%) bbox x${Math.min(...xs)}-${Math.max(...xs)} y${Math.min(...ys)}-${Math.max(...ys)} = ${Math.max(...xs)-Math.min(...xs)+1}x${Math.max(...ys)-Math.min(...ys)+1}`);
  }
  const bg = px.filter(p => !Object.values(hexes).some(hex => near(p, hex)));
  console.log(`  地(それ以外): ${bg.length}px`);
  return { w, h, px, near };
};
// マーク 24px: 月の最下段と椀の最上段の縦の空き
for (const f of ['r63-mark-24.png','r63-mark-48.png','r63-mono-24.png','r63-icon-24.png']) {
  const r = report(f, { 月:'#b8792e', 椀:'#2e6b5c' });
  const moon = r.px.filter(p => r.near(p,'#b8792e')), bowl = r.px.filter(p => r.near(p,'#2e6b5c'));
  if (moon.length && bowl.length) {
    const moonInk = r.px.filter(p => r.near(p,'#b8792e') || r.near(p,'#2e6b5c'));
    const moonBottom = Math.max(...moon.map(p=>p.y)), bowlTop = Math.min(...bowl.map(p=>p.y));
    console.log(`  月の底 y=${moonBottom} / 椀の上端 y=${bowlTop} → 縦の空き ${bowlTop-moonBottom}px`);
    // 月の横幅と、欠け(ノッチ)の幅: 月の各段の最左と最右
    const rows = {};
    for (const p of moon) (rows[p.y] ||= []).push(p.x);
    const widest = Object.entries(rows).sort((a,b)=>b[1].length-a[1].length)[0];
    console.log(`  月の最大行 y=${widest[0]}: ${widest[1].length}px (x${Math.min(...widest[1])}-${Math.max(...widest[1])})`);
  }
}
