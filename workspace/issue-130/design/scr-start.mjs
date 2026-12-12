import { C, T, TL, R, CIRC, P, LINE, icon, card, pill, chip, avatar, ring, bar, toggle, mealArt } from './kit.mjs';

/* 01 ようこそ */
export function welcome() {
  return [
    // マーク（椀と月）
    CIRC(195, 232, 36, { f: C.amber }),
    P('M138 258H252A57 58 0 0 1 138 258Z', { f: C.accent }),
    T(195, 392, 'コンバン', { s: 32, w: 700, a: 'middle', ls: 2 }),
    T(195, 424, '1ヶ月の献立を、栄養から。', { s: 13, f: C.muted, a: 'middle' }),
    T(195, 500, '記録はいりません。', { s: 15, w: 500, a: 'middle' }),
    T(195, 530, '提案どおりに食べるだけで、整います。', { s: 15, w: 500, a: 'middle' }),
    // 主ボタンは1つだけ
    R(24, 596, 342, 58, { rx: 18, f: C.surface, st: C.border, sw: 1.2 }),
    T(58, 632, 'G', { s: 21, w: 700, f: '#4285F4' }),
    T(208, 632, 'Googleで続ける', { s: 16, w: 600, a: 'middle' }),
    T(195, 690, 'データは、あなたの Google ドライブに保存されます。', { s: 10.2, f: C.muted, a: 'middle' }),
    TL(195, 738, ['アプリ専用のフォルダだけを使います。', 'ほかのファイルは見えません。'], {
      s: 9.8,
      lh: 16,
      f: C.faint,
      a: 'middle',
    }),
  ].join('');
}

/* 02 はじめの設定 */
export function setup() {
  const field = (y, label, value) =>
    T(40, y, label, { s: 10.5, f: C.muted }) + T(352, y, value, { s: 13, w: 600, a: 'end' });
  return [
    T(24, 80, 'はじめに', { s: 11, f: C.muted }),
    T(24, 120, 'からだのことを、少しだけ', { s: 22, w: 600 }),
    T(24, 146, '献立と栄養の計算に使います。あとから変えられます。', { s: 10.2, f: C.muted }),
    // 性別・生まれ年
    card(24, 174, 342, 122, { rx: 16 }),
    T(40, 206, '性別', { s: 10.5, f: C.muted }),
    chip(96, 192, '男性', { s: 10, h: 26, w: 54 }),
    chip(156, 192, '女性', { s: 10, h: 26, w: 54, f: C.accent, fg: C.surface }),
    LINE(40, 230, 352, 230, { st: C.line }),
    field(262, '生まれ年', '1993年'),
    // 身長・体重・活動量
    card(24, 312, 342, 132, { rx: 16 }),
    field(344, '身長', '165 cm'),
    LINE(40, 362, 352, 362, { st: C.line }),
    field(392, '体重', '58 kg'),
    T(40, 424, '活動量', { s: 10.5, f: C.muted }),
    chip(96, 410, '低い', { s: 9.5, h: 26, w: 48 }),
    chip(150, 410, 'ふつう', { s: 9.5, h: 26, w: 60, f: C.accent, fg: C.surface }),
    chip(216, 410, '高い', { s: 9.5, h: 26, w: 48 }),
    // 計算された目安（画面には出さない、のではなく、ここで一度だけ見せる）
    R(24, 470, 342, 122, { rx: 16, f: C.accentSoft }),
    T(40, 500, '1日の目安', { s: 10.5, w: 600, f: C.muted }),
    T(40, 536, '1,900 kcal', { s: 30, w: 700, f: C.number }),
    T(40, 560, '献立はこの目安から自動で組みます。', { s: 9.8, f: C.text }),
    T(40, 578, '数字を意識する必要はありません。', { s: 9.8, f: C.muted }),
    R(24, 618, 342, 54, { rx: 16, f: C.accent }),
    T(195, 651, 'はじめる', { s: 15, w: 600, f: C.surface, a: 'middle' }),
    T(24, 716, 'あとから「設定」で変えられます。', { s: 10, f: C.muted }),
    TL(24, 780, ['データは Google ドライブの', 'アプリ専用フォルダに保存されます。'], {
      s: 9.5,
      lh: 15,
      f: C.faint,
    }),
  ].join('');
}
