/**
 * 画面が扱う栄養素の名前・単位・並び(#135)。
 *
 * 献立エンジン(`solver`)が最適化するのはエネルギーと PFC の4つだけ
 * (`src/solver/types.ts` の `NUTRIENTS`)。ここで扱うのは、その上に重ねる
 * ビタミン8・ミネラル13の「充足率で見る」ための栄養素で、献立の計算には使わない。
 *
 * レシピごとの値は、レシピの食材を食品群の代表値(`src/nutrition/composition.ts`)に
 * 当てて `scripts/build-recipes-db.mjs` が積み上げ、`recipes.db` の
 * `recipes.nutrients`(JSON)に入る。`recipes/*.yaml` には書かない — 食材を直した
 * ときに栄養だけ古いまま残るのを避けるため。食塩は既存の `saltG` が正。
 * 食塩だけ別枠なのは、量(g)で見せ、赤ではなく琥珀と数字で扱うと決まっている
 * (#130 のデザイン 05)ため、他のミネラルと表示の作りが違うから。
 */

/** ビタミン8項目。デザイン 05 の左列の並び。 */
export const VITAMINS = [
  'vitaminA',
  'vitaminB1',
  'vitaminB2',
  'vitaminC',
  'vitaminD',
  'vitaminE',
  'folate',
  'vitaminB12',
] as const;

/** ミネラル13項目。食塩相当量を含む(目標量が上限なので充足率の扱いが違う)。 */
export const MINERALS = [
  'calcium',
  'iron',
  'zinc',
  'potassium',
  'magnesium',
  'salt',
  'phosphorus',
  'copper',
  'manganese',
  'iodine',
  'selenium',
  'chromium',
  'molybdenum',
] as const;

/**
 * 画面が並べる順そのまま。ビタミンを先、ミネラルを後に置く。
 * デザイン 05 はビタミンとミネラルを左右2列に並べるので、この順を列に切り分ける。
 */
export const MICRONUTRIENTS = [...VITAMINS, ...MINERALS] as const;
export type Micronutrient = (typeof MICRONUTRIENTS)[number];

/** ビタミンかミネラルか。2列に分けるときの境目に使う。 */
export type MicronutrientGroup = 'vitamin' | 'mineral';

export function groupOf(nutrient: Micronutrient): MicronutrientGroup {
  return (VITAMINS as readonly string[]).includes(nutrient) ? 'vitamin' : 'mineral';
}

/** 画面に出す名前。 */
export const MICRONUTRIENT_LABELS: Record<Micronutrient, string> = {
  vitaminA: 'ビタミンA',
  vitaminB1: 'ビタミンB1',
  vitaminB2: 'ビタミンB2',
  vitaminC: 'ビタミンC',
  vitaminD: 'ビタミンD',
  vitaminE: 'ビタミンE',
  folate: '葉酸',
  vitaminB12: 'ビタミンB12',
  calcium: 'カルシウム',
  iron: '鉄',
  zinc: '亜鉛',
  potassium: 'カリウム',
  magnesium: 'マグネシウム',
  salt: '食塩相当量',
  phosphorus: 'リン',
  copper: '銅',
  manganese: 'マンガン',
  iodine: 'ヨウ素',
  selenium: 'セレン',
  chromium: 'クロム',
  molybdenum: 'モリブデン',
};

/** 単位。µg はマイクログラム(画面では µg と書く)。 */
export type NutrientUnit = 'mg' | 'µg' | 'g';

export const MICRONUTRIENT_UNITS: Record<Micronutrient, NutrientUnit> = {
  vitaminA: 'µg',
  vitaminB1: 'mg',
  vitaminB2: 'mg',
  vitaminC: 'mg',
  vitaminD: 'µg',
  vitaminE: 'mg',
  folate: 'µg',
  vitaminB12: 'µg',
  calcium: 'mg',
  iron: 'mg',
  zinc: 'mg',
  potassium: 'mg',
  magnesium: 'mg',
  salt: 'g',
  phosphorus: 'mg',
  copper: 'mg',
  manganese: 'mg',
  iodine: 'µg',
  selenium: 'µg',
  chromium: 'µg',
  molybdenum: 'µg',
};

/** 栄養素ごとの量。レシピ1食ぶんにも、1日ぶんの合計にも使う。 */
export type NutrientAmounts = Record<Micronutrient, number>;

/** すべて 0。合計の初期値。 */
export function zeroAmounts(): NutrientAmounts {
  return Object.fromEntries(MICRONUTRIENTS.map((nutrient) => [nutrient, 0])) as NutrientAmounts;
}

/** `into` に `amounts` を足す。合計を組み立てるときに使う。 */
export function addAmounts(into: NutrientAmounts, amounts: NutrientAmounts): NutrientAmounts {
  for (const nutrient of MICRONUTRIENTS) into[nutrient] += amounts[nutrient];
  return into;
}

/** 複数の合計。空ならすべて 0。 */
export function sumAmounts(list: readonly NutrientAmounts[]): NutrientAmounts {
  const total = zeroAmounts();
  for (const amounts of list) addAmounts(total, amounts);
  return total;
}

/**
 * レシピの `nutrients`(JSON)に無い栄養素を 0 で埋める。
 *
 * JSON は書かなかった項目を持たないので、型の上では全項目が要る `NutrientAmounts`
 * に寄せるときにここを通す。0 は「その食品に含まれない」ではなく「値を持たない」
 * だが、画面は充足率で見るので、欠測は不足側に倒れる(過大に見せない)。
 */
export function fillAmounts(partial: Partial<Record<Micronutrient, number>>): NutrientAmounts {
  const amounts = zeroAmounts();
  for (const nutrient of MICRONUTRIENTS) {
    const value = partial[nutrient];
    if (typeof value === 'number' && Number.isFinite(value)) amounts[nutrient] = value;
  }
  return amounts;
}
