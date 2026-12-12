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
  const goals = ['痩せたい', '健康でいたい', '体を鍛えたい'];
  return [
    nav('からだのこと'),
    // かんたん / 数値
    R(24, 100, 342, 34, { rx: 17, f: C.shade }),
    R(27, 103, 168, 28, { rx: 14, f: C.surface }),
    T(111, 122, 'かんたん', { s: 11.5, w: 600, f: C.accent, a: 'middle' }),
    T(279, 122, '数値で入力', { s: 11.5, f: C.muted, a: 'middle' }),
    // 目標
    card(24, 148, 342, 112, { rx: 16 }),
    T(40, 176, '目標', { s: 10.5, w: 600, f: C.muted }),
    ...goals.map((g, i) => {
      const on = g === '健康でいたい';
      const w = [78, 98, 98][i];
      const xs = [40, 126, 232];
      return (
        R(xs[i], 188, w, 30, { rx: 15, f: on ? C.accent : C.shade }) +
        T(xs[i] + w / 2, 208, g, { s: 10.2, w: on ? 600 : 400, f: on ? C.surface : C.muted, a: 'middle' })
      );
    }).join(''),
    T(40, 240, '「健康でいたい」は、いまの体重をたもつ目安で計算します。', { s: 9.2, f: C.muted }),
    // からだのこと
    card(24, 272, 342, 200, { rx: 16 }),
    T(40, 300, 'からだのこと', { s: 10.5, w: 600, f: C.muted }),
    T(40, 330, '年齢', { s: 10.5, f: C.muted }),
    T(352, 330, '34歳', { s: 12.5, w: 600, a: 'end' }),
    T(40, 360, '性別', { s: 10.5, f: C.muted }),
    R(240, 344, 112, 26, { rx: 13, f: C.shade }),
    R(242, 346, 54, 22, { rx: 11, f: C.surface }),
    T(269, 361, '男性', { s: 9.5, f: C.muted, a: 'middle' }),
    T(324, 361, '女性', { s: 9.5, w: 600, f: C.accent, a: 'middle' }),
    LINE(40, 382, 352, 382, { st: C.line }),
    T(40, 406, '身長', { s: 10.5, f: C.muted }),
    T(352, 406, '165 cm', { s: 12.5, w: 600, a: 'end' }),
    LINE(40, 420, 352, 420, { st: C.line }),
    T(40, 444, '体重', { s: 10.5, f: C.muted }),
    T(352, 449, '58 kg', { s: 17, w: 700, f: C.number, a: 'end' }),
    R(40, 458, 312, 5, { rx: 2.5, f: C.shade }),
    R(40, 458, 94, 5, { rx: 2.5, f: C.accent }),
    CIRC(134, 460.5, 9, { f: C.surface, st: C.accent, sw: 2 }),
    // 活動量
    card(24, 484, 342, 76, { rx: 16 }),
    T(40, 512, '活動量', { s: 10.5, f: C.muted }),
    chip(40, 524, '低い', { s: 10, h: 26 }),
    chip(86, 524, 'ふつう', { s: 10, h: 26, f: C.accent, fg: C.surface }),
    chip(146, 524, '高い', { s: 10, h: 26 }),
    // でる目安
    R(24, 572, 342, 128, { rx: 16, f: C.accentSoft }),
    T(40, 600, '1日の目安', { s: 10.5, f: C.muted }),
    T(40, 636, '1,900 kcal', { s: 28, w: 700, f: C.number }),
    T(40, 660, 'P 93 g ・ F 42 g ・ C 254 g', { s: 11, f: C.text }),
    T(40, 684, '「健康でいたい」から計算しています。', { s: 9.2, f: C.muted }),
    R(24, 716, 342, 52, { rx: 16, f: C.accent }),
    T(195, 748, 'この内容で保存', { s: 15, w: 600, f: C.surface, a: 'middle' }),
    T(195, 792, '保存すると、この人の献立を組み直します。', { s: 9.5, f: C.muted, a: 'middle' }),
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
    TL(24, 226, ['アカウントで入れば、', 'どの端末でも続きから始まります。'], {
      s: 10.5,
      lh: 17,
      f: C.muted,
    }),
    T(24, 288, 'あなたの設定', { s: 11, w: 600, f: C.muted }),
    card(24, 300, 342, 88, { rx: 16 }),
    T(40, 333, 'からだのこと', { s: 12.5 }),
    T(340, 333, '目安を計算済み', { s: 10, f: C.muted, a: 'end' }),
    icon('chevR', 346, 323, 14, { f: C.faint }),
    LINE(40, 356, 352, 356, { st: C.line }),
    T(40, 384, 'プロフィール', { s: 12.5 }),
    T(340, 384, '2人', { s: 10, f: C.muted, a: 'end' }),
    icon('chevR', 346, 374, 14, { f: C.faint }),
    T(24, 440, 'データ', { s: 11, w: 600, f: C.muted }),
    card(24, 452, 342, 76, { rx: 16 }),
    T(40, 484, 'データを削除', { s: 12.5, f: C.notice }),
    T(40, 504, 'アプリのデータと、この端末から消えます', { s: 9.2, f: C.muted }),
    icon('chevR', 346, 480, 14, { f: C.faint }),
  ].join('');
}
