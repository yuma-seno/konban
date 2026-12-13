/**
 * 買い物リストの見出しと、範囲選択シートに出す予告(画面 06)。
 *
 * 「3日分 ・ 18品 ・ 調味料を除く」の数字は、畳んだ調味料も1品として数える。
 * 買うものの数を知りたいのであって、売り場の行数を知りたいのではない。
 */
import type { ShoppingRange } from './list';
import type { ShoppingView } from './view';

export interface ShoppingSummary {
  /** 「12月12日 〜 12月14日」。 */
  rangeLabel: string;
  /** 「3日分 ・ 18品 ・ 調味料を除く」。 */
  summary: string;
  /** 何が入るかの例。売り場ごとに1行。 */
  preview: string[];
  /** 「ほか 14品」。残りが無ければ空文字。 */
  more: string;
}

/** 予告に出す売り場の数。シートに3行も4行も並べると、決定ボタンが下に落ちる。 */
const PREVIEW_GROUPS = 2;

export function shoppingSummary(range: ShoppingRange, view: ShoppingView): ShoppingSummary {
  const days = countDays(range);
  const rangeLabel =
    range.from === range.to
      ? formatDate(range.from)
      : `${formatDate(range.from)} 〜 ${formatDate(range.to)}`;

  if (view.kind !== 'items') {
    return { rangeLabel, summary: `${days}日分`, preview: [], more: '' };
  }

  const count =
    view.groups.reduce((total, group) => total + group.items.length, 0) + view.condiments.length;
  const summary = `${days}日分 ・ ${count}品${view.condiments.length > 0 ? ' ・ 調味料を除く' : ''}`;

  const shown = view.groups.slice(0, PREVIEW_GROUPS);
  const preview = shown.map((group) =>
    group.items.map((item) => `${item.name} ${item.g} g`).join(' ・ '),
  );
  const shownCount = shown.reduce((total, group) => total + group.items.length, 0);
  const rest = count - shownCount;
  return { rangeLabel, summary, preview, more: rest > 0 ? `ほか ${rest}品` : '' };
}

/** 範囲の日数。両端を含む。 */
function countDays(range: ShoppingRange): number {
  if (range.from > range.to) return 0;
  const from = Date.parse(`${range.from}T00:00:00Z`);
  const to = Date.parse(`${range.to}T00:00:00Z`);
  return Math.round((to - from) / 86_400_000) + 1;
}

/** `2025-12-12` を「12月12日」にする。 */
function formatDate(date: string): string {
  return `${Number(date.slice(5, 7))}月${Number(date.slice(8, 10))}日`;
}
