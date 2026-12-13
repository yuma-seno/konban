import fs from 'fs';
const panels = JSON.parse(fs.readFileSync('/tmp/atomaton-workspace/anim.json','utf8'));
const sig = (n) => {
  if (n.tag === 'path') return `path(${n.d})${n.fill??''}${n.stroke??''}`;
  if (n.tag === 'circle') return `circle(${n.cx},${n.cy},${n.r})${n.fill??''}${n.opacity??''}`;
  if (n.tag === 'ellipse') return `ellipse(${n.cx},${n.cy},${n.rx},${n.ry})${n.fill??''}`;
  if (n.tag === 'rect') return `rect(${n.x},${n.y},${n.width},${n.height},${n.rx??''})${n.fill??''}`;
  if (n.tag === 'text') return `text(${JSON.stringify(n)})`;
  return n.tag;
};
const groupsSig = (g) => (g.children||[]).map(sig).join(' | ');
for (const p of panels) {
  console.log('\n### ' + p.caption);
  // find group with most child groups = face
  let face = null, faceIdx = -1;
  p.content.children.forEach((n,i)=>{ if(n.tag==='g' && n.children.filter(c=>c.tag==='g').length>=2){ face=n; faceIdx=i; }});
  console.log('content children order:', p.content.children.map(n=>n.tag + (n.children?`(${n.children.length})`:'')).join(', '));
  if (!face) { console.log('NO FACE'); continue; }
  const exprs = face.children.filter(c=>c.tag==='g');
  exprs.forEach((e,i)=>{
    console.log(` expr#${i} opacityTrack=${JSON.stringify((e.anim||[])[0]?.values)} opacity=${e.opacity??''}`);
    e.children.forEach(c=>console.log('   ' + sig(c)));
  });
}
