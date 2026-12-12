import { C, T, appIcon, render } from './kit.mjs';
import { charSvg, frame, sceneById, CARD } from './mascot.mjs';

const BG = '#EDEAE0';
const poses = [
  ['smile', 'down', 'いつも'],
  ['laugh', 'up', 'わらう'],
  ['closed', 'down', 'めをとじる'],
  ['wide', 'out', 'おどろく'],
];
const W = 860, H = 772;
const shotW = 240, shotH = 165;
const shots = [sceneById('peek'), sceneById('laugh'), sceneById('flip')];
const shotPoster = [0.5, 0.22, 0.63];

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${BG}"/>
${T(30, 40, '11', { s: 11, w: 600, f: C.faint, ls: 1 })}
${T(30, 68, 'ロゴとマスコット', { s: 22, w: 600 })}
${T(30, 92, 'ロゴは実装済みの assets/icon.png のまま。マスコットは、その椀から出てくる月です。', { s: 11.5, f: C.muted })}
${T(30, 140, 'ロゴ', { s: 11, w: 600, f: C.muted })}
${appIcon(40, 160, 96)}
${appIcon(190, 184, 48)}
${appIcon(258, 196, 24)}
${T(40, 292, '96px', { s: 9, f: C.faint })}
${T(182, 292, '48px', { s: 9, f: C.faint })}
${T(250, 292, '24px', { s: 9, f: C.faint })}
${T(300, 292, '緑 #1F4D42、椀 #F3F1E9、月 #E2B271。色はアイコンから取っています。', { s: 9, f: C.muted })}
${T(30, 340, 'マスコット「つきのこ」の表情', { s: 11, w: 600, f: C.muted })}
${poses
  .map(([face, arms, label], i) => {
    const x = 70 + i * 150;
    return (
      `<g transform="translate(${x} 402) scale(1.15)">${charSvg(34, face, arms)}</g>` +
      T(x - 26, 470, label, { s: 9, f: C.faint })
    );
  })
  .join('')}
${T(30, 512, '動き', { s: 11, w: 600, f: C.muted })}
${shots
  .map((s, i) => {
    const x = 30 + i * 262, y = 528;
    return (
      `<g transform="translate(${x} ${y})"><g transform="scale(${shotW / 320})"><rect width="320" height="220" rx="26" fill="${CARD}"/>${frame(s, shotPoster[i])}</g></g>` +
      T(x, y + shotH + 22, `${s.no} ${s.title}`, { s: 10.5, w: 600 })
    );
  })
  .join('')}
${T(30, 742, '全部で10種。動くSVGは 12-mascot-anim.svg に。ホームのトップカードは、この動きだけを置いて文字を出しません。', { s: 9.5, f: C.muted })}
</svg>`;
render(svg, '11-icon-mascot', W);
