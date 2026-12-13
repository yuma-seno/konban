import type { NutritionTargets } from '../solver/types';

/**
 * 身体情報から、1日の目標 kcal / PFC の近傍値を出す(親 Issue §3.1 の初心者向け)。
 *
 * ## 計算の根拠
 *
 * 1. 安静時代謝(RMR)は Owen の式。画面で聞くのは性別・体重・運動量の3つだけ
 *    (Issue #39)なので、身長も年齢も要らないこの式を選んだ。一般によく使われる
 *    Mifflin-St Jeor は身長と年齢が要る。
 *      - 男性: 879 + 10.2 × 体重kg  (Owen et al. 1988, Am J Clin Nutr)
 *      - 女性: 795 + 7.18 × 体重kg  (Owen et al. 1986)
 * 2. 1日の消費 = RMR × 身体活動レベル(PAL)。PAL は FAO/WHO の区分に寄せて
 *    1.4(座り中心)/ 1.6(ふつう)/ 1.8(よく動く)。
 * 3. 出るのは**維持**の見積り。減量・増量の幅は目的で変わるので、ここでは決めない。
 *    減らしたい人は数値を直接入れる(画面の玄人モード)。
 * 4. PFC の置き方は、たんぱく質を体重 1kg あたり 1.6g(体組成を狙うときの一般値)、
 *    脂質を kcal の 20%(脂質は下限が要るので kcal に比例させる)、炭水化物を残り。
 * 5. 目標値は DB では整数で持つので、ここで丸める。kcal は 10kcal 単位、PFC は 1g 単位。
 */

/** 性別。Owen の式が男女で別なので、この2つだけを扱う。 */
export type Sex = 'male' | 'female';

/** 身体活動レベル。値そのものではなく、どのくらい動くかの3段階。 */
export type Activity = 'low' | 'normal' | 'high';

/**
 * 目的。ようこそ画面の3択(デザイン 02-start)。
 *
 * 目的は目標 kcal の増減と、たんぱく質の量に効く。維持の見積りに幅を足すだけなので、
 * 「何kcalにするか」を人に決めさせずに済む。
 */
export type Goal = 'lose' | 'maintain' | 'build';

export interface EstimateInput {
  sex: Sex;
  /** 体重(kg)。正の数を渡す。 */
  weightKg: number;
  activity: Activity;
  /** 省略時は維持。 */
  goal?: Goal;
}

/** 身体活動レベル。1日の消費は RMR にこれを掛けたもの。 */
const ACTIVITY_LEVEL: Record<Activity, number> = {
  low: 1.4,
  normal: 1.6,
  high: 1.8,
};

/** 安静時代謝(kcal/日)。体重だけから出す Owen の式。 */
function restingEnergy(sex: Sex, weightKg: number): number {
  return sex === 'male' ? 879 + 10.2 * weightKg : 795 + 7.18 * weightKg;
}

/** 目的ごとの、維持の見積りからの増減(kcal)とたんぱく質の係数(g/kg)。 */
const GOAL_ADJUST: Record<Goal, { kcal: number; proteinPerKg: number }> = {
  // 減量は 1日 250kcal 減。0.5kg/週 のペースに近い。
  lose: { kcal: -250, proteinPerKg: 1.6 },
  maintain: { kcal: 0, proteinPerKg: 1.6 },
  // 増量は 1日 300kcal 増。たんぱく質も体づくり寄りに上げる。
  build: { kcal: 300, proteinPerKg: 1.8 },
};

/** 目的ごとの増減。画面が「1日 −250 kcal」と見せるのにも使う。 */
export function goalAdjust(goal: Goal): { kcal: number; proteinPerKg: number } {
  return GOAL_ADJUST[goal];
}

/** 脂質に充てる kcal の割合。 */
const FAT_ENERGY_SHARE = 0.2;

/** 1g あたりの kcal。 */
const KCAL_PER_GRAM = { proteinG: 4, fatG: 9, carbsG: 4 } as const;

/** 1日の目標 kcal / PFC の近傍値。 */
export function estimateTargets({
  sex,
  weightKg,
  activity,
  goal = 'maintain',
}: EstimateInput): NutritionTargets {
  const adjust = GOAL_ADJUST[goal];
  const kcal = Math.max(
    1000,
    roundTo(restingEnergy(sex, weightKg) * ACTIVITY_LEVEL[activity] + adjust.kcal, 10),
  );
  const proteinG = roundTo(adjust.proteinPerKg * weightKg, 1);
  const fatG = roundTo((kcal * FAT_ENERGY_SHARE) / KCAL_PER_GRAM.fatG, 1);
  // 炭水化物は残り。たんぱく質と脂質だけで kcal を超える体重では 0 にする。
  const carbsKcal = kcal - proteinG * KCAL_PER_GRAM.proteinG - fatG * KCAL_PER_GRAM.fatG;
  const carbsG = roundTo(Math.max(0, carbsKcal) / KCAL_PER_GRAM.carbsG, 1);

  return { kcal, proteinG, fatG, carbsG };
}

/** `step` の単位に丸める。 */
function roundTo(value: number, step: number): number {
  return Math.round(value / step) * step;
}
