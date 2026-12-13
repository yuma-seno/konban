import fs from 'fs';
const panels = JSON.parse(fs.readFileSync('/tmp/atomaton-workspace/anim.json','utf8'));
const short = (v) => Array.isArray(v) ? '[' + v.map(short).join(',') + ']' : String(v);
function tracks(node, depth, out) {
  for (const a of node.anim || []) {
    out.push(`${'  '.repeat(depth)}ANIM ${a.attributeName}${a.type?'/'+a.type:''} dur=${a.dur} calc=${a.calcMode||''} values=${short(a.values)} keyTimes=${short(a.keyTimes)}${a.keySplines?' spline='+short(a.keySplines).slice(0,40)+'…':''}`);
  }
  for (const c of node.children || []) tracks(c, depth, out);
}
for (const p of panels) {
  console.log('\n===== ' + p.caption);
  for (const n of p.content.children) {
    const attrs = Object.entries(n).filter(([k])=>!['tag','children','anim','d','x','y','font-family','font-size','font-weight','width','height','viewBox','xmlns','fill-opacity'].includes(k)).map(([k,v])=>`${k}=${short(v)}`).join(' ');
    if (n.tag === 'g') {
      const out = [];
      tracks(n, 2, out);
      console.log(` <g ${attrs}>`);
      out.forEach(l=>console.log(l));
      // direct children groups = expressions or nested transforms; print their shape count
      const shapes = (node) => (node.children||[]).reduce((a,c)=>a + (c.tag==='path'||c.tag==='circle'||c.tag==='ellipse'||c.tag==='rect'?1:0) + (c.children?shapes(c):0),0);
      console.log(`  shapes-in-this-group=${shapes(n)}`);
    } else {
      console.log(` <${n.tag} ${attrs} d=${(n.d||'').slice(0,50)}${n.children?.length?' children='+n.children.length:''}>`);
    }
  }
}
