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
    ['breakfast', '朝食', 'オートミールとヨーグルト', '480 kcal'],
    ['lunch', '昼食', '鶏むねの照り焼き', '620 kcal'],
    ['dinner', '夕食', '鮭の塩焼きと味噌汁', '680 kcal'],
  ];
  return [
    T(24, 80, '12月12日 金曜日', { s: 11, f: C.muted }),
    T(24, 114, 'こんばんは', { s: 24, w: 600 }),
    avatar(326, 66, 40, 'せ'),
    // 今日のカード
    R(24, 136, 342, 200, { rx: 22, f: C.accent }),
    CIRC(336, 300, 74, { f: C.surface, op: 0.05 }),
    T(44, 170, '今日の献立', { s: 11, w: 500, f: C.surface, op: 0.75 }),
    ring(104, 238, 44, 1780 / 1900, { track: '#FBFAF455', color: C.bg, sw: 7 }),
    T(104, 236, '1,780', { s: 22, w: 700, f: C.surface, a: 'middle' }),
    T(104, 254, 'kcal', { s: 9, f: C.surface, a: 'middle', op: 0.7 }),
    T(104, 272, '目標 1,900', { s: 9, f: C.surface, a: 'middle', op: 0.55 }),
    T(176, 214, 'あと 120 kcal', { s: 14.5, w: 600, f: C.surface }),
    TL(176, 240, ['夜は 鮭の塩焼きと', '味噌汁です。'], { s: 11.5, lh: 18, f: C.surface, op: 0.82 }),
    T(176, 292, '3食 + 間食', { s: 10, f: C.surface, op: 0.55 }),
    // 3食
    T(24, 364, '今日の3食', { s: 12, w: 600, f: C.muted }),
    T(366, 364, '献立を見る ›', { s: 11, f: C.accent, a: 'end' }),
    meals
      .map(([kind, type, name, kcal], i) => {
        const y = 376 + i * 72;
        return (
          card(24, y, 342, 64, { rx: 14 }) +
          mealArt(kind, 34, y + 10, 44) +
          T(92, y + 25, type, { s: 10, f: C.muted }) +
          T(92, y + 46, name, { s: 14, w: 600 }) +
          T(330, y + 38, kcal, { s: 10.5, f: C.muted, a: 'end' }) +
          icon('chevR', 342, y + 25, 14, { f: C.faint })
        );
      })
      .join(''),
    // 今週の帳尻
    card(24, 600, 342, 96, { rx: 16 }),
    T(40, 624, '今週の帳尻', { s: 11, w: 600, f: C.muted }),
    T(352, 624, '残り2日', { s: 10, f: C.muted, a: 'end' }),
    bar(40, 640, 306, 0.5, { h: 6, color: C.accentSoft, track: C.shade }),
    LINE(193, 636, 193, 650, { st: C.accentLine, sw: 1.4 }),
    CIRC(169, 643, 5, { f: C.accent }),
    T(40, 672, 'あと 80 kcal でちょうど', { s: 12.5, w: 600, f: C.number }),
    T(40, 688, '残りの日で自動的に調整します', { s: 10, f: C.muted }),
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
    T(366, 112, '保存した献立 ›', { s: 11, f: C.accent, a: 'end' }),
    grid,
    // 選んだ日
    card(24, 436, 342, 108, { rx: 16 }),
    T(40, 464, '12月12日(金)', { s: 15, w: 600 }),
    T(40, 484, '3食 + 間食 ・ 1,780 kcal', { s: 11, f: C.muted }),
    chip(40, 496, '朝 オートミール', { w: 108, h: 24, s: 9.5 }),
    chip(156, 496, '昼 鶏むね', { w: 80, h: 24, s: 9.5 }),
    chip(244, 496, '夜 鮭', { w: 62, h: 24, s: 9.5 }),
    T(352, 464, '開く ›', { s: 11.5, f: C.accent, a: 'end' }),
    // 月の帳尻
    card(24, 560, 342, 92, { rx: 16 }),
    T(40, 586, '今月の帳尻', { s: 11, w: 600, f: C.muted }),
    T(352, 586, '+320 kcal ・ 31日', { s: 10.5, f: C.muted, a: 'end' }),
    bar(40, 602, 306, 0.5, { h: 8, color: C.accentSoft }),
    LINE(193, 597, 193, 615, { st: C.accentLine, sw: 1.4 }),
    CIRC(208, 606, 5, { f: C.accent }),
    T(40, 636, '1日ずつではなく、期間で見ています。', { s: 10, f: C.muted }),
    // 長押しの案内
    TL(24, 684, ['日付を長押しすると、期間を選んで', '買い物リストにできます。'], {
      s: 10.5,
      lh: 16,
      f: C.muted,
    }),
    T(24, 722, '琥珀の日は、前後の日で調整が入った日です。', { s: 9, f: C.faint }),
  ].join('');
}

