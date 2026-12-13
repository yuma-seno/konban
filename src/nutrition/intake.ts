/**
 * 日・週・月の集計(#135)。
 *
 * 画面は3つの単位で栄養を見る(#130 のデザイン 05「今日・今週・今月」と 09)。
 * どの単位でも「実績の合計」と「その期間ぶんの目標」を並べる、という同じ形にして
 * あるので、計算はここ1か所に置いて画面は結果を並べるだけにする。
 *
 * 分母の取り方が2つある。混ぜると数字の意味が読めなくなるので、名前を分けてある。
 *
 * - **期間の目標**(`targets`): 1日の目標 × 期間の日数。月のタブの「31日分の目標
 *   58,900 kcal」がこれ。実績は経過した日ぶんなので、月の途中では必ず小さく出る。
 * - **経過日数の目標**(`paceTargets`): 1日の目標 × 経過日数。同じ期間の実績と
 *   比べれば「このペースで足りているか」になる。月のタブの「このペースなら、
 *   月末に 93%」と「少なめのもの」の%はこちら。
 *
 * 繰り越しはしない(#130)。前月の不足は翌月の献立で返すので、月をまたぐ補正は
 * ここに無い。
 */
import type { NutritionTargets } from '../solver/types';
import { ratioOf } from './adequacy';
import { MICRONUTRIENTS, sumAmounts, zeroAmounts, type NutrientAmounts } from './nutrients';
import type { ReferenceIntakes } from './reference';

/**
 * 週・月の表に並べる項目。エネルギーと PFC、食物繊維、食塩。
 * ビタミン・ミネラルは `micros` 側で別に集計する。
 */
export const SUMMARY_NUTRIENTS = ['kcal', 'proteinG', 'fatG', 'carbsG', 'fiberG', 'saltG'] as const;
export type SummaryNutrient = (typeof SUMMARY_NUTRIENTS)[number];
export type SummaryAmounts = Record<SummaryNutrient, number>;

/** 1日ぶんの集計対象。 */
export interface DayIntake {
  /** `YYYY-MM-DD`。 */
  date: string;
  summary: SummaryAmounts;
  micros: NutrientAmounts;
}

/** 1日の目標。食物繊維と食塩は PFC と同じ `NutritionTargets` には入っていない。 */
export interface DailyTargets {
  /** 献立エンジンの日次目標(kcal と PFC)。 */
  targets: NutritionTargets;
  /** 食物繊維の目標量(g)。 */
  fiberG: number;
  /** 食塩相当量の目標量(g)。「未満」の上限。 */
  saltG: number;
}

/** 1日の目標を、集計と同じ形にする。 */
export function dailySummary({ targets, fiberG, saltG }: DailyTargets): SummaryAmounts {
  return {
    kcal: targets.kcal,
    proteinG: targets.proteinG,
    fatG: targets.fatG,
    carbsG: targets.carbsG,
    fiberG,
    saltG,
  };
}

/** 期間の合計。 */
export function periodTotals(days: readonly DayIntake[]): SummaryAmounts {
  const total = Object.fromEntries(SUMMARY_NUTRIENTS.map((n) => [n, 0])) as SummaryAmounts;
  for (const day of days) {
    for (const nutrient of SUMMARY_NUTRIENTS) total[nutrient] += day.summary[nutrient];
  }
  return total;
}

/** 期間のビタミン・ミネラルの合計。 */
export function periodMicroTotals(days: readonly DayIntake[]): NutrientAmounts {
  return sumAmounts(days.map((day) => day.micros));
}

/** エネルギーと PFC・食物繊維・食塩の、期間ぶんの集計。 */
export interface PeriodSummary {
  /** 集計に使った日数(実績のある日)。 */
  days: number;
  totals: SummaryAmounts;
  /** 期間の日数ぶんの目標。 */
  targets: SummaryAmounts;
  /** 経過日数ぶんの目標。 */
  paceTargets: SummaryAmounts;
  /** 期間の目標に対する割合。 */
  ratios: Record<SummaryNutrient, number>;
  /** 経過日数の目標に対する割合。月末の見込みにも使う。 */
  paceRatios: Record<SummaryNutrient, number>;
}

