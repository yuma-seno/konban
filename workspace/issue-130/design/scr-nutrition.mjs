import { C, T, TL, R, CIRC, P, LINE, icon, card, pill, chip, ring, bar } from './kit.mjs';

function nav(title, right) {
  return (
    icon('chevL', 20, 70, 20, { f: C.muted }) +
    T(48, 86, title, { s: 17, w: 600 }) +
    (right ?? '')
  );
}

function segmented(y, labels, active) {
  const w = 342;
  const cw = (w - 6) / labels.length;
  let out = R(24, y, w, 34, { rx: 17, f: C.shade });
  labels.forEach((label, i) => {
    const x = 27 + i * cw;
    const on = label === active;
    if (on) out += R(x, y + 3, cw - 6, 28, { rx: 14, f: C.surface });
    out += T(x + (cw - 6) / 2, y + 22, label, {
      s: 11.5,
      w: on ? 600 : 500,
      f: on ? C.accent : C.muted,
      a: 'middle',
    });
  });
  return out;
}

/* 08 栄養（今日） */
export function nutritionToday() {
  const pfc = [
    ['たんぱく質', 96, 110, 'g'],
    ['脂質', 52, 58, 'g'],
    ['炭水化物', 210, 240, 'g'],
  ];
  const micro = [
    ['ビタミンA', '700 µg'],
    ['ビタミンB1', '1.1 mg'],
    ['ビタミンB2', '1.2 mg'],
    ['ビタミンC', '100 mg'],
    ['ビタミンD', '8.5 µg'],
    ['ビタミンE', '5.5 mg'],
    ['葉酸', '240 µg'],
    ['ビタミンB12', '2.4 µg'],
  ];
  return [
    nav('栄養', T(366, 84, '目標を変える', { s: 10.5, f: C.accent, a: 'end' })),
    segmented(100, ['今日', '今週', '今月'], '今日'),
    ring(195, 214, 58, 1780 / 1900, { sw: 9 }),
    T(195, 212, '1,780', { s: 24, w: 700, f: C.number, a: 'middle' }),
    T(195, 232, 'kcal', { s: 9, f: C.muted, a: 'middle' }),
    T(195, 252, '目標 1,900', { s: 9.5, f: C.muted, a: 'middle' }),
    T(195, 296, 'あと 120 kcal', { s: 12.5, w: 600, f: C.number, a: 'middle' }),
    T(195, 314, '30代・女性・身体活動ふつう（食事摂取基準 2025）', { s: 8.5, f: C.faint, a: 'middle' }),
    // PFC
    pfc
      .map(([name, val, target, unit], i) => {
        const y = 340 + i * 42;
        return (
          T(24, y, name, { s: 11, f: C.text }) +
          T(366, y, `${val} / ${target} ${unit}`, { s: 10.5, f: C.muted, a: 'end' }) +
          bar(24, y + 8, 342, val / target, { h: 6 })
        );
      })
      .join(''),
    // 食物繊維と食塩
    card(24, 468, 342, 76, { rx: 14 }),
    T(40, 492, '食物繊維', { s: 10, f: C.muted }),
    T(40, 512, '18.2 / 18 g', { s: 12.5, w: 600, f: C.number }),
    bar(40, 522, 130, 1, { h: 4 }),
    T(200, 492, '食塩相当量', { s: 10, f: C.muted }),
    T(200, 512, '6.4 / 6.5 g未満', { s: 12.5, w: 600, f: C.number }),
    bar(200, 522, 130, 0.98, { h: 4, color: C.notice }),
    // データの状態
    R(24, 556, 342, 50, { rx: 12, f: C.noticeSoft }),
    TL(40, 576, ['ビタミン・ミネラルは、レシピデータの拡充後に計算します。', 'いまは目標値だけを表示しています。'], {
      s: 9.5,
      lh: 15,
      f: C.notice,
    }),
    LINE(191, 646, 191, 758, { st: C.line }),
    // ビタミン
    T(24, 630, 'ビタミン', { s: 11.5, w: 600, f: C.muted }),
    pill(80, 616, 54, 22, '準備中', { s: 9, f: C.noticeSoft, st: C.noticeSoft, fg: C.notice, w: 500 }),
    micro
      .map(([name, target], i) => {
        const x = i % 2 === 0 ? 24 : 198;
        const y = 654 + Math.floor(i / 2) * 32;
        return (
          T(x, y, name, { s: 10.5, f: C.muted }) +
          T(x + 162, y, `— / ${target}`, { s: 9.5, f: C.faint, a: 'end' })
        );
      })
      .join(''),
    T(24, 792, 'ミネラル 13項目（カルシウム・鉄・亜鉛ほか）  ›', { s: 10.5, f: C.accent }),
  ].join('');
}

