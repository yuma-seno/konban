import { C, T, TL, R, CIRC, P, LINE, icon, card, pill, chip, toggle, bar, avatar } from './kit.mjs';

function nav(title, right) {
  return (
    icon('chevL', 20, 70, 20, { f: C.muted }) +
    T(48, 86, title, { s: 17, w: 600 }) +
    (right ?? '')
  );
}

/* 13 プロフィール（家族） */
export function profiles() {
  const pfc = [
    ['たんぱく質', 110, 0.23],
    ['脂質', 58, 0.27],
    ['炭水化物', 240, 0.5],
  ];
  return [
    nav('プロフィール', T(366, 86, '編集', { s: 10.5, f: C.accent, a: 'end' })),
    card(24, 104, 342, 80, { rx: 16, st: C.accent, sw: 1.5 }),
    avatar(40, 122, 44, 'せ'),
    T(98, 144, 'せの', { s: 15, w: 600 }),
    T(98, 164, '30代・女性 ・ 1,900 kcal', { s: 10.5, f: C.muted }),
    pill(296, 128, 54, 22, '表示中', { selected: true, s: 9 }),
    card(24, 192, 342, 80, { rx: 16 }),
    avatar(40, 210, 44, 'ゆ'),
    T(98, 232, 'ゆう', { s: 15, w: 600 }),
    T(98, 252, '30代・男性 ・ 2,400 kcal', { s: 10.5, f: C.muted }),
    card(24, 280, 342, 52, { rx: 14, f: 'none', st: C.border }),
    T(195, 312, '+ 家族を追加', { s: 11.5, f: C.accent, a: 'middle' }),
    T(24, 364, 'せのさんの目安', { s: 11, w: 600, f: C.muted }),
    card(24, 372, 342, 200, { rx: 16 }),
    pfc
      .map(([name, target, share], i) => {
        const y = 396 + i * 32;
        return (
          T(40, y, name, { s: 10.5, f: C.muted }) +
          T(352, y, `${target} g ・ ${Math.round(share * 100)}%`, { s: 10.5, f: C.muted, a: 'end' }) +
          bar(40, y + 6, 312, share, { h: 5 })
        );
      })
      .join(''),
    T(40, 508, '避けたい', { s: 9.5, f: C.muted }),
    chip(96, 496, '乳製品', { s: 9.5, h: 24 }),
    chip(156, 496, '辛いもの', { s: 9.5, h: 24 }),
    T(40, 552, '食べたい', { s: 9.5, f: C.muted }),
    chip(96, 540, '魚', { s: 9.5, h: 24 }),
    chip(130, 540, '豆腐', { s: 9.5, h: 24 }),
    chip(172, 540, '納豆', { s: 9.5, h: 24 }),
    T(24, 600, 'プロフィールごとに、献立と買い物リストを持ちます。', { s: 10, f: C.muted }),
    R(24, 700, 342, 52, { rx: 16, f: C.accentSoft }),
    T(195, 732, 'この人の献立を組み直す', { s: 13, w: 600, f: C.accent, a: 'middle' }),
  ].join('');
}

