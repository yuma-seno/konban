import { C, T, TL, R, CIRC, P, LINE, icon, card, pill, chip, avatar, ring, bar, toggle, mealArt } from './kit.mjs';

function nav(title, right) {
  return (
    icon('chevL', 20, 70, 20, { f: C.muted }) +
    T(48, 86, title, { s: 17, w: 600 }) +
    (right ?? '')
  );
}

/* 04 今日 */
export function home() {
  const meals = [
    ['breakfast', '朝食', 'オートミールとヨーグルト'],
    ['lunch', '昼食', '鶏むねの照り焼き'],
    ['dinner', '夕食', '鮭の塩焼きと味噌汁'],
  ];
  return [
    T(24, 80, '12月12日 金曜日', { s: 11, f: C.muted }),
    T(24, 114, 'こんばんは', { s: 24, w: 600 }),
    avatar(326, 66, 40, 'せ'),
    // 強調カードは「今日中に使うもの」。3食の行と重ならない情報を置く。
    R(24, 136, 342, 180, { rx: 22, f: C.accent }),
    CIRC(336, 300, 74, { f: C.surface, op: 0.05 }),
    T(44, 172, '今日中に使うもの', { s: 11, w: 500, f: C.surface, op: 0.75 }),
    T(44, 224, '牛乳とキャベツ', { s: 26, w: 700, f: C.surface }),
    T(44, 254, '期限が近いので、今日の献立に入れています。', { s: 10.5, f: C.surface, op: 0.78 }),
    R(44, 276, 220, 1, { f: C.surface, op: 0.18 }),
    T(44, 298, '牛乳 12/13 まで ・ キャベツ 12/14 まで', { s: 9.8, f: C.surface, op: 0.72 }),
    T(346, 298, '›', { s: 13, f: C.surface, op: 0.6, a: 'end' }),
    // 3食
    T(24, 344, '今日の3食', { s: 12, w: 600, f: C.muted }),
    T(366, 344, '献立を見る ›', { s: 11, f: C.accent, a: 'end' }),
    meals
      .map(([kind, type, name], i) => {
        const y = 356 + i * 74;
        return (
          card(24, y, 342, 66, { rx: 14 }) +
          mealArt(kind, 34, y + 11, 44) +
          T(92, y + 27, type, { s: 10, f: C.muted }) +
          T(92, y + 48, name, { s: 14, w: 600 }) +
          icon('chevR', 342, y + 26, 14, { f: C.faint })
        );
      })
      .join(''),
    // 申告の入口（2経路のシートへ）
    card(24, 588, 342, 84, { rx: 16 }),
    icon('pencil', 42, 617, 22, { f: C.accent, sw: 1.7 }),
    T(76, 624, '食べたものを記録', { s: 13.5, w: 600 }),
    T(76, 648, '献立と違うとき ・ 追加で食べたとき', { s: 9.8, f: C.muted }),
    icon('chevR', 344, 620, 16, { f: C.faint }),
    T(24, 704, '献立は、からだと好みから自動で組みます。', { s: 10, f: C.muted }),
  ].join('');
}

