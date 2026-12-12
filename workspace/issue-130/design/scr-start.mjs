import { C, T, TL, R, CIRC, P, icon, card, pill, chip, avatar, ring, bar, toggle, mealArt } from './kit.mjs';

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
    R(24, 596, 342, 58, { rx: 18, f: C.accent }),
    icon('faceid', 62, 612, 24, { f: C.surface, sw: 1.8 }),
    T(205, 631, 'パスキーで始める', { s: 16, w: 600, f: C.surface, a: 'middle' }),
    T(195, 690, 'この端末だけで使う', { s: 13, f: C.muted, a: 'middle' }),
    TL(195, 752, ['パスキーは指紋・顔認証で使う鍵です。', 'パスワードもメールアドレスも要りません。'], {
      s: 10.5,
      lh: 18,
      f: C.faint,
      a: 'middle',
    }),
  ].join('');
}

/* 02 パスキー作成（シート） */
export function passkeySheet() {
  return [
    // 背景（ようこその簡略）
    CIRC(195, 170, 26, { f: C.amber }),
    P('M158 190H232A37 38 0 0 1 158 190Z', { f: C.accent }),
    T(195, 268, 'コンバン', { s: 24, w: 700, a: 'middle', ls: 2 }),
    R(24, 560, 342, 54, { rx: 16, f: C.accent, op: 0.25 }),
    T(195, 592, 'パスキーで始める', { s: 15, w: 600, f: C.surface, a: 'middle', op: 0.8 }),
    R(0, 0, 390, 844, { f: '#1F2A26', op: 0.34 }),
    // シート
    R(0, 400, 390, 444, { rx: 28, f: C.surface }),
    R(171, 414, 48, 5, { rx: 2.5, f: C.border }),
    R(32, 444, 56, 56, { rx: 16, f: C.accentSoft }),
    icon('faceid', 48, 460, 24, { f: C.accent, sw: 1.8 }),
    T(32, 540, 'パスキーを作成', { s: 20, w: 600 }),
    T(358, 462, 'あとで', { s: 12, f: C.muted, a: 'end' }),
    TL(32, 572, ['指紋か顔認証で、この端末に鍵を作ります。'], { s: 12.5, lh: 19, f: C.muted }),
    ...[0, 1, 2].map((i) => {
      const y = 620 + i * 44;
      return (
        CIRC(42, y, 10, { f: C.accentSoft }) +
        icon('check', 34, y - 8, 16, { f: C.accent, sw: 2.2 }) +
        T(62, y + 4, ['プロフィールと献立は、このアカウントに保存', '機種変更は、同じパスキーで復元', 'パスワードはありません'][i], {
          s: 12.5,
          f: C.text,
        })
      );
    }),
    R(32, 728, 326, 52, { rx: 16, f: C.accent }),
    icon('faceid', 60, 742, 22, { f: C.surface, sw: 1.8 }),
    T(207, 760, 'Face ID で続ける', { s: 15, w: 600, f: C.surface, a: 'middle' }),
    TL(207, 800, ['iCloud キーチェーン / Google パスワード マネージャーに', '保存されます'], {
      s: 9.5,
      lh: 14,
      f: C.faint,
      a: 'middle',
    }),
  ].join('');
}
