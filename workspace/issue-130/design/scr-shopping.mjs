import { C, T, TL, R, CIRC, P, LINE, icon, card, pill, chip, toggle, bar, avatar } from './kit.mjs';

function nav(title, right) {
  return (
    icon('chevL', 20, 70, 20, { f: C.muted }) +
    T(48, 86, title, { s: 17, w: 600 }) +
    (right ?? '')
  );
}

function listRow(y, name, amount, done = false) {
  return (
    CIRC(42, y, 9, { st: done ? C.accent : C.border, sw: 1.4, f: done ? C.accent : 'none' }) +
    (done ? icon('check', 36, y - 6, 12, { f: C.surface, sw: 2.6 }) : '') +
    T(62, y + 4, name, { s: 12.5, f: done ? C.faint : C.text }) +
    T(352, y + 4, amount, { s: 11, f: C.muted, a: 'end' })
  );
}

/* 10 買い物リスト */
export function shopping() {
  return [
    T(24, 88, '買い物', { s: 24, w: 600 }),
    icon('share', 338, 66, 22, { f: C.muted }),
    // 範囲
    card(24, 108, 342, 68, { rx: 16 }),
    T(40, 136, '12月12日 〜 12月14日', { s: 14, w: 600 }),
    T(40, 158, '3日分 ・ 18品 ・ 調味料を除く', { s: 10.5, f: C.muted }),
    pill(292, 124, 58, 28, '変更', { selected: false, f: C.accentSoft, st: C.accentSoft, fg: C.accent, w: 600 }),
    // 切れそうなものは、この1行だけ
    R(24, 186, 342, 36, { rx: 12, f: C.noticeSoft }),
    CIRC(42, 204, 4, { f: C.amber }),
    T(56, 209, 'しょうゆが、そろそろ切れます', { s: 11, w: 500, f: C.notice }),
    T(340, 209, '残り 18% ›', { s: 9.5, f: C.notice, a: 'end' }),
    // 家にあるもの
    T(24, 246, '家にあるものは省く', { s: 12.5, w: 500 }),
    toggle(322, 236, true),
    // 野菜
    T(24, 300, '野菜', { s: 11, w: 600, f: C.muted }),
    card(24, 308, 342, 168, { rx: 14 }),
    listRow(329, '玉ねぎ', '320 g'),
    listRow(371, 'にんじん', '180 g'),
    listRow(413, 'キャベツ', '400 g'),
    listRow(455, 'ほうれん草', '200 g'),
    // 肉・魚
    T(24, 490, '肉・魚', { s: 11, w: 600, f: C.muted }),
    card(24, 498, 342, 84, { rx: 14 }),
    listRow(519, '鶏むね肉', '400 g'),
    listRow(561, '鮭', '240 g'),
    // 乳製品・卵
    T(24, 596, '乳製品・卵', { s: 11, w: 600, f: C.muted }),
    card(24, 604, 342, 84, { rx: 14 }),
    listRow(625, '卵', '240 g'),
    listRow(667, '牛乳', '200 g'),
    // 調味料（畳んだ行）
    R(24, 700, 342, 42, { rx: 12, f: C.accentSoft }),
    T(40, 726, '調味料 6品を省略中', { s: 11, w: 500, f: C.accent }),
    T(352, 726, '表示', { s: 10.5, f: C.accent, a: 'end' }),
  ].join('');
}

