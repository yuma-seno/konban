/**
 * 充足率の計算と、画面に出す文字(#135)。
 *
 * 栄養の画面は量ではなく充足率で見る(#130 のデザイン 05)。ビタミン・ミネラルは
 * 摂取量そのものの大小に意味が読み取りにくく、足りているかどうかだけが判断材料に
 * なるため。食塩だけは「未満」の目標量なので、充足率ではなく上限に対する割合として
 * 扱い、超えたら琥珀(`theme.colors.notice`)で示す。赤は使わない。
 */
import type { ReferenceIntake, ReferenceIntakes } from './reference';
import {
  MICRONUTRIENTS,
  MICRONUTRIENT_LABELS,
  type Micronutrient,
  type NutrientAmounts,
} from './nutrients';

/** 1項目ぶんの充足率。 */
export interface Adequacy {
  nutrient: Micronutrient;
  /** 画面に出す名前。 */
  label: string;
  /** 実績。 */
  actual: number;
  /** 基準値。 */
  reference: number;
  unit: string;
  kind: ReferenceIntake['kind'];
  /** 基準に対する割合。基準が 0 のときは 1(満たしている扱い)。 */
  ratio: number;
}

/**
 * 基準値に対する割合。
 *
 * 基準が 0 になることはこの表ではないが、0 除算で `Infinity` を画面に出さないため
 * 1 に寄せる(基準が無いものは満たしている扱い)。
 */
export function ratioOf(actual: number, reference: number): number {
  if (reference <= 0) return 1;
  return actual / reference;
}

/** 1日ぶんの栄養素の充足率。並びは `MICRONUTRIENTS` のまま。 */
export function dayAdequacy(actual: NutrientAmounts, intakes: ReferenceIntakes): Adequacy[] {
  return MICRONUTRIENTS.map((nutrient) => {
    const intake = intakes[nutrient];
    return {
      nutrient,
      label: MICRONUTRIENT_LABELS[nutrient],
      actual: actual[nutrient],
      reference: intake.amount,
      unit: intake.unit,
      kind: intake.kind,
      ratio: ratioOf(actual[nutrient], intake.amount),
    };
  });
}

/** 割合を画面の整数%にする。四捨五入。 */
export function percentText(ratio: number): string {
  return `${Math.round(ratio * 100)}%`;
}

/**
 * 数値を画面に出す形にする。
 *
 * 100 未満は小数第1位まで、それ以上は整数(520 は「520」、10.5 は「10.5」、
 * 1,700 は「1,700」)。ビタミン・ミネラルの基準値は 10.5 のような端数を持つが、
 * 月の合計のような大きい値では小数が読み取りの邪魔になる。
 * 3桁ごとに区切るのは `plan/view.ts` の `formatKcal` と同じ表記にするため。
 */
export function formatAmount(value: number): string {
  const rounded = Math.abs(value) >= 100 ? Math.round(value) : Math.round(value * 10) / 10;
  const [whole, fraction] = String(rounded).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return fraction === undefined ? grouped : `${grouped}.${fraction}`;
}

/** 「実績 / 基準 単位」。デザイン 05 の「96 / 110 g」の形。 */
export function formatIntake(adequacy: Adequacy): string {
  return `${formatAmount(adequacy.actual)} / ${formatAmount(adequacy.reference)} ${adequacy.unit}`;
}

/**
 * 食塩の基準は「未満」なので、そのまま「6.5 g」と書くと等号に見える。
 * 目標量の項目だけ「未満」を添える。
 */
export function formatReference(adequacy: Adequacy): string {
  const value = `${formatAmount(adequacy.reference)} ${adequacy.unit}`;
  return adequacy.kind === 'limit' ? `${value}未満` : value;
}

/**
 * 足りていない順。月のリザルトで「足りなかったのは」に並べる3項目に使う。
 * 上限の項目(食塩)は足りていなくても問題にならないので除く。
 */
export function shortfalls(adequacies: readonly Adequacy[], count: number): Adequacy[] {
  return adequacies
    .filter((adequacy) => adequacy.kind === 'target' && adequacy.ratio < 1)
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, count);
}

/**
 * 充足率の帯。画面の色分けに使う。
 *
 * - `met`: 基準を満たしている(100%以上)。
 * - `near`: 8割以上。数字は出すが、注意としては扱わない。
 * - `short`: 8割未満。月のリザルトで名指しする。
 * - `over`: 上限の項目(食塩)が基準を超えた。琥珀で出す。
 */
export type AdequacyBand = 'met' | 'near' | 'short' | 'over';

export function bandOf(adequacy: Adequacy): AdequacyBand {
  if (adequacy.kind === 'limit') return adequacy.ratio > 1 ? 'over' : 'met';
  if (adequacy.ratio >= 1) return 'met';
  return adequacy.ratio >= 0.8 ? 'near' : 'short';
}
