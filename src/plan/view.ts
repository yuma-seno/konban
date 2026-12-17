/**
 * 保存済みの献立を、画面に並べる形へひらく(親 Issue §3.2)。
 *
 * 月間俯瞰のカードと1日詳細の食事は、どちらも保存した1食(`StoredMealSlot`)から作る。
 * レシピ名と栄養は保存した1食が持ち、調理時間と手順だけを `recipes.db` から引く。
 * 献立に保存しないのは、レシピDBの版が上がってレシピが消えても献立の表示と栄養が
 * 残るようにするため(`app.db` のスキーマの注記を参照)。
 */
import type { StoredMealSlot, StoredPlan } from '../data/plans';
import { NUTRIENTS, type EngineRecipe, type MealType, type NutritionTargets } from '../solver/types';
import { subtractNutrition, zeroNutrition } from '../solver/model';

/** 月間俯瞰の1日ぶんのカード。 */
export interface DayCell {
  date: string;
  /** その月の日。カードの見出しに出す。 */
  dayOfMonth: number;
  /** その日の食事の合計。 */
  actual: NutritionTargets;
  /**
   * その日の合計 − 素の日次目標。負なら足りていない。
   *
   * 保存した献立には持ち越し補正つきの日次目標(`DayPlan.target`)が無い。`savePlan` は
   * 1食ずつしか保存せず、補正は解き直しのたびに変わる解き直しの内部値だから。
   * 補正は「前の日の食い足りなさを翌日以降に配る」ための値なので、補正後の目標を
   * 基準にすると、前の日に足りなかっただけでその日が目標超過に見えてしまう。
   * だからカードの差は素の日次目標(`StoredProfile.targets`)と比べる。
   */
  gap: NutritionTargets;
  /**
   * その日に申告した食事がある。カレンダーの印を琥珀にする(親 Issue #130)。
   *
   * レシピを持たない食事(`recipeId` が null)が申告の印。済んだ食事を再計算で固定
   * した枠はレシピを持ったままなので、これとは区別できる。
   */
  declared: boolean;
  /** 朝・昼・夕それぞれの状態。マスの3つの点になる。間食は点にしない。 */
  meals: Record<DotMealType, MealState>;
}

/** マスの点になる食事。 */
export const DOT_MEAL_TYPES = ['breakfast', 'lunch', 'dinner'] as const;
export type DotMealType = (typeof DOT_MEAL_TYPES)[number];

/** その食事の状態。none は献立に無い、planned はレシピがある、declared は申告した。 */
export type MealState = 'none' | 'planned' | 'declared';

/** 1日詳細の1食。 */
export interface DayMeal {
  /** 保存した1食。栄養と、申告かどうかの印はここが持つ。 */
  slot: StoredMealSlot;
  /** 表示する名前。レシピの食事はレシピ名、申告の食事は申告名(`label`)。 */
  name: string;
  /** 調理時間(分)。申告の食事と、レシピDBから消えたレシピは null。 */
  prepMin: number | null;
  /** 手順。無いときは空。 */
  steps: string[];
  /**
   * レシピが最新の `recipes.db` に見つからない。アプリの更新でレシピDBの版が上がり、
   * そのレシピが消えた場合。
   *
   * `prepMin` が null なだけでは申告の食事と区別がつかない。申告はレシピを持たないのが
   * 当たり前だが、消えたレシピは保存した名前と栄養だけで残っているので、画面は
   * 「選び直せば戻せる」と案内できる。
   */
  missing: boolean;
}

