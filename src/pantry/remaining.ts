/**
 * 残量と消費期限の読み取り(親 Issue §3.4)。
 *
 * 残量は「買った量 − レシピで使った量」の推定。確定値ではないので、通知もバッジも
 * 出さず、少なくなった調味料だけを買い物リストの1行に上げる。まだあるのに警告が出る
 * ほうが、切れてから気づくより煩わしいという判断(親 Issue)。
 */
import type { PantryItem } from './items';
import { ingredientInfo } from './master';

/**
 * 味を決める調味料の、買い物リストに上げるしきい値。これを切ったら上げる。
 * 「20%を切った」なので、ちょうど20%はまだ上げない。
 */
export const LOW_CONDIMENT_RATIO = 0.2;

/** 消費期限が近いとみなす日数。今日・明日・明後日を琥珀の点で示す。 */
export const EXPIRING_SOON_DAYS = 2;

/** 残量の割合(0〜1)。買った量より多い記録が入っていても100%で止める。 */
export function remainingRatio(item: PantryItem): number {
  if (item.purchased <= 0) return 0;
  return Math.min(1, Math.max(0, item.quantity / item.purchased));
}

/** 少なくなった調味料か。味を決める調味料で、残りが20%を切ったものだけ。 */
export function isRunningLow(item: PantryItem): boolean {
  return ingredientInfo(item.name).condiment && remainingRatio(item) < LOW_CONDIMENT_RATIO;
}

/**
 * 買い物リストの上に出す1行。少なくなった調味料のうち、いちばん残りが少ないもの。
 * 1行しか出さないので、複数あってもいちばん困っているものだけを言う。
 */
export function lowestCondiment(items: readonly PantryItem[]): PantryItem | null {
  let lowest: PantryItem | null = null;
  for (const item of items) {
    if (!isRunningLow(item)) continue;
    if (lowest === null || remainingRatio(item) < remainingRatio(lowest)) lowest = item;
  }
  return lowest;
}

/** 期限が今日から数えて `EXPIRING_SOON_DAYS` 日以内か。切れているものも含める。 */
export function isExpiringSoon(expiresAt: string, today: string): boolean {
  return daysBetween(today, expiresAt) <= EXPIRING_SOON_DAYS;
}

/**
 * 消費期限の表示。「12/14 まで」、年をまたぐものは「2026/3 まで」。
 * 調味料は1年以上先まで持つので、年を落とすと何年か分からなくなる。
 */
export function expiryLabel(expiresAt: string, today: string): string {
  const [year, month, day] = expiresAt.split('-');
  if (year === today.slice(0, 4)) return `${Number(month)}/${Number(day)} まで`;
  return `${year}/${Number(month)} まで`;
}

/** 残量の表示。調味料は割合、それ以外は量と単位。 */
export function remainingLabel(item: PantryItem): string {
  if (ingredientInfo(item.name).condiment) {
    return `残り ${Math.round(remainingRatio(item) * 100)}%`;
  }
  return `残り ${formatAmount(item.quantity)} ${item.unit}`;
}

/** g は小数第1位まで。10g 単位の量りに 200.4g と書かない。 */
function formatAmount(amount: number): string {
  return `${Math.round(amount * 10) / 10}`;
}

/** `to - from` の日数。日付は `YYYY-MM-DD` の固定幅なので UTC で数えれば足りる。 */
function daysBetween(from: string, to: string): number {
  const start = Date.parse(`${from}T00:00:00Z`);
  const end = Date.parse(`${to}T00:00:00Z`);
  return Math.round((end - start) / 86_400_000);
}
