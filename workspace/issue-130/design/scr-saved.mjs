import { C, T, TL, R, CIRC, P, icon, card, pill, bar } from './kit.mjs';

function nav(title, right) {
  return (
    icon('chevL', 20, 70, 20, { f: C.muted }) +
    T(48, 86, title, { s: 17, w: 600 }) +
    (right ?? '')
  );
}

/* 15 献立の履歴 */
export function savedPlans() {
  const plans = [
    ['いまの献立', '鮭の塩焼き、鶏むねの照り焼き ほか', '今日 21:32', true],
    ['12月9日の献立', '豚の生姜焼き、鯖の味噌煮 ほか', '12月9日 21:05', false],
    ['12月2日の献立', '鶏の照り焼き、鮭の塩焼き ほか', '12月2日 20:48', false],
    ['11月25日の献立', '麻婆豆腐、鮭の塩焼き ほか', '11月25日 20:12', false],
  ];
  return [
    nav('献立の履歴'),
    T(24, 114, '組み直すたびに、まえの献立が残ります。', { s: 10.5, f: C.muted }),
    plans
      .map(([title, dishes, when, current], i) => {
        const y = 140 + i * 112;
        return (
          card(24, y, 342, 100, { rx: 16, st: current ? C.accent : C.border, sw: current ? 1.4 : 1 }) +
          R(40, y + 22, 3, 36, { rx: 1.5, f: current ? C.accent : C.accentLine }) +
          T(56, y + 32, title, { s: 14.5, w: 600 }) +
          T(56, y + 54, dishes, { s: 9.5, f: C.muted }) +
          (current
            ? pill(284, y + 16, 62, 22, '表示中', {
                selected: true,
                s: 9,
                f: C.accent,
                st: C.accent,
                fg: C.surface,
              })
            : '') +
          T(56, y + 80, when, { s: 9, f: C.faint }) +
          T(352, y + 80, '開く ›', { s: 10.5, f: C.accent, a: 'end' })
        );
      })
      .join(''),
    T(24, 630, '開くと、その献立に戻せます。', { s: 10, f: C.muted }),
  ].join('');
}