/* 05 月間カレンダー */
export function calendar() {
  const x0 = 24;
  const cw = (342 - 12) / 7;
  const gap = 2;
  const labels = ['日', '月', '火', '水', '木', '金', '土'];
  // 2025-12-01 は月曜。日曜始まりなので 1 日前に空き。
  const firstWeekday = 1;
  const days = 31;
  const inPlan = (d) => d <= 28;
  const adjusted = new Set([5, 9, 16, 21]);
  let grid = labels
    .map((l, i) =>
      T(x0 + i * (cw + gap) + cw / 2, 136, l, {
        s: 10.5,
        f: C.muted,
        a: 'middle',
      }),
    )
    .join('');

  for (let d = 1; d <= days; d++) {
    const idx = firstWeekday + d - 1;
    const row = Math.floor(idx / 7);
    const col = idx % 7;
    const x = x0 + col * (cw + gap);
    const y = 148 + row * 54;
    const today = d === 12;
    if (today) {
      grid += R(x, y, cw, 50, { rx: 12, f: C.accent });
      grid += T(x + cw / 2, y + 22, String(d), { s: 14, w: 600, f: C.surface, a: 'middle' });
      grid += R(x + cw / 2 - 8, y + 34, 16, 3, { rx: 1.5, f: C.surface, op: 0.9 });
    } else {
      grid += T(x + cw / 2, y + 22, String(d), {
        s: 13.5,
        w: 500,
        f: inPlan(d) ? C.text : C.faint,
        a: 'middle',
      });
      if (inPlan(d)) {
        grid += R(x + cw / 2 - 8, y + 34, 16, 3, {
          rx: 1.5,
          f: adjusted.has(d) ? C.amber : C.accentLine,
        });
      }
    }
  }

  return [
    T(24, 88, '2025年12月', { s: 22, w: 600 }),
    icon('chevL', 296, 70, 20, { f: C.muted }),
    icon('chevR', 336, 70, 20, { f: C.muted }),
    T(24, 112, '今月の献立', { s: 11, f: C.muted }),
    T(366, 112, '今月の栄養 ›', { s: 11, f: C.accent, a: 'end' }),
    grid,
    // 選んだ日。数字は置かず、献立の名前だけ。
    card(24, 436, 342, 108, { rx: 16 }),
    T(40, 464, '12月12日(金)', { s: 15, w: 600 }),
    T(40, 484, '3食 ・ 夜を軽めに', { s: 11, f: C.muted }),
    chip(40, 496, '朝 オートミール', { w: 108, h: 24, s: 9.5 }),
    chip(156, 496, '昼 鶏むね', { w: 80, h: 24, s: 9.5 }),
    chip(244, 496, '夜 鮭', { w: 62, h: 24, s: 9.5 }),
    T(352, 464, '開く ›', { s: 11.5, f: C.accent, a: 'end' }),
    // 長押しの案内
    TL(24, 596, ['日付を長押しすると、期間を選んで', '買い物リストにできます。'], {
      s: 10.5,
      lh: 16,
      f: C.muted,
    }),
    T(24, 660, '琥珀の日は、申告があった日です。', { s: 9, f: C.faint }),
  ].join('');
}

/* 06 1日詳細（申告のあと） */
export function day() {
  const meals = [
    ['breakfast', '朝食', 'オートミールとヨーグルト', '480 kcal ・ P 22 ・ F 12 ・ C 62'],
    ['lunch', '昼食', '鶏むねの照り焼き', '620 kcal ・ P 42 ・ F 16 ・ C 72'],
    ['dinner', '夕食', 'ラーメン（外食）', '900 kcal ・ 申告済み ・ 組み直し済み', true],
    ['snack', '間食', 'ゆで卵とアーモンド', '120 kcal ・ P 6 ・ F 8 ・ C 4'],
  ];
  return [
    nav('12月12日(金)', icon('more', 342, 70, 20, { f: C.muted })),
    // 記録の結果と、組み直す範囲
    R(24, 104, 342, 108, { rx: 16, f: C.accentSoft }),
    CIRC(47, 132, 11, { f: C.accent }),
    icon('check', 40, 125, 14, { f: C.surface, sw: 2.4 }),
    T(70, 137, '夕食を記録しました', { s: 14.5, w: 600, f: C.number }),
    T(70, 162, '献立を組み直しました。', { s: 10.5, f: C.text }),
    T(70, 184, '買い物が済んだ分は、そのまま使います。', { s: 9.5, f: C.muted }),
    meals
      .map(([kind, type, name, nu, declared], i) => {
        const y = 228 + i * 96;
        return (
          card(24, y, 342, 88, { rx: 16, st: declared ? C.accentLine : C.border, sw: 1 }) +
          mealArt(kind, 34, y + 22, 44) +
          T(90, y + 28, type, { s: 10, f: C.muted }) +
          T(90, y + 50, name, { s: 14.5, w: 600 }) +
          T(90, y + 70, nu, { s: 10, f: declared ? C.accent : C.muted }) +
          icon('chevR', 342, y + 36, 16, { f: C.faint })
        );
      })
      .join(''),
    T(24, 648, '記録した分は、これからの献立に反映します。', { s: 10, f: C.muted }),
    T(195, 700, 'この日の買い物を見る ›', { s: 12, f: C.accent, a: 'middle' }),
  ].join('');
}

