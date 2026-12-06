/**
 * 買い物リストの範囲選択(親 Issue §3.4)。
 *
 * 日付は `YYYY-MM-DD` の文字列で持つ(`buildShoppingList` と同じ表記)。範囲は両端を
 * 含む。端末のローカル時刻で「今日」を決め、日付の足し算は UTC で行う(`addDays` と
 * 同じ扱い)。固定幅の文字列なので、日付の前後は文字列の比較で足りる。
 */
import { addDays } from '../solver/model';
import type { ShoppingRange } from './list';

/** ローカル時刻の「今日」を `YYYY-MM-DD` にする。 */
export function todayIso(now: Date): string {
  const month = `${now.getMonth() + 1}`.padStart(2, '0');
  const day = `${now.getDate()}`.padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** 日曜を 0 とした曜日。 */
export function weekdayOf(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

/** その日を含む週の日曜。その日が日曜ならその日。 */
export function endOfWeek(date: string): string {
  return addDays(date, (7 - weekdayOf(date)) % 7);
}

/** 既定の範囲。今日から、その週の日曜まで。 */
export function defaultRange(today: string): ShoppingRange {
  return { from: today, to: endOfWeek(today) };
}

export type RangeEdge = 'from' | 'to';

/**
 * 範囲の片端を日数ぶん動かす。
 *
 * 開始日を終了日より後ろへ動かしたときは終了日も連れて行き、終了日を開始日より前へ
 * 動かしたときは開始日も連れて行く(1日だけの範囲になる)。端で止める作りにすると、
 * 動かせない理由が画面から読めないまま操作が効かなくなる。
 */
export function shiftRange(range: ShoppingRange, edge: RangeEdge, days: number): ShoppingRange {
  if (edge === 'from') {
    const from = addDays(range.from, days);
    return { from, to: from > range.to ? from : range.to };
  }
  const to = addDays(range.to, days);
  return { from: to < range.from ? to : range.from, to };
}