/**
 * 期間の集計。
 *
 * `periodDays` は週なら7、月ならその月の日数。`days` は実績のある日数で、
 * 経過日数でもある(献立は今日までしか無い)。
 */
export function periodSummary(
  days: readonly DayIntake[],
  daily: SummaryAmounts,
  periodDays: number,
): PeriodSummary {
  const totals = periodTotals(days);
  const elapsed = days.length;
  const targets = scale(daily, periodDays);
  const paceTargets = scale(daily, elapsed);
  return {
    days: elapsed,
    totals,
    targets,
    paceTargets,
    ratios: ratiosOf(totals, targets),
    paceRatios: ratiosOf(totals, paceTargets),
  };
}

/** ビタミン・ミネラルの、期間ぶんの集計。 */
export interface MicroPeriod {
  /** 集計に使った日数(経過日数)。 */
  days: number;
  totals: NutrientAmounts;
  /** 期間の日数ぶんの目標。 */
  targets: NutrientAmounts;
  /** 経過日数ぶんの目標。 */
  paceTargets: NutrientAmounts;
  ratios: NutrientAmounts;
  paceRatios: NutrientAmounts;
}

/**
 * ビタミン・ミネラルの期間集計。基準値は1日ぶんなので、日数を掛けて期間に直す。
 */
export function microPeriod(
  days: readonly DayIntake[],
  dailyReference: NutrientAmounts,
  periodDays: number,
): MicroPeriod {
  const totals = periodMicroTotals(days);
  const elapsed = days.length;
  const targets = scaleMicro(dailyReference, periodDays);
  const paceTargets = scaleMicro(dailyReference, elapsed);
  return {
    days: elapsed,
    totals,
    targets,
    paceTargets,
    ratios: microRatios(totals, targets),
    paceRatios: microRatios(totals, paceTargets),
  };
}

/** 1日ぶんの集計から、その日の `DayIntake` を作る。 */
export function dayIntake(date: string, summary: SummaryAmounts, micros: NutrientAmounts): DayIntake {
  return { date, summary, micros };
}

/** 空の集計(献立の無い日)。 */
export function emptyDayIntake(date: string): DayIntake {
  return {
    date,
    summary: Object.fromEntries(SUMMARY_NUTRIENTS.map((n) => [n, 0])) as SummaryAmounts,
    micros: zeroAmounts(),
  };
}

/** `amounts` を `days` 日ぶんに増やす。 */
function scale(amounts: SummaryAmounts, days: number): SummaryAmounts {
  const scaled = {} as SummaryAmounts;
  for (const nutrient of SUMMARY_NUTRIENTS) scaled[nutrient] = amounts[nutrient] * days;
  return scaled;
}

function scaleMicro(amounts: NutrientAmounts, days: number): NutrientAmounts {
  const scaled = {} as NutrientAmounts;
  for (const nutrient of MICRONUTRIENTS) scaled[nutrient] = amounts[nutrient] * days;
  return scaled;
}

function ratiosOf(totals: SummaryAmounts, targets: SummaryAmounts): Record<SummaryNutrient, number> {
  const ratios = {} as Record<SummaryNutrient, number>;
  for (const nutrient of SUMMARY_NUTRIENTS) ratios[nutrient] = ratioOf(totals[nutrient], targets[nutrient]);
  return ratios;
}

function microRatios(totals: NutrientAmounts, targets: NutrientAmounts): NutrientAmounts {
  const ratios = {} as NutrientAmounts;
  for (const nutrient of MICRONUTRIENTS) ratios[nutrient] = ratioOf(totals[nutrient], targets[nutrient]);
  return ratios;
}

/** ビタミン・ミネラルの基準値だけを、日次目標の型に寄せる。 */
export function dailyReferenceOf(intakes: ReferenceIntakes): NutrientAmounts {
  const amounts = {} as NutrientAmounts;
  for (const nutrient of MICRONUTRIENTS) amounts[nutrient] = intakes[nutrient].amount;
  return amounts;
}

/**
 * 「このペースなら、月末に 93%」。
 *
 * 経過日数の目標に対する割合(`paceRatio`)は、そのまま月末までの見込みになる。
 * 1日ぶんの実績も無いときは 0 を返す(0除算を画面に出さない)。
 */
export function projectedPercent(paceRatio: number): number {
  return Math.round(paceRatio * 100);
}
