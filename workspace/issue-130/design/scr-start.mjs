import { C, T, TL, R, CIRC, P, LINE, icon, card, pill, chip, avatar, ring, bar, toggle, mealArt } from './kit.mjs';

/* 01 ようこそ */
export function welcome() {
  return [
    // マーク（椀と月）
    CIRC(195, 232, 36, { f: C.amber }),
    P('M138 258H252A57 58 0 0 1 138 258Z', { f: C.accent }),
    T(195, 392, 'コンバン', { s: 32, w: 700, a: 'middle', ls: 2 }),
    T(195, 424, '1ヶ月の献立を、栄養から。', { s: 13, f: C.muted, a: 'middle' }),
    T(195, 500, '毎食の記録はいりません。', { s: 15, w: 500, a: 'middle' }),
    T(195, 530, '提案どおりに食べるだけで、整います。', { s: 15, w: 500, a: 'middle' }),
    // 主ボタンは1つだけ
    R(24, 596, 342, 58, { rx: 18, f: C.surface, st: C.border, sw: 1.2 }),
    T(58, 632, 'G', { s: 21, w: 700, f: '#4285F4' }),
    T(208, 632, 'Googleで続ける', { s: 16, w: 600, a: 'middle' }),
    T(195, 690, 'アカウントで入れば、どの端末でも続きから始まります。', { s: 10.2, f: C.muted, a: 'middle' }),
  ].join('');
}

/* 02 はじめの設定 1/2 — 目標 */
export function setup() {
  const goals = [
    ['痩せたい', '少しずつ体重を落とす', '1,650 kcal めやす', false],
    ['健康でいたい', 'いまの体をたもつ', '1,900 kcal めやす', true],
    ['体を鍛えたい', 'たんぱく質を多めに', '2,200 kcal めやす', false],
  ];
  return [
    T(24, 80, 'はじめに ・ 1/2', { s: 11, f: C.muted }),
    T(24, 120, '何を目指しますか', { s: 22, w: 600 }),
    T(24, 146, '献立と栄養の計算に使います。あとから変えられます。', { s: 10.2, f: C.muted }),
    ...goals.map(([title, sub, kcal, on], i) => {
      const y = 176 + i * 112;
      const radio = on
        ? CIRC(330, y + 48, 11, { f: C.accent }) +
          icon('check', 323, y + 41, 14, { f: C.surface, sw: 2.4 })
        : CIRC(330, y + 48, 11, { f: 'none', st: C.border, sw: 1.4 });
      return (
        R(24, y, 342, 96, { rx: 16, f: on ? C.accentSoft : C.surface, st: on ? C.accent : C.border, sw: on ? 1.6 : 1 }) +
        T(44, y + 34, title, { s: 15.5, w: 600, f: on ? C.number : C.text }) +
        T(44, y + 58, sub, { s: 10.5, f: on ? C.text : C.muted }) +
        T(44, y + 80, kcal, { s: 9.5, f: C.faint }) +
        radio
      );
    }),
    R(24, 532, 342, 54, { rx: 16, f: C.accent }),
    T(195, 565, '次へ', { s: 15, w: 600, f: C.surface, a: 'middle' }),
    T(195, 616, '次に、からだのことを聞きます。', { s: 10, f: C.muted, a: 'middle' }),
    T(195, 640, '年齢・性別・身長・体重・活動量の5つです。', { s: 10, f: C.muted, a: 'middle' }),
  ].join('');
}
