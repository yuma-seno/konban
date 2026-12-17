/**
 * 残量と消費期限の読み取り(親 Issue §3.4)。
 *
 * 調味料以外の残量は推定で、確定値ではないので通知もバッジも出さない。調味料は量を
 * 追わず、「ある／切れた」を本人が切り替える。
 */
import { isOut, type PantryItem } from './items';
import { ingredientInfo } from './master';

/** 消費期限が近いとみなす日数。今日・明日・明後日を琥珀の点で示す。 */
export const EXPIRING_SOON_DAYS = 2;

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

/** 残量の表示。調味料は「ある／切れた」、それ以外は量と単位。 */
export function remainingLabel(item: PantryItem): string {
  if (ingredientInfo(item.name).condiment) return isOut(item) ? '切れた' : 'ある';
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
