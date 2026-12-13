/**
 * ビタミン・ミネラルの1日の基準値(#135)。
 *
 * 出典は「日本人の食事摂取基準(2025年版)」(厚生労働省)。画面の注記
 * 「目標は『日本人の食事摂取基準 2025』」がこの表を指す。
 *
 * ## どの値を採ったか
 *
 * - 多くの項目は**推奨量**(不足の危険がほぼない摂取量)。推奨量のない項目
 *   (カリウム・リン・マンガン・クロム)は**目安量**(typical な摂取量)を使う。
 * - 食塩相当量だけは**目標量**で、値が「未満」の上限。だから `kind: 'limit'` を
 *   持ち、充足率ではなく「上限に対して何%か」として見せる(デザイン 05 の週表示で
 *   「96% 目標内」と出ているのがこれ)。
 * - 出典が諸説ある項目は、版によって値が動く。以下はこの実装で決めた値:
 *   - ビタミンD 8.5µg: 2020年版の目安量(8.5)を採る。2025年版は血中濃度の
 *     議論で表現が変わり、複数の案が併記されているため、画面の数値を1つに
 *     決められる 2020年版の値を据えた。
 *   - セレン 30µg・クロム 10µg: 2020年版の推奨量・目安量。2025年版は
 *     ヨウ素・セレン・クロムの扱いが再検討されているが、確定値が読めないため
 *     2020年版を据える(画面の数値が版の違いで動かないようにするため)。
 *   - ヨウ素 130µg: 推奨量。日本人の摂取は食品由来で大きく振れるが、
 *     画面は充足率で見るので推奨量を基準にする。
 * - 年齢は5区分。プロフィールが年齢を持つので、その区分に落として引く。
 *
 * 値は成人のみ。未成年・妊娠・授乳は扱わない(プロフィールの年齢は成人を想定)。
 */
import type { Sex } from '../profile/estimate';
import {
  MICRONUTRIENTS,
  MICRONUTRIENT_UNITS,
  type Micronutrient,
  type NutrientAmounts,
} from './nutrients';

/** 年齢の区分。食事摂取基準の成人の区切りに合わせる。 */
export const AGE_BANDS = ['18-29', '30-49', '50-64', '65-74', '75+'] as const;
export type AgeBand = (typeof AGE_BANDS)[number];

/** 年齢(歳)を区分に落とす。18歳未満と75歳以上は端の区分に寄せる。 */
export function ageBand(ageYears: number): AgeBand {
  if (ageYears < 30) return '18-29';
  if (ageYears < 50) return '30-49';
  if (ageYears < 65) return '50-64';
  if (ageYears < 75) return '65-74';
  return '75+';
}

/**
 * 基準値の種類。
 *
 * - `target`: 推奨量・目安量。充足率(実績/基準)で見る。
 * - `limit`: 目標量(食塩のみ)。基準を超えないことが目標なので、上限比で見る。
 */
export type ReferenceKind = 'target' | 'limit';

/** 1つの栄養素の1日の基準値。 */
export interface ReferenceIntake {
  nutrient: Micronutrient;
  /** 基準値そのもの。 */
  amount: number;
  unit: string;
  kind: ReferenceKind;
}

/** 栄養素ごとの基準値。 */
export type ReferenceIntakes = Record<Micronutrient, ReferenceIntake>;

/** 区分ごとの値。`[男, 女]`。 */
type BySex = readonly [number, number];

/**
 * 栄養素ごとの基準値(区分・性別)。食塩だけは `limit` なので別に書く。
 * 数値の出典はファイル冒頭のコメント。
 */
