/**
 * コンビニ商品の組み合わせを、その枠に足りない栄養から選ぶ(親 Issue §3.3)。
 *
 * 疲れて自炊できない日に、その枠をコンビニの商品 2〜3 点で置き換える。何を買うかは
 * その枠に足りていない栄養から決めたいので、純 TS の関数にしてある(入力: 不足量、
 * 出力: 商品と合計栄養)。
 *
 * ## 目的関数
 *
 * 最小化するのは、商品の合計が不足量からどれだけずれたか(栄養ごとに正規化した
 * 重み付き)と、価格の軽い項:
 *
 *   min  Σ_n w_n / ref_n * |Σ_p count_p * nutr_p,n − deficit_n|
 *      + PRICE_WEIGHT_PER_YEN * Σ_p count_p * price_p
 *
 * - 栄養の重み `w_n` は献立のエンジンと同じ(`model.ts` の `NUTRIENT_WEIGHTS`)。kcal は
 *   量そのもの、たんぱく質はこの製品の主要ターゲットなので同格、脂質・炭水化物は kcal と
 *   相関して二重に数えられるので軽い。
 * - 正規化の基準は日次目標ではなく、この表のための目盛り(`REFERENCE_TARGETS`)。呼び出し
 *   側が渡すのは不足量だけで、その人の日次目標は持っていない。基準を固定すると同じ
 *   不足量には同じ組み合わせが返り、日によって重みの配分が揺れない。
 * - 価格の重みは軽くした。1000 円の差が kcal 100 のずれと釣り合う(0.05)程度で、栄養の
 *   近さが主、価格は同点に近い候補の間の決め手という配分。これより重くすると、安い
 *   だけで栄養の合わない組み合わせが勝つ(目的関数が線形なので、価格の係数を上げれば
 *   どこかで栄養の項を追い越す)。0 にすると、栄養の近さが同じ候補の間で高いほうを返す。
 *   この表で、kcal 200 / 400 / 600 / 900 と PFC の組み合わせを符号ごとに振った 216 通りの
 *   不足量を測ると、0 にすると 18 通りで選ぶ商品が変わり、そのどれも高くなった
 *   (いちばん大きい差は 220 円)。
 *
 * ## 解き方
 *
 * 組み合わせは 2〜3 点の整数なので、YALPS の整数モードで直接解く(商品の個数を整数に
 * 固定し、過不足はスラックで表す)。連続 LP を解いてから丸める手もあるが、丸めた時点で
 * 整数の最良からずれる(この表で測ると、丸め+1点ずつの入れ替えでは、総当たりの最良に
 * 届かない不足量が上と同じ 216 通り中 31 通りあった)。整数として解けば、同じ 216 通りで
 * 総当たりと全一致した。16 商品で 1 回 1〜2 ms(200 回で 313 ms)なので、申告のパネルで
 * 1 回押すだけの用途には十分速い。
 *
 * 不足量が負の栄養(もう食べすぎている)では、スラックがその分を吸うので、その栄養を
 * 足す商品は選ばれない。
 */
import { solve, type Constraint, type Model } from 'yalps';

import { NUTRIENT_WEIGHTS, subtractNutrition, zeroNutrition } from '../../solver/model';
import { NUTRIENTS, type NutritionTargets } from '../../solver/types';
import { KONBINI_PRODUCTS, type KonbiniProduct } from './products';

/** 組み合わせに入れる商品の数。 */
export const MIN_ITEMS = 2;
export const MAX_ITEMS = 3;

/** 同じ商品を買ってよい上限。2 個まではあり得るが、3 個は食事にならない。 */
const MAX_COUNT = 2;

/**
 * 重みの目盛りにする、標準的な成人の 1 日ぶんの栄養。
 *
 * 目標ではなく、g と kcal を同じ土俵で比べるための換算。この値と利用者の目標がずれても、
 * 栄養どうしの重みの比はほとんど変わらない。
 */
const REFERENCE_TARGETS: NutritionTargets = {
  kcal: 2000,
  proteinG: 100,
  fatG: 60,
  carbsG: 250,
};

/**
 * 価格 1 円あたりの重み。
 *
 * kcal 2000 の目盛りで、1000 円の差が kcal 100 のずれ(1 × 100 / 2000 = 0.05)と釣り合う。
 */
export const PRICE_WEIGHT_PER_YEN = 0.00005;

/** 目的関数のキー。yalps はこのキーの係数を目的関数として読む。 */
const OBJECTIVE = 'cost';

/** 選んだ商品と個数。 */
export interface KonbiniPick {
  product: KonbiniProduct;
  /** 買う個数。1 か 2。 */
  count: number;
}

/** 組み合わせ。申告にそのまま渡せる形。 */
export interface KonbiniCombination {
  /** 選んだ商品。商品表の並び順(表示を安定させる)。 */
  picks: readonly KonbiniPick[];
  /** 商品の合計栄養。申告の `nutrition` にそのまま入る。 */
  total: NutritionTargets;
  /** 目安の合計価格(円)。 */
  priceYen: number;
}

export interface KonbiniRequest {
  /** その枠に足りていない栄養。`deficitForMeal` で作る。 */
  deficit: NutritionTargets;
  /** 商品の表。省略時は同梱の表。 */
  products?: readonly KonbiniProduct[];
}