/* 14 からだのこと */
export function targets() {
  return [
    nav('からだのこと'),
    // かんたん / 数値
    R(24, 100, 342, 34, { rx: 17, f: C.shade }),
    R(27, 103, 168, 28, { rx: 14, f: C.surface }),
    T(111, 122, 'かんたん', { s: 11.5, w: 600, f: C.accent, a: 'middle' }),
    T(279, 122, '数値で入力', { s: 11.5, f: C.muted, a: 'middle' }),
    card(24, 148, 342, 244, { rx: 16 }),
    T(40, 176, 'からだのこと', { s: 10.5, w: 600, f: C.muted }),
    R(40, 188, 150, 30, { rx: 15, f: C.shade }),
    R(118, 191, 69, 24, { rx: 12, f: C.surface }),
    T(77, 207, '男性', { s: 10.5, f: C.muted, a: 'middle' }),
    T(152, 207, '女性', { s: 10.5, w: 600, f: C.accent, a: 'middle' }),
    T(40, 246, '身長', { s: 10.5, f: C.muted }),
    T(352, 246, '165 cm', { s: 12.5, w: 600, a: 'end' }),
    LINE(40, 258, 352, 258, { st: C.line }),
    T(40, 282, '体重', { s: 10.5, f: C.muted }),
    T(352, 287, '58 kg', { s: 17, w: 700, f: C.number, a: 'end' }),
    R(40, 300, 312, 6, { rx: 3, f: C.shade }),
    R(40, 300, 94, 6, { rx: 3, f: C.accent }),
    CIRC(134, 303, 10, { f: C.surface, st: C.accent, sw: 2 }),
    T(40, 324, '40 kg', { s: 8.5, f: C.faint }),
    T(352, 324, '100 kg', { s: 8.5, f: C.faint, a: 'end' }),
    T(40, 350, '活動量', { s: 10.5, f: C.muted }),
    chip(40, 358, '低い', { s: 10, h: 26 }),
    chip(86, 358, 'ふつう', { s: 10, h: 26, f: C.accent, fg: C.surface }),
    chip(146, 358, '高い', { s: 10, h: 26 }),
    // でる目安
    R(24, 406, 342, 140, { rx: 16, f: C.accentSoft }),
    T(40, 434, '1日の目安', { s: 10.5, f: C.muted }),
    T(40, 470, '1,900 kcal', { s: 28, w: 700, f: C.number }),
    T(40, 496, 'P 93 g ・ F 42 g ・ C 254 g', { s: 11, f: C.text }),
    T(40, 520, '献立はこの目安から自動で組みます。', { s: 9.5, f: C.muted }),
    // 好み
    T(24, 574, '避けたい食材', { s: 10.5, w: 600, f: C.muted }),
    chip(24, 584, '乳製品', { s: 10, h: 26 }),
    chip(84, 584, '辛いもの', { s: 10, h: 26 }),
    chip(148, 584, '甲殻類', { s: 10, h: 26 }),
    chip(206, 584, '+', { s: 12, h: 26, w: 30 }),
    T(24, 644, '食べたい食材', { s: 10.5, w: 600, f: C.muted }),
    chip(24, 654, '魚', { s: 10, h: 26 }),
    chip(58, 654, '豆腐', { s: 10, h: 26 }),
    chip(100, 654, '納豆', { s: 10, h: 26 }),
    chip(142, 654, '野菜', { s: 10, h: 26 }),
    chip(184, 654, '+', { s: 12, h: 26, w: 30 }),
    R(24, 714, 342, 54, { rx: 16, f: C.accent }),
    T(195, 747, 'この内容で保存', { s: 15, w: 600, f: C.surface, a: 'middle' }),
    T(195, 796, '保存すると、この人の献立を組み直します。', { s: 9.5, f: C.muted, a: 'middle' }),
  ].join('');
}

/* 03 設定・アカウント */
export function settings() {
  return [
    T(24, 88, '設定', { s: 24, w: 600 }),
    card(24, 108, 342, 88, { rx: 16 }),
    avatar(44, 126, 44, 'せ'),
    T(102, 150, 'せの', { s: 15, w: 600 }),
    T(102, 170, 'Google アカウントでログイン中', { s: 10.2, f: C.muted }),
    icon('chevR', 346, 144, 16, { f: C.faint }),
    T(24, 232, 'アカウント', { s: 11, w: 600, f: C.muted }),
    card(24, 244, 342, 112, { rx: 16 }),
    T(40, 277, 'Google アカウント', { s: 12.5 }),
    T(340, 277, 'せの@gmail.com', { s: 10, f: C.muted, a: 'end' }),
    icon('chevR', 346, 267, 14, { f: C.faint }),
    LINE(40, 300, 352, 300, { st: C.line }),
    T(40, 328, 'ドライブ', { s: 12.5 }),
    T(340, 328, '同期済み 21:32', { s: 10, f: C.muted, a: 'end' }),
    icon('chevR', 346, 318, 14, { f: C.faint }),
    T(24, 384, '保存', { s: 11, w: 600, f: C.muted }),
    card(24, 396, 342, 112, { rx: 16 }),
    T(40, 428, '保存先', { s: 12.5 }),
    T(340, 428, 'Google ドライブ', { s: 10.5, f: C.muted, a: 'end' }),
    LINE(40, 448, 352, 448, { st: C.line }),
    T(40, 478, '同期', { s: 12.5 }),
    T(340, 478, '変更のたびに自動', { s: 10.5, f: C.muted, a: 'end' }),
    T(40, 498, 'アプリ専用フォルダに、1つのファイルだけ。', { s: 9, f: C.faint }),
    T(24, 540, 'ほかのファイルは見えません。オフラインのときは端末に書きます。', { s: 9.2, f: C.muted }),
    T(24, 574, 'データ', { s: 11, w: 600, f: C.muted }),
    card(24, 586, 342, 76, { rx: 16 }),
    T(40, 618, 'データを削除', { s: 12.5, f: C.notice }),
    T(40, 638, 'Google ドライブのアプリデータと、この端末から消えます', { s: 9.2, f: C.muted }),
    icon('chevR', 346, 614, 14, { f: C.faint }),
    T(24, 700, 'パスワードも、復元の操作もありません。', { s: 10, f: C.muted }),
    T(24, 722, '同じ Google アカウントで続けるだけです。', { s: 10, f: C.muted }),
  ].join('');
}