/* 09 栄養（今週） */
export function nutritionWeek() {
  const days = ['月', '火', '水', '木', '金', '土', '日'];
  const kcals = [1680, 1980, 1750, 1920, 1700, 1810, 1230];
  const max = 2200;
  const base = 300;
  const scale = 130;
  let bars = '';
  kcals.forEach((v, i) => {
    const h = (v / max) * scale;
    const x = 54 + i * 44;
    const today = i === 6;
    bars += R(x, base - h, 22, h, {
      rx: 5,
      f: today ? C.accentSoft : C.accent,
      op: today ? 1 : 0.9,
    });
    bars += T(x + 11, 318, days[i], { s: 9, f: today ? C.accent : C.muted, a: 'middle', w: today ? 600 : 400 });
  });
  const ty = base - (1900 / max) * scale;
  const rows = [
    ['エネルギー', 0.92, '92%'],
    ['たんぱく質', 1.04, '104%'],
    ['脂質', 0.88, '88%'],
    ['炭水化物', 0.96, '96%'],
    ['食物繊維', 0.74, '74%'],
    ['食塩相当量', 0.96, '96%'],
  ];
  return [
    nav('栄養', T(366, 84, '目標を変える', { s: 10.5, f: C.accent, a: 'end' })),
    segmented(100, ['今日', '今週', '今月'], '今週'),
    T(24, 152, '12月8日 〜 12月14日', { s: 11, f: C.muted }),
    T(366, 152, '残り2日', { s: 10, f: C.muted, a: 'end' }),
    card(24, 164, 342, 190, { rx: 16 }),
    T(40, 190, '1日の kcal', { s: 10.5, w: 600, f: C.muted }),
    T(352, 190, '目標 1,900', { s: 9.5, f: C.muted, a: 'end' }),
    LINE(40, ty, 352, ty, { st: C.accentLine, sw: 1.2, dash: '4 4' }),
    bars,
    T(40, 338, '1日ずつではなく、7日で見ています。', { s: 9.5, f: C.muted }),
    // 充足率
    T(24, 390, '充足率', { s: 11.5, w: 600, f: C.muted }),
    rows
      .map(([name, frac, label], i) => {
        const y = 414 + i * 38;
        const salt = name === '食塩相当量';
        return (
          T(24, y, name, { s: 10.5, f: C.text }) +
          bar(118, y - 8, 170, frac, { h: 6, color: salt ? C.notice : C.accent }) +
          T(366, y, label, { s: 10.5, w: 600, f: salt ? C.notice : C.text, a: 'end' }) +
          (salt ? T(366, y + 14, '目標内', { s: 8.5, f: C.notice, a: 'end' }) : '')
        );
      })
      .join(''),
    // 期間の帳尻
    card(24, 652, 342, 84, { rx: 16 }),
    T(40, 678, '期間の帳尻', { s: 11, w: 600, f: C.muted }),
    T(352, 678, '+40 kcal', { s: 10.5, f: C.number, a: 'end' }),
    bar(40, 694, 306, 0.52, { h: 6, color: C.accentSoft }),
    LINE(193, 690, 193, 704, { st: C.accentLine, sw: 1.4 }),
    T(40, 720, '記録した分は、これからの献立に反映します。', { s: 9.5, f: C.muted }),
    T(24, 766, 'ビタミン・ミネラルは、データ拡充後に追加します。', { s: 9, f: C.faint }),
  ].join('');
}