/* 11 範囲選択 */
export function rangeSelect() {
  const x0 = 24;
  const cw = (342 - 12) / 7;
  const gap = 2;
  const labels = ['日', '月', '火', '水', '木', '金', '土'];
  const firstWeekday = 1;
  let grid = labels
    .map((l, i) => T(x0 + i * (cw + gap) + cw / 2, 198, l, { s: 10.5, f: C.muted, a: 'middle' }))
    .join('');
  // 連続した帯を先に置く（12〜14 日）
  for (let d = 12; d <= 14; d++) {
    const idx = firstWeekday + d - 1;
    const row = Math.floor(idx / 7);
    const col = idx % 7;
    const x = x0 + col * (cw + gap);
    const y = 208 + row * 50;
    grid += R(x - (d === 12 ? 0 : gap), y, cw + gap, 46, { rx: d === 12 || d === 14 ? 12 : 0, f: C.accentSoft });
  }
  for (let d = 1; d <= 31; d++) {
    const idx = firstWeekday + d - 1;
    const row = Math.floor(idx / 7);
    const col = idx % 7;
    const x = x0 + col * (cw + gap);
    const y = 208 + row * 50;
    const picked = d >= 12 && d <= 14;
    grid += T(x + cw / 2, y + 26, String(d), {
      s: 13.5,
      w: picked ? 600 : 500,
      f: picked ? C.accent : d <= 28 ? C.text : C.faint,
      a: 'middle',
    });
  }
  return [
    T(24, 84, 'キャンセル', { s: 10.5, f: C.accent }),
    T(195, 84, '範囲を選ぶ', { s: 15, w: 600, a: 'middle' }),
    R(24, 104, 342, 40, { rx: 12, f: C.accentSoft }),
    T(40, 129, '長押ししたまま、指を動かして調整できます', { s: 9.5, f: C.accent }),
    T(24, 178, '2025年12月', { s: 18, w: 600 }),
    icon('chevL', 300, 160, 18, { f: C.muted }),
    icon('chevR', 338, 160, 18, { f: C.muted }),
    grid,
    // シート
    R(0, 470, 390, 374, { rx: 26, f: C.surface }),
    R(171, 484, 48, 5, { rx: 2.5, f: C.border }),
    T(32, 524, '12月12日 〜 12月14日', { s: 17, w: 600 }),
    T(32, 548, '3日分 ・ 18品 ・ 調味料を除く', { s: 10.5, f: C.muted }),
    T(32, 578, '玉ねぎ 320 g ・ にんじん 180 g', { s: 10.5, f: C.text }),
    T(32, 602, '鶏むね肉 400 g ・ 鮭 240 g', { s: 10.5, f: C.text }),
    T(32, 626, 'ほか 14品 ・ 調味料 6品は省略', { s: 9.5, f: C.faint }),
    R(32, 648, 326, 52, { rx: 16, f: C.accent }),
    T(195, 680, 'この範囲でリストを作る', { s: 15, w: 600, f: C.surface, a: 'middle' }),
    T(195, 730, '日付を選び直す', { s: 11.5, f: C.muted, a: 'middle' }),
    T(195, 764, '日付をタップすると、その日だけを選べます', { s: 9, f: C.faint, a: 'middle' }),
  ].join('');
}

/* 12 パントリー */
export function pantry() {
  const sections = [
    ['野菜', 160, [
      ['キャベツ', '残り 1/2個', '12/14', true],
      ['にんじん', '残り 2本', '12/17'],
      ['玉ねぎ', '残り 3個', '12/18'],
    ]],
    ['肉・魚', 316, [
      ['鶏むね肉', '残り 200 g', '12/14', true],
      ['鮭', '残り 1切れ', '12/15'],
    ]],
    ['乳製品・卵', 434, [
      ['牛乳', '残り 200 mL', '12/13', true],
      ['卵', '残り 4個', '12/19'],
    ]],
    ['調味料', 552, [
      ['しょうゆ', '残り 18%', '2026/3'],
      ['みりん', '残り 60%', '2026/5'],
      ['塩', '残り 40%', '2027/1'],
    ]],
  ];
  const row = (y, name, rest, expiry, near) =>
    T(40, y + 15, name, { s: 12.5 }) +
    (near ? CIRC(33, y + 26, 2.5, { f: C.notice }) : '') +
    T(40, y + 29, `${expiry} まで`, { s: 9, f: near ? C.notice : C.faint }) +
    T(340, y + 20, rest, { s: 10.5, f: C.muted, a: 'end' });

  return [
    nav('家にあるもの', T(366, 86, '編集', { s: 10.5, f: C.accent, a: 'end' })),
    T(24, 114, '期限が近いものから、献立に入ります。', { s: 10.2, f: C.muted }),
    T(24, 134, '残りは推定。少なくなった調味料は、買い物リストに出ます。', { s: 9.2, f: C.faint }),
    ...sections.map(([label, cardY, rows]) => {
      const list = rows
        .map(([name, rest, expiry, near], i) => {
          const y = cardY + 24 + i * 38;
          return (i > 0 ? LINE(40, y - 3, 340, y - 3, { st: C.line }) : '') + row(y, name, rest, expiry, near);
        })
        .join('');
      const h = rows.length * 38 + 28;
      return (
        card(24, cardY, 342, h, { rx: 14 }) +
        T(40, cardY + 16, label, { s: 10, w: 600, f: C.muted }) +
        list
      );
    }),
    R(24, 710, 342, 44, { rx: 12, f: C.surface, st: C.border, sw: 1 }),
    T(195, 738, '+ 食材を追加', { s: 11.5, f: C.accent, a: 'middle' }),
  ].join('');
}
