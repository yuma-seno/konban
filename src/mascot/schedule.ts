/**
 * どの動きをいつ再生するかの割り当て表。
 *
 * ホームのトップカードは開いた時刻の行を再生し、その動きを繰り返す。時刻で選ぶのは、
 * カードが「いま何時か」を文字で言わないぶんをマスコットの仕草で補うため。土日は
 * 平日と別の行にして、週末にしか出ない動き(くるっとまわる)を作っている。
 *
 * 0 時から 23 時まで 1 行ずつ、[平日, 土日] の順。行を足すときは 24 行を保つこと
 * (添字が時刻そのもの)。
 */
import type { MotionId } from './motions';

export const MOTION_BY_HOUR = [
  ['rest', 'rest'], // 0-4時 眠る
  ['rest', 'rest'],
  ['rest', 'rest'],
  ['rest', 'rest'],
  ['rest', 'rest'],
  ['peek', 'peek'], // 5-8時 起きて、のぞく
  ['peek', 'peek'],
  ['peek', 'peek'],
  ['peek', 'peek'],
  ['blink', 'spin'], // 9-10時 平日はまばたき、土日はごきげんに回る
  ['blink', 'spin'],
  ['laugh', 'hop'], // 11-13時 昼。平日は笑い、土日は跳ねる
  ['laugh', 'hop'],
  ['laugh', 'hop'],
  ['yawn', 'wave'], // 14-16時 午後。平日はあくび、土日は手をふる
  ['yawn', 'wave'],
  ['yawn', 'wave'],
  ['letter', 'letter'], // 17-19時 夕方。今夜のぶんを差し出す
  ['letter', 'letter'],
  ['letter', 'letter'],
  ['tip', 'hop'], // 20-21時 食後。平日はお椀をたおし、土日はまた跳ねる
  ['tip', 'hop'],
  ['wave', 'spin'], // 22-23時 夜。見送るか、回ってから眠る
  ['wave', 'spin'],
] as const satisfies readonly (readonly [MotionId, MotionId])[];

/** 土日か。日曜(0)と土曜(6)。 */
function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

/** その時刻に再生する動き。 */
export function motionIdAt(date: Date): MotionId {
  const [weekday, weekend] = MOTION_BY_HOUR[date.getHours()];
  return isWeekend(date) ? weekend : weekday;
}
