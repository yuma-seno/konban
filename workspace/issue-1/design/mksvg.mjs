import { writeFileSync } from 'node:fs';
const { tile } = await import('./h3.mjs');
const head = { d1:'d1: 月は上のまま。月 30 = 椀の深さ、間 6。', h:'h: 月が縁の後ろ。円は直径 34。', h2:'h2: 三日月が椀の中。月 23、中心 (48,66)。琥珀 #b8792e。', h3e:'h3: 三日月が椀の前面に重なる。月 30、中心 (48,44)、琥珀 #b8792e。' };
for (const [k, note] of Object.entries(head)) {
  const body = tile(k);
  const name = k === 'h3e' ? 'h3' : k;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">\n  <!-- ${note} -->\n  ${body.replace(/<defs><\/defs>/g,'')}\n</svg>\n`;
  writeFileSync(`/tmp/atomaton-workspace/publish63/svg/konban-icon-${name}.svg`, svg);
}
console.log('svgs ok');
