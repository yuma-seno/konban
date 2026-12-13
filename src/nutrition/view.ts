/**
 * 栄養画面(今日・今週・今月・月末リザルト)が並べる形を作る(#135)。
 *
 * 献立は `StoredPlan`(保存した1食の集まり)、栄養素は `recipes.db` のレシピが持つ。
 * 画面はこの2つと基準値を受け取り、行や数字の並びだけを描く。
 *
 * ## 申告した食事の栄養素
 *
 * 献立の1食は PFC までしか持たない(`app.db` の `meal_slots`)。ビタミン・ミネラルは
 * レシピIDから `recipes.db` を引いて足すので、レシピに無い食事(外食の申告)は
 * 0 として数える。申告の栄養素を聞く画面が無い以上、0 以外の値を置くと画面が嘘を
 * つく。申告の栄養素を持つ設計(#132 のデータ層)が入ったら、ここを差し替える。
 *
 * ## 今日より先の日
 *
 * 献立は今日から先の日も持っている。週と月の集計は今日までを実績として数える
 * (デザイン 05 の「残り2日」「12日経過」)。先の日は棒グラフにだけ薄く出す。
 */
import type { StoredPlan } from '../db/app/plans';
import type { EngineRecipe, NutritionTargets } from '../solver/types';
import { dayAdequacy, ratioOf, shortfalls, type Adequacy } from './adequacy';
import {
  dayIntake,
  microPeriod,
  periodSummary,
  type DayIntake,
  type MicroPeriod,
  type PeriodSummary,
  type SummaryAmounts,
  type SummaryNutrient,
} from './intake';
import {
  MICRONUTRIENT_LABELS,
  addAmounts,
  groupOf,
  zeroAmounts,
  type Micronutrient,
  type NutrientAmounts,
} from './nutrients';
import { fiberTargetG, referenceIntakes, type ReferenceIntakes } from './reference';

/** 画面が使う入力。プロフィールとレシピの束から1回だけ組み立てる。 */
export interface NutritionInput {
  plan: StoredPlan;
  recipes: ReadonlyMap<string, EngineRecipe>;
  /** 1日の目標 kcal / PFC。 */
  targets: NutritionTargets;
  /** 食物繊維の目標量(g/日)。 */
  fiberG: number;
  /** 食塩相当量の目標量(g/日)。「未満」の上限。 */
  saltG: number;
  reference: ReferenceIntakes;
}

/**
 * 保存済みプロフィールと献立から、栄養画面の入力を組み立てる。
 *
 * 年齢と性別が無いと基準値を引けないので `null` を返す。既定値(female / 30歳)で
 * 埋めると、その人の基準値ではない数字を事実として出すことになる。呼ぶ側は
 * 「からだのことを入れる」を出して、数字を出さない。
 */
export function nutritionInput(data: {
  profile: { sex: 'male' | 'female' | null; age: number | null; targets: NutritionTargets };
  plan: StoredPlan;
  recipes: ReadonlyMap<string, EngineRecipe>;
}): NutritionInput | null {
  const { sex, age } = data.profile;
  if (sex === null || age === null) return null;
  const reference = referenceIntakes(sex, age);
  return {
    plan: data.plan,
    recipes: data.recipes,
    targets: data.profile.targets,
    fiberG: fiberTargetG(sex, age),
    saltG: reference.salt.amount,
    reference,
  };
}