/** 保存済み献立を、日付ごとのカードにする。日付順。 */
export function dayCells(plan: StoredPlan, targets: NutritionTargets): DayCell[] {
  const totals = new Map<string, NutritionTargets>();
  const declared = new Set<string>();
  const states = new Map<string, Record<DotMealType, MealState>>();
  for (const slot of plan.slots) {
    const day = states.get(slot.date) ?? { breakfast: 'none', lunch: 'none', dinner: 'none' };
    if ((DOT_MEAL_TYPES as readonly MealType[]).includes(slot.mealType)) {
      day[slot.mealType as DotMealType] = slot.recipeId === null ? 'declared' : 'planned';
    }
    states.set(slot.date, day);
    const total = totals.get(slot.date) ?? zeroNutrition();
    for (const nutrient of NUTRIENTS) total[nutrient] += slot.nutrition[nutrient];
    totals.set(slot.date, total);
    if (slot.recipeId === null) declared.add(slot.date);
  }

  return [...totals.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([date, actual]) => ({
      date,
      dayOfMonth: Number(date.slice(8, 10)),
      actual,
      gap: subtractNutrition(actual, targets),
      declared: declared.has(date),
      meals: states.get(date)!,
    }));
}

/**
 * カードを日曜始まりの週に並べる。期間の前後は null で埋める。
 *
 * 月初の曜日がそろって見えるように、1日目の前は空の枠にする。週の途中で終わる月も
 * 同じく埋めるので、どの週も7枠になる。
 */
export function calendarWeeks(cells: readonly DayCell[]): (DayCell | null)[][] {
  const first = cells[0];
  if (!first) return [];

  const padded: (DayCell | null)[] = [
    ...Array.from({ length: weekdayOf(first.date) }, () => null),
    ...cells,
  ];
  while (padded.length % 7 !== 0) padded.push(null);

  const weeks: (DayCell | null)[][] = [];
  for (let start = 0; start < padded.length; start += 7) {
    weeks.push(padded.slice(start, start + 7));
  }
  return weeks;
}

/**
 * その日の1食ずつを、1日詳細に並べる形にする。日付が献立に無ければ空。
 *
 * 申告の食事(`recipeId` が null)は `label` を名前として出す。レシピの食事に
 * 調理時間と手順を添えるのは、買い物ではなく「その日に何を作るか」が画面の目的だから。
 */
export function dayMeals(
  plan: StoredPlan,
  date: string,
  recipes: ReadonlyMap<string, EngineRecipe>,
  steps: ReadonlyMap<string, string[]>,
): DayMeal[] {
  return plan.slots
    .filter((slot) => slot.date === date)
    .map((slot) => {
      const recipe = slot.recipeId === null ? undefined : recipes.get(slot.recipeId);
      return {
        slot,
        name: slot.label ?? slot.name,
        prepMin: recipe?.prepMin ?? null,
        steps: slot.recipeId === null ? [] : (steps.get(slot.recipeId) ?? []),
        missing: slot.recipeId !== null && recipe === undefined,
      };
    });
}

/** 日曜を 0 とした曜日。日付は `YYYY-MM-DD`。 */
function weekdayOf(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

/** 食タイプの表示名。献立の並びと同じ順で使う。 */
const MEAL_TYPE_LABELS: Record<MealType, string> = {
  breakfast: '朝食',
  lunch: '昼食',
  dinner: '夕食',
  snack: '間食',
};

export function formatMealType(mealType: MealType): string {
  return MEAL_TYPE_LABELS[mealType];
}

const WEEKDAY_LABELS = ['日', '月', '火', '水', '木', '金', '土'] as const;

/** カレンダーの1日。`cell` が null なら、その日は献立の期間に無い。 */
export interface MonthCell {
  date: string;
  dayOfMonth: number;
  cell: DayCell | null;
}

/**
 * 1か月ぶんのカレンダーを日曜始まりの週に組む。1日目の前と月末の後ろは null。
 *
 * `dayCells` は献立のある日しか返さないので、そのまま並べると月の初めがずれる。
 * 月の1日から末日までを並べ、献立の無い日は印を持たない枠として残す。期間の外の日も
 * 数字だけは出す(月が欠けて見えると、献立の無い日と月の終わりが区別できない)。
 */
export function monthWeeks(
  year: number,
  month: number,
  cells: readonly DayCell[],
): (MonthCell | null)[][] {
  const byDate = new Map(cells.map((cell) => [cell.date, cell]));
  const first = `${year}-${String(month).padStart(2, '0')}-01`;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

  const padded: (MonthCell | null)[] = Array.from({ length: weekdayOf(first) }, () => null);
  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    padded.push({ date, dayOfMonth: day, cell: byDate.get(date) ?? null });
  }
  while (padded.length % 7 !== 0) padded.push(null);

  const weeks: (MonthCell | null)[][] = [];
  for (let start = 0; start < padded.length; start += 7) {
    weeks.push(padded.slice(start, start + 7));
  }
  return weeks;
}

