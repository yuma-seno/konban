const hex = (h) => h.replace('#','');
const srgb = (c) => { c/=255; return c <= 0.03928 ? c/12.92 : ((c+0.055)/1.055)**2.4; };
const lum = (h) => { const [r,g,b] = [0,2,4].map(i => parseInt(hex(h).slice(i,i+2),16));
  return 0.2126*srgb(r) + 0.7152*srgb(g) + 0.0722*srgb(b); };
const ratio = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05); };

const P = {
  A: { background:'#f3f1e9', surface:'#fbfaf4', text:'#1f2a26', textMuted:'#55625b',
       border:'#d8d5c7', accent:'#2e6b5c', accentSoft:'#d9e4db', number:'#16453c',
       notice:'#835422', noticeSoft:'#f5ead7' },
  B: { background:'#f2f6f6', surface:'#fdfefe', text:'#1a2428', textMuted:'#52626b',
       border:'#cfdadd', accent:'#256b82', accentSoft:'#dbe9ef', number:'#123c4e',
       notice:'#7d5b26', noticeSoft:'#f2ecdd' },
  C: { background:'#faf3e9', surface:'#fffdf8', text:'#2a2320', textMuted:'#655a50',
       border:'#e4dac9', accent:'#9a5029', accentSoft:'#f4e2d1', number:'#4f3018',
       notice:'#78481c', noticeSoft:'#f7e9d2' },
};
// いまの仮トークン(比較の基準線)
P.T = { background:'#f4f8f4', surface:'#ffffff', text:'#1a1f1a', textMuted:'#5c6b5e',
        border:'#dde6dd', accent:'#7fa88a', accentSoft:'#e3eee5' };

const pairs = [
  ['text','background',4.5],['text','surface',4.5],
  ['textMuted','background',4.5],['textMuted','surface',4.5],['textMuted','accentSoft',4.5],
  ['number','background',4.5],['number','surface',4.5],['number','accentSoft',4.5],
  ['accent','background',3],['accent','surface',3],
  ['surface','accent',4.5],['background','accent',4.5],
  ['notice','noticeSoft',4.5],['notice','background',4.5],
  ['text','noticeSoft',4.5],['text','accentSoft',4.5],
  ['border','background',1.25],['accentSoft','background',1.12],
];
for (const k of ['T','A','B','C']) {
  const p = P[k]; let bad = 0;
  console.log(`\n=== ${k} ===`);
  for (const [fg,bg,min] of pairs) {
    if (!p[fg] || !p[bg]) { console.log(`  --   ${fg} on ${bg}: token 欠け`); continue; }
    const r = ratio(p[fg],p[bg]); const ok = r >= min;
    if (!ok) bad++;
    console.log(`  ${ok?'ok ':'NG '} ${r.toFixed(2)}:1  ${fg} on ${bg}  (基準 ${min})`);
  }
  console.log(`  未達 ${bad} / 判定 ${pairs.length}`);
}

// ロゴの2色: 月(琥珀) と 椀(青緑)。地の上での分離と、互いの比。
const MOON = '#b8792e';
const bowlOf = { A:'#2e6b5c', B:'#256b82', C:'#9a5029' };
console.log('\n=== マークの2色 ===');
for (const k of ['A','B','C']) {
  const bg = P[k].background, bowl = bowlOf[k];
  console.log(`${k}: moon/background ${ratio(MOON,bg).toFixed(2)}:1 / bowl/background ${ratio(bowl,bg).toFixed(2)}:1 / moon vs bowl ${ratio(MOON,bowl).toFixed(2)}:1`);
}
