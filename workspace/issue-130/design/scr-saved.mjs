import { C, T, TL, R, CIRC, P, icon, card, pill, bar } from './kit.mjs';

function nav(title, right) {
  return (
    icon('chevL', 20, 70, 20, { f: C.muted }) +
    T(48, 86, title, { s: 17, w: 600 }) +
    (right ?? '')
  );
}

/* 15 保存した献立 */
export function savedPlans() {
  const plans = [
    ['12月12日 〜 1月8日', '28日分 ・ 1,820 kcal/日', '表示中', true, '今日 21:32'],
    ['11月14日 〜 12月11日', '28日分 ・ 1,780 kcal/日', '完了', false, '12月11日'],
    ['10月17日 〜 11月13日', '28日分 ・ 1,760 kcal/日', '完了', false, '11月13日'],
    ['9月19日 〜 10月16日', '28日分 ・ 1,790 kcal/日', '完了', false, '10月16日'],
  ];
  return [
    nav('保存した献立', T(366, 86, '新しく組む', { s: 10.5, f: C.accent, a: 'end' })),
    T(24, 114, '組み直すたびに、前の献立はここに残ります。', { s: 10.5, f: C.muted }),
    plans
      .map(([period, sub, status, current, when], i) => {
        const y = 140 + i * 112;
        return (
          card(24, y, 342, 100, { rx: 16, st: current ? C.accent : C.border, sw: current ? 1.4 : 1 }) +
          R(40, y + 20, 3, 36, { rx: 1.5, f: current ? C.accent : C.accentLine }) +
          T(56, y + 32, period, { s: 14.5, w: 600 }) +
          T(56, y + 54, sub, { s: 10.5, f: C.muted }) +
          pill(current ? 284 : 284, y + 16, 62, 22, status, {
            selected: current,
            s: 9,
            f: current ? C.accent : C.shade,
            st: current ? C.accent : C.shade,
            fg: current ? C.surface : C.muted,
          }) +
          T(56, y + 80, `保存 ${when}`, { s: 9, f: C.faint }) +
          T(352, y + 80, '開く ›', { s: 10.5, f: C.accent, a: 'end' })
        );
      })
      .join(''),
    T(24, 632, '献立と買い物リストのチェックは、ひとつのバックアップに含まれます。', {
      s: 9.5,
      f: C.faint,
    }),
  ].join('');
}
