/**
 * カレンダーから買い物の範囲を選ぶ(親 Issue §3.4)。
 *
 * 日付を2回タップさせない。長押しした日を端にして、そのまま指を動かすと範囲が伸びる。
 * 短く触れただけなら、その日1日ぶんの範囲にする。
 *
 * 指の位置から日付を出すのは画面側(`RangePicker`)の仕事で、ここは「格子にどう並ぶか」
 * と「2つの日付がどの範囲になるか」だけを決める。
 */
import { addDays } from '../solver/model';
import type { ShoppingRange } from './list';
import { weekdayOf } from './range';

/** 長押ししたまま選んでいる範囲。 */
export interface DaySelection {
  /** 指を置いた日。`YYYY-MM-DD`。 */
  anchor: string;
  /** いま指が乗っている日。動かしていなければ anchor と同じ。 */
  hover: string;
}

/** 選んだ2日を、前後の順に直した範囲にする。同じ日なら1日ぶん。 */
export function selectionRange({ anchor, hover }: DaySelection): ShoppingRange {
  return anchor <= hover ? { from: anchor, to: hover } : { from: hover, to: anchor };
}

/** 格子の画面上の位置と幅。`measureInWindow` が返す値を、左右の余白を抜いた形で持つ。 */
export interface GridBox {
  x: number;
  y: number;
  width: number;
}

/**
 * 指の位置(画面座標)から、触れている日付を出す。格子の外なら null。
 *
 * 触れた部品からの相対座標(`locationX` / `locationY`)は使えない。日付の上には文字が
 * 乗っていて、指が文字に当たると原点がそこになるため、何列目かを出せない。格子の
 * 位置を測って、画面座標との差で出す。
 */
export function dayAtPoint(
  point: { x: number; y: number },
  box: GridBox,
  cells: readonly (string | null)[],
  cellHeight: number,
): string | null {
  if (box.width <= 0 || cellHeight <= 0) return null;
  const column = Math.floor((point.x - box.x) / (box.width / 7));
  const row = Math.floor((point.y - box.y) / cellHeight);
  if (column < 0 || column > 6 || row < 0) return null;
  return cells[row * 7 + column] ?? null;
}

/**
 * 月の日付を、日曜始まりの週ごとの格子に並べる。月の外は null。
 *
 * 週を7で割り切れる長さで返すのは、画面が行の高さを決め打ちできるようにするため。
 * `month` は `YYYY-MM`。
 */
export function monthCells(month: string): (string | null)[] {
  const [year, monthNumber] = month.split('-').map(Number);
  const first = `${year}-${`${monthNumber}`.padStart(2, '0')}-01`;
  const cells: (string | null)[] = Array.from({ length: weekdayOf(first) }, () => null);

  let date = first;
  while (date.slice(0, 7) === month) {
    cells.push(date);
    date = addDays(date, 1);
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
