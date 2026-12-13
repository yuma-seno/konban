import fs from 'fs';
const src = fs.readFileSync('/tmp/atomaton-workspace/designs130/12-mascot-anim.svg','utf8');
// tokenize tags
const tagRe = /<(\/?)([a-zA-Z]+)((?:\s+[^>]*?)?)(\/?)>/g;
const root = { tag:'#doc', attrs:{}, children:[] };
const stack = [root];
let m;
while ((m = tagRe.exec(src))) {
  const [, close, tag, attrStr, selfClose] = m;
  if (close) { stack.pop(); continue; }
  const attrs = {};
  const aRe = /([a-zA-Z:-]+)="([^"]*)"/g; let a;
  while ((a = aRe.exec(attrStr))) attrs[a[1]] = a[2];
  const node = { tag, attrs, children: [] };
  stack[stack.length-1].children.push(node);
  if (!selfClose) stack.push(node);
}
const ANIM = new Set(['animate','animateTransform']);
const num = (s) => Array.isArray(s) ? s.map(num) : (typeof s === 'string' && s.includes(';') ? s.split(';').map(num) : (typeof s === 'string' && s.includes(' ') ? s.split(' ').map(num) : (isFinite(+s) && s!=='' ? +s : s)));
function clean(attrs){ const o={}; for(const [k,v] of Object.entries(attrs)) if(!k.startsWith('animate')) o[k]=num(v); return o; }
function conv(node){
  const anim = [];
  const kids = [];
  for (const c of node.children){
    if (ANIM.has(c.tag)) anim.push({ ...clean(c.attrs) });
    else kids.push(conv(c));
  }
  const out = { tag: node.tag, ...clean(node.attrs) };
  if (anim.length) out.anim = anim;
  if (kids.length) out.children = kids;
  return out;
}
// panels: each <rect ... rx="26" fill="#2E6B5C"/> starts a panel; its following <g> is the panel content
const panels = [];
const rects = root.children[0].children;
// find top-level rects with rx 26
const bodies = [] ;
for (let i=0;i<rects.length;i++){
  const n = rects[i];
  if (n.tag==='rect' && n.attrs.rx==='26') bodies.push({ rect:clean(n.attrs), body: rects[i+1] });
}
// captions



// crude: capture text content by re-tokenizing text nodes
const withText = [];
const tRe = /<text([^>]*)>([^<]*)<\/text>/g;
let t2; while ((t2 = tRe.exec(src))) { const a={}; const aRe=/([a-zA-Z:-]+)="([^"]*)"/g; let b; while((b=aRe.exec(t2[1]))) a[b[1]]=b[2]; withText.push({...a, text:t2[2]}); }
const captions = withText.filter(w=>/^\d\d\s/.test(w.text)).map(w=>({label:w.text, x:+w.x, y:+w.y}));
const out = bodies.map((b,i)=>({ caption: captions[i]?.label, rect: b.rect, content: conv(b.body) }));
fs.writeFileSync('/tmp/atomaton-workspace/anim.json', JSON.stringify(out,null,1));
console.log('panels', out.length, out.map(p=>p.caption).join(' | '));
console.log('bytes', fs.statSync('/tmp/atomaton-workspace/anim.json').size);
