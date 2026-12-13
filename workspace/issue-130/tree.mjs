import fs from 'fs';
const panels = JSON.parse(fs.readFileSync('/tmp/atomaton-workspace/anim.json','utf8'));
const which = process.argv[2];
const shorts = (n) => {
  const o = {};
  for (const [k,v] of Object.entries(n)) if (!['children','anim'].includes(k)) o[k] = typeof v === 'string' && v.length > 60 ? v.slice(0,60)+'…' : v;
  return JSON.stringify(o);
};
function walk(n, d) {
  const pad = '  '.repeat(d);
  console.log(`${pad}<${n.tag}> ${shorts(n)}`);
  for (const a of n.anim||[]) console.log(`${pad}   ~${a.attributeName}${a.type?'/'+a.type:''} dur=${a.dur} values=${JSON.stringify(a.values)}`);
  for (const c of n.children||[]) walk(c, d+1);
}
for (const p of panels) if (!which || p.caption.startsWith(which)) { console.log('## '+p.caption); walk(p.content, 0); }