const TABLE: Record<Exclude<Micronutrient, 'salt'>, Record<AgeBand, BySex>> = {
  vitaminA: { '18-29': [850, 650], '30-49': [900, 700], '50-64': [900, 700], '65-74': [850, 650], '75+': [780, 600] },
  vitaminB1: { '18-29': [1.4, 1.1], '30-49': [1.4, 1.2], '50-64': [1.4, 1.1], '65-74': [1.3, 1.1], '75+': [1.3, 1.1] },
  vitaminB2: { '18-29': [1.6, 1.2], '30-49': [1.6, 1.2], '50-64': [1.6, 1.2], '65-74': [1.5, 1.2], '75+': [1.5, 1.2] },
  vitaminC: { '18-29': [100, 100], '30-49': [100, 100], '50-64': [100, 100], '65-74': [100, 100], '75+': [100, 100] },
  vitaminD: { '18-29': [8.5, 8.5], '30-49': [8.5, 8.5], '50-64': [8.5, 8.5], '65-74': [8.5, 8.5], '75+': [8.5, 8.5] },
  vitaminE: { '18-29': [6, 5.5], '30-49': [6, 5.5], '50-64': [6, 5.5], '65-74': [6, 5.5], '75+': [6, 5.5] },
  folate: { '18-29': [240, 240], '30-49': [240, 240], '50-64': [240, 240], '65-74': [240, 240], '75+': [240, 240] },
  vitaminB12: { '18-29': [2.4, 2.4], '30-49': [2.4, 2.4], '50-64': [2.4, 2.4], '65-74': [2.4, 2.4], '75+': [2.4, 2.4] },
  calcium: { '18-29': [800, 650], '30-49': [650, 650], '50-64': [650, 650], '65-74': [700, 650], '75+': [700, 650] },
  iron: { '18-29': [7.5, 10.5], '30-49': [7.5, 10.5], '50-64': [7.5, 10.5], '65-74': [7.5, 6], '75+': [7.5, 6] },
  zinc: { '18-29': [11, 8], '30-49': [11, 8], '50-64': [11, 8], '65-74': [10, 8], '75+': [10, 8] },
  potassium: { '18-29': [2500, 2000], '30-49': [2500, 2000], '50-64': [2500, 2000], '65-74': [2500, 2000], '75+': [2400, 2000] },
  magnesium: { '18-29': [340, 270], '30-49': [370, 290], '50-64': [370, 290], '65-74': [350, 280], '75+': [330, 270] },
  phosphorus: { '18-29': [1000, 800], '30-49': [1000, 800], '50-64': [1000, 800], '65-74': [1000, 800], '75+': [1000, 800] },
  copper: { '18-29': [0.8, 0.7], '30-49': [0.9, 0.7], '50-64': [0.9, 0.7], '65-74': [0.9, 0.7], '75+': [0.9, 0.7] },
  manganese: { '18-29': [4, 3.5], '30-49': [4, 3.5], '50-64': [4, 3.5], '65-74': [4, 3.5], '75+': [4, 3.5] },
  iodine: { '18-29': [130, 130], '30-49': [130, 130], '50-64': [130, 130], '65-74': [130, 130], '75+': [130, 130] },
  selenium: { '18-29': [30, 30], '30-49': [30, 30], '50-64': [30, 30], '65-74': [30, 30], '75+': [30, 30] },
  chromium: { '18-29': [10, 10], '30-49': [10, 10], '50-64': [10, 10], '65-74': [10, 10], '75+': [10, 10] },
  molybdenum: { '18-29': [30, 25], '30-49': [30, 25], '50-64': [30, 25], '65-74': [30, 25], '75+': [30, 25] },
};

/** 食塩相当量の目標量(g/日)。「未満」なので `limit`。 */
const SALT_LIMIT: Record<AgeBand, BySex> = {
  '18-29': [7.5, 6.5],
  '30-49': [7.5, 6.5],
  '50-64': [7.5, 6.5],
  '65-74': [7.5, 6.5],
  '75+': [7.5, 6.5],
};

/** その人の1日の基準値。 */
export function referenceIntakes(sex: Sex, ageYears: number): ReferenceIntakes {  const band = ageBand(ageYears);
  const column = sex === 'male' ? 0 : 1;
  const intakes = {} as ReferenceIntakes;
  for (const nutrient of MICRONUTRIENTS) {
    const amount = nutrient === 'salt' ? SALT_LIMIT[band][column] : TABLE[nutrient][band][column];
    intakes[nutrient] = {
      nutrient,
      amount,
      unit: MICRONUTRIENT_UNITS[nutrient],
      kind: nutrient === 'salt' ? 'limit' : 'target',
    };
  }
  return intakes;
}

/** 基準値だけを取り出したもの。日ぶんの合計と比べるときに使う。 */
export function referenceAmounts(intakes: ReferenceIntakes): NutrientAmounts {
  const amounts = {} as NutrientAmounts;
  for (const nutrient of MICRONUTRIENTS) amounts[nutrient] = intakes[nutrient].amount;
  return amounts;
}

/**
 * 食物繊維の目標量(g/日)。デザイン 05 の「18.2 / 18 g」の分母。
 *
 * 食事摂取基準の目標量(18〜64歳 男性21・女性18、65歳以上 男性20・女性17)。
 * ビタミン・ミネラルの表と違い「以上」の目標なので、充足率で見てよい。
 */
export function fiberTargetG(sex: Sex, ageYears: number): number {
  const band = ageBand(ageYears);
  const older = band === '65-74' || band === '75+';
  if (sex === 'male') return older ? 20 : 21;
  return older ? 17 : 18;
}