/** `YYYY-MM-DD` の年月。カレンダーの見出しと月送りに使う。 */
export function monthOf(date: string): { year: number; month: number } {
  const parsed = parseDate(date);
  return { year: parsed.year, month: parsed.month };
}

/** 画面に出す日付。「12月12日 金曜日」。 */
export function formatLongDate(date: string): string {
  const parsed = parseDate(date);
  return `${parsed.month}月${parsed.day}日 ${WEEKDAY_LONGS[weekdayOf(date)]}`;
}

const WEEKDAY_LONGS = ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'] as const;

/**
 * 時間帯の挨拶。時刻は端末の時計から渡す。
 *
 * 朝のうちは「おはよう」、昼は「こんにちは」、夜は「こんばんは」。深夜0〜4時も夜の
 * 挨拶にする(その時間に開く人は、まだ前の晩の続きとして食べたものを記録する)。
 */
export function greetingFor(hour: number): string {
  if (hour >= 5 && hour < 11) return 'おはよう';
  if (hour >= 11 && hour < 18) return 'こんにちは';
  return 'こんばんは';
}

/**
 * 1食の栄養の1行。「900 kcal ・ P 42 ・ F 16 ・ C 72」。
 *
 * 目標も残りも画面に出さない(親 Issue #130)ので、その場の1食ぶんだけを出す。
 * 小数は丸める。0.5g の桁は献立を選ぶ役に立たない。
 */
export function formatMealMeta(nutrition: NutritionTargets): string {
  const p = Math.round(nutrition.proteinG);
  const f = Math.round(nutrition.fatG);
  const c = Math.round(nutrition.carbsG);
  return `${formatKcal(nutrition.kcal)} kcal ・ P ${p} ・ F ${f} ・ C ${c}`;
}

/** 桁区切りの数。端末の Intl 設定に表記を委ねると、同じ値が端末で違って見える。 */
export function formatKcal(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** 目標との差。符号を必ず付ける(合計ではなく差であることが読み取れるように)。 */
export function formatGap(value: number): string {
  const rounded = Math.round(value);
  if (rounded === 0) return '±0';
  return `${rounded > 0 ? '+' : '-'}${formatKcal(Math.abs(rounded))}`;
}

/** グラム。小数第1位まで(保存した栄養は小数を持つ)。 */
export function formatGrams(value: number): string {
  return `${value.toFixed(1)}g`;
}

/** 画面に出す日付。「1月5日(月)」。 */
export function formatDayLabel(date: string): string {
  const parsed = parseDate(date);
  return `${parsed.month}月${parsed.day}日(${WEEKDAY_LABELS[weekdayOf(date)]})`;
}

/** 画面に出す期間。年が同じなら終わり側の年は省く。 */
export function formatPeriodLabel(first: string, last: string): string {
  const start = parseDate(first);
  const end = parseDate(last);
  const endLabel =
    start.year === end.year
      ? `${end.month}月${end.day}日`
      : `${end.year}年${end.month}月${end.day}日`;
  return `${start.year}年${start.month}月${start.day}日 〜 ${endLabel}`;
}

/** `YYYY-MM-DD` を年月日に分ける。 */
function parseDate(date: string): { year: number; month: number; day: number } {
  const [year, month, day] = date.split('-').map(Number);
  return { year, month, day };
}

