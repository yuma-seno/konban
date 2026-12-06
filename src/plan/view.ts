/**
 * 保存済みの献立を、画面に並べる形へひらく(親 Issue §3.2)。
 *
 * 月間俯瞰のカードと1日詳細の食事は、どちらも保存した1食(`StoredMealSlot`)から作る。
 * レシピ名と栄養は保存した1食が持ち、調理時間と手順だけを `recipes.db` から引く。
 * 献立に保存しないのは、レシピDBの版が上がってレシピが消えても献立の表示と栄養が
 * 残るようにするため(`app.db` のスキーマの注記を参照)。
 */
import type { StoredMealSlot, StoredPlan } from '../db/app/plans';
import { NUTRIENTS, type EngineRecipe, type NutritionTargets } from '../solver/types';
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
}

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
  for (const slot of plan.slots) {
    const total = totals.get(slot.date) ?? zeroNutrition();
    for (const nutrient of NUTRIENTS) total[nutrient] += slot.nutrition[nutrient];
    totals.set(slot.date, total);
  }

  return [...totals.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([date, actual]) => ({
      date,
      dayOfMonth: Number(date.slice(8, 10)),
      actual,
      gap: subtractNutrition(actual, targets),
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

const WEEKDAY_LABELS = ['日', '月', '火', '水', '木', '金', '土'] as const;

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

