import { C, T, R, CIRC, mascot, logo, render } from './kit.mjs';

const BG = '#EDEAE0';

{
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="740" viewBox="0 0 860 740">
<rect width="860" height="740" fill="${BG}"/>
${T(30, 40, '11', { s: 11, w: 600, f: C.faint, ls: 1 })}
${T(30, 68, 'マークとマスコット', { s: 22, w: 600 })}
${T(30, 92, 'ロゴは現行のまま。色も変えていません。マスコットは、ホームのカードの中だけで動きます。', { s: 11.5, f: C.muted })}
${T(30, 140, 'ロゴ', { s: 11, w: 600, f: C.muted })}
${logo(96, 212, 96)}
${logo(250, 212, 48)}
${logo(340, 212, 24)}
${T(60, 290, '96px', { s: 9, f: C.faint })}
${T(232, 290, '48px', { s: 9, f: C.faint })}
${T(322, 290, '24px', { s: 9, f: C.faint })}
${T(380, 290, '椀と月。24px でも潰れない。', { s: 9, f: C.muted })}
${T(30, 340, 'マスコット「つきのこ」', { s: 11, w: 600, f: C.muted })}
${mascot(60, 360, 96, { pose: 'idle' })}
${mascot(220, 360, 96, { pose: 'blink' })}
${mascot(380, 360, 96, { pose: 'cheer' })}
${T(60, 486, 'ふつう', { s: 9, f: C.faint })}
${T(220, 486, 'まばたき', { s: 9, f: C.faint })}
${T(380, 486, 'よろこぶ', { s: 9, f: C.faint })}
${T(30, 536, 'カードの上では', { s: 11, w: 600, f: C.muted })}
${R(30, 552, 360, 164, { rx: 22, f: C.accent })}
${CIRC(350, 700, 60, { f: C.surface, op: 0.05 })}
${mascot(66, 566, 110, { pose: 'idle', bowl: C.surface })}
${T(196, 622, 'こんばんは。', { s: 15, w: 600, f: C.surface })}
${T(196, 650, '今夜のごはん、', { s: 15, w: 600, f: C.surface })}
${T(196, 674, '決めてあるよ。', { s: 15, w: 600, f: C.surface })}
${R(420, 552, 410, 164, { rx: 16, f: C.surface, st: C.border })}
${T(438, 580, '動きと置き場所', { s: 10.5, w: 600, f: C.muted })}
${T(438, 608, '2秒周期で、ゆっくり12px上下。まばたきは4秒に1回。', { s: 9.5, f: C.text })}
${T(438, 632, '話すときだけ「よろこぶ」の顔になる。', { s: 9.5, f: C.text })}
${T(438, 656, '置くのはホームのカードの中だけ。文字は下に1行、20文字まで。', { s: 9.5, f: C.text })}
${T(438, 680, '96〜140px で使う。48px でも顔は残る。', { s: 9.5, f: C.text })}
</svg>`;
  render(svg, '11-mark-mascot', 860);
}