/** 端末の「今日」。UTC ずれを避けるため、ローカルの年月日を組み立てる。 */
export function todayDate(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** 画面に並べる1行。 */
export interface NutrientRow {
  key: string;
  label: string;
  actual: number;
  target: number;
  unit: string;
  /** `limit` は「未満」の上限(食塩)。 */
  kind: 'target' | 'limit';
  ratio: number;
}

const WEEKDAY = ['日', '月', '火', '水', '木', '金', '土'] as const;

function weekdayOf(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

/** 日付を `days` 日ずらす。 */
function shiftDate(date: string, days: number): string {
  const shifted = new Date(`${date}T00:00:00Z`);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return shifted.toISOString().slice(0, 10);
}

function parseDate(date: string): { year: number; month: number; day: number } {
  const [year, month, day] = date.split('-').map(Number);
  return { year, month, day };
}

/** その月の日数。 */
function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** 献立に載っている日付。日付順。 */
export function planDates(plan: StoredPlan): string[] {
  return [...new Set(plan.slots.map((slot) => slot.date))].sort();
}

/**
 * その1日の栄養。PFC は保存した1食から、ビタミン・ミネラル・食物繊維・食塩は
 * レシピから足す。レシピに無い食事(申告)はビタミン・ミネラルが 0 になる。
 */
export function intakeOf(input: NutritionInput, date: string): DayIntake {
  const macros: SummaryAmounts = { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0, fiberG: 0, saltG: 0 };
  const micros: NutrientAmounts = zeroAmounts();

  for (const slot of input.plan.slots) {
    if (slot.date !== date) continue;
    macros.kcal += slot.nutrition.kcal;
    macros.proteinG += slot.nutrition.proteinG;
    macros.fatG += slot.nutrition.fatG;
    macros.carbsG += slot.nutrition.carbsG;

    const recipe = slot.recipeId === null ? undefined : input.recipes.get(slot.recipeId);
    if (!recipe) continue;
    macros.fiberG += recipe.fiberG ?? 0;
    macros.saltG += recipe.saltG ?? 0;
    if (recipe.nutrients) addAmounts(micros, recipe.nutrients);
  }

  return dayIntake(date, macros, micros);
}

/** 1日の目標を、集計と同じ形にする。 */
export function dailyTargetsOf(input: NutritionInput): SummaryAmounts {
  return {
    kcal: input.targets.kcal,
    proteinG: input.targets.proteinG,
    fatG: input.targets.fatG,
    carbsG: input.targets.carbsG,
    fiberG: input.fiberG,
    saltG: input.saltG,
  };
}

/** 6つの行の見出し。今日・週・月で同じ並びにする。 */
const SUMMARY_LABELS: Record<SummaryNutrient, string> = {
  kcal: 'エネルギー',
  proteinG: 'たんぱく質',
  fatG: '脂質',
  carbsG: '炭水化物',
  fiberG: '食物繊維',
  saltG: '食塩相当量',
};

function summaryRow(
  key: SummaryNutrient,
  actual: number,
  target: number,
): NutrientRow {
  return {
    key,
    label: SUMMARY_LABELS[key],
    actual,
    target,
    unit: key === 'kcal' ? 'kcal' : 'g',
    kind: key === 'saltG' ? 'limit' : 'target',
    ratio: ratioOf(actual, target),
  };
}

/** 今日のタブ。 */
export interface TodayView {
  date: string;
  energy: { actual: number; target: number; remaining: number };
  /** たんぱく質・脂質・炭水化物。 */
  macros: NutrientRow[];
  /** 食物繊維と食塩の対。 */
  pair: NutrientRow[];
  vitamins: Adequacy[];
  minerals: Adequacy[];
}

/** 今日のタブの値。 */
export function todayView(input: NutritionInput, date: string): TodayView {
  const intake = intakeOf(input, date);
  const daily = dailyTargetsOf(input);
  const rows = dayAdequacy(intake.micros, input.reference);

  return {
    date,
    energy: {
      actual: intake.summary.kcal,
      target: daily.kcal,
      remaining: Math.max(0, Math.round(daily.kcal - intake.summary.kcal)),
    },
    macros: (['proteinG', 'fatG', 'carbsG'] as const).map((key) =>
      summaryRow(key, intake.summary[key], daily[key]),
    ),
    pair: (['fiberG', 'saltG'] as const).map((key) =>
      summaryRow(key, intake.summary[key], daily[key]),
    ),
    vitamins: rows.filter((row) => groupOf(row.nutrient) === 'vitamin'),
    minerals: rows.filter((row) => groupOf(row.nutrient) === 'mineral'),
  };
}

/** 週の1日ぶんの棒。 */
export interface WeekDay {
  date: string;
  /** 月〜日の1文字。 */
  label: string;
  energy: number;
  /** 今日より先の日。棒を薄く出す。 */
  future: boolean;
}

/** 今週のタブ。 */
export interface WeekView {
  /** 月曜始まりの週の初日と最終日。 */
  start: string;
  end: string;
  /** 今日より後の日数。 */
  remainingDays: number;
  days: WeekDay[];
  summary: PeriodSummary;
  rows: NutrientRow[];
  /** 7日の合計 − 7日分の目標(kcal)。 */
  totalGapKcal: number;
}

/**
 * 月曜始まりの今週。デザイン 05 の棒グラフが月〜日の並びなので、
 * 献立のカレンダー(日曜始まり)とは別に、ここは月曜を先頭にする。
 */
export function weekRange(today: string): { start: string; end: string } {
  const offset = (weekdayOf(today) + 6) % 7; // 月曜=0
  const start = shiftDate(today, -offset);
  return { start, end: shiftDate(start, 6) };
}

/** 今週のタブの値。 */
export function weekView(input: NutritionInput, today: string): WeekView {
  const { start, end } = weekRange(today);
  const dates = Array.from({ length: 7 }, (_, index) => shiftDate(start, index));
  const elapsed = dates.filter((date) => date <= today);
  const intakes = elapsed.map((date) => intakeOf(input, date));
  const daily = dailyTargetsOf(input);
  const summary = periodSummary(intakes, daily, 7);

  return {
    start,
    end,
    remainingDays: dates.filter((date) => date > today).length,
    days: dates.map((date) => ({
      date,
      label: WEEKDAY[weekdayOf(date)],
      energy: intakeOf(input, date).summary.kcal,
      future: date > today,
    })),
    summary,
    rows: (['kcal', 'proteinG', 'fatG', 'carbsG', 'fiberG', 'saltG'] as const).map((key) =>
      summaryRow(key, summary.totals[key], summary.paceTargets[key]),
    ),
    totalGapKcal: Math.round(summary.totals.kcal - summary.paceTargets.kcal),
  };
}

/** 今月のタブ。 */
export interface MonthView {
  year: number;
  month: number;
  first: string;
  last: string;
  daysInMonth: number;
  elapsedDays: number;
  summary: PeriodSummary;
  micros: MicroPeriod;
  /** エネルギー・PFC・食物繊維・食塩を、31日分の目標と比べた行。 */
  summaryRows: NutrientRow[];
  /** ビタミン・ミネラルを、31日分の目標と比べた行。 */
  microRows: NutrientRow[];
  /** 少なめのもの(経過日数の目標に対して 8割未満)。 */
  lowRows: NutrientRow[];
  /** このペースで行くと月末に何%か(エネルギー)。 */
  projectionPercent: number;
}

/** 今月のタブの値。 */
export function monthView(input: NutritionInput, today: string): MonthView {
  const { year, month } = parseDate(today);
  const total = daysInMonth(year, month);
  const first = `${year}-${String(month).padStart(2, '0')}-01`;
  const last = `${year}-${String(month).padStart(2, '0')}-${String(total).padStart(2, '0')}`;
  const days = planDates(input.plan).filter((date) => date >= first && date <= today);
  const intakes = days.map((date) => intakeOf(input, date));
  const daily = dailyTargetsOf(input);
  const summary = periodSummary(intakes, daily, total);
  const micros = microPeriod(intakes, referenceAmountsOf(input), total);

  const microRows: NutrientRow[] = (Object.keys(micros.totals) as Micronutrient[]).map((nutrient) => ({
    key: nutrient,
    label: labelOf(nutrient),
    actual: micros.totals[nutrient],
    target: micros.targets[nutrient],
    unit: input.reference[nutrient].unit,
    kind: input.reference[nutrient].kind,
    ratio: micros.ratios[nutrient],
  }));

  const lowRows = microRows
    .filter((row) => row.kind === 'target' && micros.paceRatios[row.key as Micronutrient] < 0.8)
    .sort((a, b) => micros.paceRatios[a.key as Micronutrient] - micros.paceRatios[b.key as Micronutrient])
    .slice(0, 3)
    .map((row) => ({
      ...row,
      ratio: micros.paceRatios[row.key as Micronutrient],
    }));

  return {
    year,
    month,
    first,
    last,
    daysInMonth: total,
    elapsedDays: intakes.length,
    summary,
    micros,
    summaryRows: (['kcal', 'proteinG', 'fatG', 'carbsG', 'fiberG', 'saltG'] as const).map((key) =>
      summaryRow(key, summary.totals[key], summary.targets[key]),
    ),
    microRows,
    lowRows,
    projectionPercent: Math.round(summary.paceRatios.kcal * 100),
  };
}

/** 月末のリザルト。 */
export interface MonthResultView {
  year: number;
  month: number;
  first: string;
  last: string;
  daysInMonth: number;
  elapsedDays: number;
  /** 実績と目標を並べた日数(開いた時点で経過した日数)。 */
  basisDays: number;
  /** 大きい数字。エネルギーの充足率。 */
  percent: number;
  rows: NutrientRow[];
  /** 足りなかった栄養素(上位3つまで)。 */
  shortfalls: Adequacy[];
}

/**
 * 月末のリザルト。
 *
 * 割合は「実績 ÷ 経過日数ぶんの目標」で出す(月のタブの「少なめのもの」と同じ)。
 * 31日分の目標で割ると、月の途中で開いたときにどの栄養素も 2〜3割に見え、
 * 「足りなかったのは」が光の速さで並ぶだけになる。月末に開けば経過日数が
 * 31日になるので、31日分の目標で割った値と同じになる。
 *
 * この画面は月末に1回出るものなので、途中で開いたときは「{n}日分の実績」と
 * 断って出す(月末にしか開けない画面にすると、確かめられない)。
 */
export function monthResultView(input: NutritionInput, today: string): MonthResultView {
  const month = monthView(input, today);
  const rows = (['kcal', 'proteinG', 'fatG', 'carbsG', 'fiberG', 'saltG'] as const).map((key) =>
    summaryRow(key, month.summary.totals[key], month.summary.paceTargets[key]),
  );
  const adequacies = dayAdequacy(month.micros.totals, scaledReference(input, month.elapsedDays));

  return {
    year: month.year,
    month: month.month,
    first: month.first,
    last: month.last,
    daysInMonth: month.daysInMonth,
    elapsedDays: month.elapsedDays,
    basisDays: month.elapsedDays,
    percent: Math.round(month.summary.paceRatios.kcal * 100),
    rows,
    shortfalls: shortfalls(adequacies, 3),
  };
}

/** 基準値を日数ぶんに増やす(月の合計と比べるため)。 */
function scaledReference(input: NutritionInput, days: number): ReferenceIntakes {
  const scaled = {} as ReferenceIntakes;
  for (const nutrient of Object.keys(input.reference) as Micronutrient[]) {
    const intake = input.reference[nutrient];
    scaled[nutrient] = { ...intake, amount: intake.amount * days };
  }
  return scaled;
}

/** 基準値だけを集計の形に寄せる。 */
function referenceAmountsOf(input: NutritionInput): NutrientAmounts {
  const amounts = zeroAmounts();
  for (const nutrient of Object.keys(input.reference) as Micronutrient[]) {
    amounts[nutrient] = input.reference[nutrient].amount;
  }
  return amounts;
}

/** 栄養素の名前。 */
function labelOf(nutrient: Micronutrient): string {
  return MICRONUTRIENT_LABELS[nutrient];
}