/**
 * 置き換える枠に足りていない栄養。
 *
 * 申告はその枠を外食の栄養で置き換えるので、組み合わせが埋めるのは「ほかの食事で
 * 埋まっていない分」。その日の合計 − 日次目標(`DayCell.gap`)から枠の今の栄養を
 * 引くと、それが残る量になる:
 *
 *   目標 − (合計 − 枠) = 枠 − (合計 − 目標) = 枠 − gap
 *
 * その日の合計をそのまま不足量にすると、1 食ぶんの枠に 1 日ぶんの栄養を詰めることになる。
 */
export function deficitForMeal(
  slotNutrition: NutritionTargets,
  dayGap: NutritionTargets,
): NutritionTargets {
  return subtractNutrition(slotNutrition, dayGap);
}

/**
 * 不足量に合う組み合わせを選ぶ。
 *
 * 栄養が足りている枠(不足量がすべて 0 以下)でも 2〜3 点は返す。足すほど目標から離れるので、
 * その場合は重み付きでいちばん軽い 2 点が返る。
 */
export function chooseKonbiniCombination({
  deficit,
  products = KONBINI_PRODUCTS,
}: KonbiniRequest): KonbiniCombination {
  if (products.length === 0) {
    throw new Error('コンビニ商品の表が空です');
  }
  return toCombination(solveCounts(deficit, products), products);
}

/** 申告名。組み合わせの中身(商品名と個数)を献立に残す。 */
export function konbiniLabel(combination: KonbiniCombination): string {
  const items = combination.picks
    .map((pick) => `${pick.product.name}×${pick.count}`)
    .join('、');
  return `コンビニ: ${items}`;
}

/**
 * 商品ごとの個数を、整数の LP として解く。
 *
 * 固定した食事を渡さない点だけが献立の LP(`plan.ts`)と違い、過不足のスラックで
 * 目標を等号に緩めるのは同じ。
 */
function solveCounts(
  deficit: NutritionTargets,
  products: readonly KonbiniProduct[],
): Map<string, number> {
  const variables: Record<string, Record<string, number>> = {};
  const constraints: Record<string, Constraint> = {
    items: { min: MIN_ITEMS, max: MAX_ITEMS },
  };
  const integers = new Set<string>();

  for (const nutrient of NUTRIENTS) {
    constraints[`nutrient ${nutrient}`] = { equal: deficit[nutrient] };
  }
  for (const product of products) {
    const key = `x ${product.id}`;
    integers.add(key);
    // 1 商品の個数の上限。yalps の変数は 0 以上だが上限を持てないので、制約で縛る。
    constraints[`cap ${product.id}`] = { max: MAX_COUNT };
    const coefficients: Record<string, number> = {
      items: 1,
      [`cap ${product.id}`]: 1,
      [OBJECTIVE]: PRICE_WEIGHT_PER_YEN * product.priceYen,
    };
    for (const nutrient of NUTRIENTS) coefficients[`nutrient ${nutrient}`] = product[nutrient];
    variables[key] = coefficients;
  }
  for (const nutrient of NUTRIENTS) {
    const weight = NUTRIENT_WEIGHTS[nutrient] / REFERENCE_TARGETS[nutrient];
    variables[`over ${nutrient}`] = { [`nutrient ${nutrient}`]: -1, [OBJECTIVE]: weight };
    variables[`under ${nutrient}`] = { [`nutrient ${nutrient}`]: 1, [OBJECTIVE]: weight };
  }

  // 整数はモデル側で宣言する(yalps 0.6.4 はモデルの `integers` を読む)。
  const model: Model = {
    direction: 'minimize',
    objective: OBJECTIVE,
    constraints,
    variables,
    integers,
  };
  const solution = solve(model, { includeZeroVariables: true });

  if (solution.status !== 'optimal') {
    // スラックが常に実行可能なので、この規模なら必ず解ける。解けないなら組み立ての
    // 不具合なので、組み合わせをでっち上げずに落とす。
    throw new Error(`コンビニ商品の LP が解けませんでした(status: ${solution.status})`);
  }

  const counts = new Map<string, number>();
  for (const [key, value] of solution.variables) {
    if (key.startsWith('x ')) counts.set(key.slice(2), Math.round(value));
  }

  // 解から読んだ個数が、組み合わせの前提(2〜3 点)を満たしているか。変数のキーの
  // 読み違いで 0 点の組み合わせを申告してしまわないよう、ここで落とす。
  const items = [...counts.values()].reduce((sum, count) => sum + count, 0);
  if (items < MIN_ITEMS || items > MAX_ITEMS) {
    throw new Error(
      `コンビニ商品の組み合わせが ${MIN_ITEMS}〜${MAX_ITEMS} 点になりませんでした(${items} 点)`,
    );
  }
  return counts;
}

/** 商品ごとの個数を、表示と申告に使う形にまとめる。 */
function toCombination(
  counts: ReadonlyMap<string, number>,
  products: readonly KonbiniProduct[],
): KonbiniCombination {
  const picks: KonbiniPick[] = [];
  const total = zeroNutrition();
  let priceYen = 0;

  for (const product of products) {
    const count = counts.get(product.id) ?? 0;
    if (count === 0) continue;
    picks.push({ product, count });
    for (const nutrient of NUTRIENTS) total[nutrient] += product[nutrient] * count;
    priceYen += product.priceYen * count;
  }

  return { picks, total, priceYen };
}