/* 06 1日詳細 */
export function day() {
  const meals = [
    ['breakfast', '朝食', 'オートミールとヨーグルト', '480 kcal ・ P 22 ・ F 12 ・ C 62'],
    ['lunch', '昼食', '鶏むねの照り焼き', '620 kcal ・ P 42 ・ F 16 ・ C 72'],
    ['dinner', '夕食', '鮭の塩焼きと味噌汁', '680 kcal ・ P 32 ・ F 24 ・ C 76'],
    ['snack', '間食', 'ゆで卵とアーモンド', '120 kcal ・ P 6 ・ F 8 ・ C 4'],
  ];
  return [
    nav('12月12日(金)', icon('more', 342, 70, 20, { f: C.muted })),
    card(24, 104, 342, 104, { rx: 16 }),
    ring(74, 156, 32, 1780 / 1900, { sw: 6 }),
    T(74, 161, '1,780', { s: 13.5, w: 700, f: C.number, a: 'middle' }),
    T(126, 138, '目標 1,900 kcal', { s: 10.5, f: C.muted }),
    T(126, 164, 'あと 120 kcal', { s: 15, w: 600, f: C.number }),
    T(126, 188, 'P 96 ・ F 52 ・ C 210 g', { s: 10, f: C.muted }),
    // リカバリーの知らせ
    R(24, 220, 342, 40, { rx: 12, f: C.accentSoft }),
    T(40, 245, '昨日の外食を、今日以降で調整しています', { s: 10.5, f: C.accent }),
    icon('chevR', 344, 232, 14, { f: C.accent }),
    meals
      .map(([kind, type, name, nu], i) => {
        const y = 276 + i * 96;
        return (
          card(24, y, 342, 88, { rx: 16 }) +
          mealArt(kind, 34, y + 22, 44) +
          T(90, y + 28, type, { s: 10, f: C.muted }) +
          T(90, y + 50, name, { s: 14.5, w: 600 }) +
          T(90, y + 70, nu, { s: 10, f: C.muted }) +
          icon('chevR', 342, y + 36, 16, { f: C.faint })
        );
      })
      .join(''),
    T(24, 688, '枠をタップすると、選び直し・申告ができます。', { s: 10.5, f: C.muted }),
    T(195, 736, 'この日の買い物を見る ›', { s: 12, f: C.accent, a: 'middle' }),
  ].join('');
}

/* 07 申告シート */
export function declareSheet() {
  const opts = [
    ['家で食べた', 'そのまま', true],
    ['外食した', 'ラーメンなど', false],
    ['コンビニで済ませた', 'おすすめの組み合わせ', false],
    ['食べなかった', '抜いた', false],
  ];
  return [
    // 背景（1日詳細の簡略）
    nav('12月12日(金)', ''),
    card(24, 104, 342, 104, { rx: 16 }),
    ring(74, 156, 32, 1780 / 1900, { sw: 6 }),
    T(74, 161, '1,780', { s: 13.5, w: 700, f: C.number, a: 'middle' }),
    T(126, 138, '目標 1,900 kcal', { s: 10.5, f: C.muted }),
    T(126, 164, 'あと 120 kcal', { s: 15, w: 600, f: C.number }),
    [0, 1, 2, 3]
      .map((i) => card(24, 276 + i * 96, 342, 88, { rx: 16 }))
      .join(''),
    R(0, 0, 390, 844, { f: '#1F2A26', op: 0.38 }),
    // シート
    R(0, 300, 390, 544, { rx: 28, f: C.surface }),
    R(171, 314, 48, 5, { rx: 2.5, f: C.border }),
    T(32, 372, '夕食をどうしましたか', { s: 19, w: 600 }),
    T(358, 372, 'やめる', { s: 11.5, f: C.muted, a: 'end' }),
    T(32, 396, '12月12日(金) ・ 鶏むねの照り焼き', { s: 10.5, f: C.muted }),
    opts
      .map(([label, sub, sel], i) => {
        const x = 32 + (i % 2) * 172;
        const y = 416 + Math.floor(i / 2) * 74;
        return (
          R(x, y, 154, 64, {
            rx: 14,
            f: sel ? C.accentSoft : C.surface,
            st: sel ? C.accent : C.border,
            sw: sel ? 1.6 : 1,
          }) +
          T(x + 14, y + 27, label, { s: 12, w: 600, f: sel ? C.number : C.text }) +
          T(x + 14, y + 46, sub, { s: 9.5, f: C.muted }) +
          (sel
            ? CIRC(x + 136, y + 16, 8, { f: C.accent }) +
              icon('check', x + 130, y + 10, 12, { f: C.surface, sw: 2.4 })
            : '')
        );
      })
      .join(''),
    T(32, 590, 'だいたいの量', { s: 10.5, w: 600, f: C.muted }),
    T(32, 620, '980 kcal', { s: 22, w: 700, f: C.number }),
    // スライダー
    R(32, 636, 326, 6, { rx: 3, f: C.shade }),
    R(32, 636, 199, 6, { rx: 3, f: C.accent }),
    CIRC(231, 639, 11, { f: C.surface, st: C.accent, sw: 2 }),
    T(32, 662, '軽め', { s: 9.5, f: C.muted }),
    T(195, 662, 'ふつう', { s: 9.5, f: C.muted, a: 'middle' }),
    T(358, 662, 'しっかり', { s: 9.5, f: C.muted, a: 'end' }),
    // 調整の予告
    R(32, 676, 326, 76, { rx: 14, f: C.accentSoft }),
    T(44, 702, '残り6日で、1日 30 kcal ずつ調整', { s: 12, w: 600, f: C.number }),
    T(44, 722, '今日の分は、明日以降で静かに取り返します。', { s: 9.5, f: C.muted }),
    R(44, 732, 298, 4, { rx: 2, f: C.accent, op: 0.35 }),
    R(44, 732, 150, 4, { rx: 2, f: C.accent }),
    R(32, 768, 326, 52, { rx: 16, f: C.accent }),
    T(195, 800, 'この内容で申告', { s: 15, w: 600, f: C.surface, a: 'middle' }),
  ].join('');
}