/* 07 申告シート */
export function declareSheet() {
  return [
    // 背景（1日詳細の簡略）
    nav('12月12日(金)', ''),
    R(24, 104, 342, 108, { rx: 16, f: C.accentSoft }),
    [0, 1, 2, 3].map((i) => card(24, 228 + i * 96, 342, 88, { rx: 16 })).join(''),
    R(0, 0, 390, 844, { f: '#1F2A26', op: 0.38 }),
    // シート
    R(0, 236, 390, 608, { rx: 28, f: C.surface }),
    R(171, 250, 48, 5, { rx: 2.5, f: C.border }),
    T(32, 300, '食べたものを記録', { s: 19, w: 600 }),
    T(358, 300, 'やめる', { s: 11.5, f: C.muted, a: 'end' }),
    T(32, 324, '12月12日(金) ・ 夕食', { s: 10.5, f: C.muted }),
    // 2つの経路
    R(32, 344, 326, 54, { rx: 14, f: C.accentSoft, st: C.accent, sw: 1.5 }),
    T(48, 366, '献立と違うものを食べた', { s: 11.5, w: 600, f: C.number }),
    T(48, 386, '夕食の代わりに', { s: 9.5, f: C.muted }),
    CIRC(336, 356, 8, { f: C.accent }),
    icon('check', 330, 350, 12, { f: C.surface, sw: 2.4 }),
    R(32, 406, 326, 54, { rx: 14, f: C.surface, st: C.border, sw: 1 }),
    T(48, 428, '献立にないものを追加で食べた', { s: 11.5, w: 600 }),
    T(48, 448, '間食・もう一品', { s: 9.5, f: C.muted }),
    // 検索は1本
    R(32, 480, 326, 48, { rx: 14, f: C.surface, st: C.accent, sw: 1.4 }),
    icon('search', 46, 496, 18, { f: C.muted, sw: 1.8 }),
    T(74, 509, 'ラーメン', { s: 13 }),
    T(338, 509, '×', { s: 12, f: C.faint, a: 'end' }),
    // 常時置く一文
    T(32, 552, '近いもので大丈夫。概算でも、健康は保てます。', { s: 10.5, f: C.muted }),
    // 検索結果
    card(32, 566, 326, 128, { rx: 14 }),
    [
      ['ラーメン（醤油）', '500 kcal', true],
      ['餃子', '300 kcal', false],
      ['チャーハン', '700 kcal', false],
    ]
      .map(([name, kcal, sel], i) => {
        const y = 566 + i * 40;
        return (
          (sel ? R(34, y + 3, 322, 34, { rx: 10, f: C.accentSoft }) : '') +
          (i > 0 ? LINE(46, y + 1, 344, y + 1, { st: C.line }) : '') +
          T(52, y + 26, name, { s: 12.5, w: sel ? 600 : 400, f: sel ? C.number : C.text }) +
          T(330, y + 26, kcal, { s: 10.5, f: C.muted, a: 'end' })
        );
      })
      .join(''),
    R(32, 712, 326, 52, { rx: 16, f: C.accent }),
    T(195, 744, 'この内容で記録', { s: 15, w: 600, f: C.surface, a: 'middle' }),
    T(32, 792, '買い物が済んだ分は、そのまま使います。', { s: 9, f: C.faint }),
    T(32, 810, '足りない分だけ、自動で組み直します。', { s: 9, f: C.faint }),
  ].join('');
}
