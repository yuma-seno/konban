import { C, T, R, CIRC, appIcon, bowl, mochi, render } from './kit.mjs';

const BG = '#EDEAE0';

{
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="820" viewBox="0 0 860 820">
<rect width="860" height="820" fill="${BG}"/>
${T(30, 40, '11', { s: 11, w: 600, f: C.faint, ls: 1 })}
${T(30, 68, 'ロゴとマスコット', { s: 22, w: 600 })}
${T(30, 92, 'ロゴは実装済みの assets/icon.png のまま。色も形も変えていません。マスコットは、その椀から飛び出す月です。', { s: 11.5, f: C.muted })}
${T(30, 140, 'ロゴ', { s: 11, w: 600, f: C.muted })}
${appIcon(40, 160, 96)}
${appIcon(190, 184, 48)}
${appIcon(258, 196, 24)}
${T(40, 292, '96px', { s: 9, f: C.faint })}
${T(182, 292, '48px', { s: 9, f: C.faint })}
${T(250, 292, '24px', { s: 9, f: C.faint })}
${T(300, 292, 'アプリのアイコンと同じ。緑は #1F4D42、椀は #F3F1E9、月は #E2B271。', { s: 9, f: C.muted })}
${T(30, 340, 'マスコット「つきのこ」', { s: 11, w: 600, f: C.muted })}
${mochi(70, 400, 26, { sx: 1.3, sy: 0.72 })}
${mochi(170, 396, 24, { sx: 0.86, sy: 1.2 })}
${mochi(270, 392, 26, { arms: 'up', mood: 'open' })}
${bowl(410, 430, 84)}
${mochi(410, 396, 15)}
${T(52, 462, 'つぶれる', { s: 9, f: C.faint })}
${T(152, 462, 'のびる', { s: 9, f: C.faint })}
${T(250, 462, 'とぶ', { s: 9, f: C.faint })}
${T(392, 462, '椀のなか', { s: 9, f: C.faint })}
${T(30, 506, '動き', { s: 11, w: 600, f: C.muted })}
${R(30, 522, 800, 196, { rx: 18, f: C.accent })}
<path d="M200 664Q280 566 400 594T620 652" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.6" stroke-dasharray="3 6" stroke-linecap="round"/>
${bowl(200, 700, 150)}
${mochi(200, 664, 15, { sx: 1.24, sy: 0.78 })}
${mochi(280, 606, 15, { sx: 0.86, sy: 1.18 })}
${mochi(400, 594, 20, { arms: 'up', mood: 'open' })}
${mochi(520, 624, 15, { sx: 0.86, sy: 1.18 })}
${mochi(620, 656, 15, { sx: 1.24, sy: 0.78 })}
${T(700, 560, '4.8秒で一回り', { s: 10.5, w: 600, f: C.surface })}
${T(700, 584, '着地でつぶれ、', { s: 9.5, f: C.surface })}
${T(700, 602, '空中でのびる。', { s: 9.5, f: C.surface })}
${T(700, 632, '椀は動かない。', { s: 9.5, f: C.surface })}
${T(30, 754, 'ホームのカードの中だけ。文字は右上に1行、声だけを置きます。', { s: 9.5, f: C.text })}
${T(30, 778, '大きさは96〜140px。24px では使いません。', { s: 9.5, f: C.text })}
</svg>`;
  render(svg, '11-icon-mascot', 860);
}
