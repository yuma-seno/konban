/**
 * レシピのビタミン・ミネラルを、食材から計算するための表(#135)。
 *
 * レシピの YAML は PFC と食物繊維・食塩を人が書いている。ビタミン・ミネラルは
 * 21項目あり、52品ぶんを YAML に手で書くと、レシピの食材を直すたびに値が古くなる。
 * そこで、食材を「食品群」に分けた代表値(100g あたり)だけを持ち、レシピの値は
 * `scripts/build-recipes-db.mjs` が食材のグラムから積み上げる。
 *
 * ## 代表値の作り方
 *
 * 日本食品標準成分表(八訂)の値を、食品群ごとに代表1件へ丸めたもの。同じ群の
 * 食材は同じ値になる(鶏むね肉と鶏もも肉は同じ)。1食の充足率を見る用途では、
 * 個々の食材の違いより「野菜が入っているか」「魚か肉か」の差のほうが大きい。
 * 食品群に落とせない食材が増えたら、群を足すか、`INGREDIENT_GROUP` に1行足す。
 *
 * 食塩はここに入れない。レシピの `saltG` が既に正で、二重に数えないため
 * (`NutrientAmounts` に寄せるときに `saltG` から入れる)。
 *
 * 値の並びは `COMPOSITION_NUTRIENTS` の順(このファイルの直後に定義)。
 */
import type { Micronutrient, NutrientAmounts } from './nutrients';

/**
 * 表が持つ栄養素。食塩はレシピの `saltG` から入れるので除く。
 *
 * このファイルは `scripts/validate-recipes.mjs` と `scripts/build-recipes-db.mjs` が
 * Node から直接 import する。Node の型ストリップは拡張子なしの import を解決しない
 * ので、ここでは値を import せず、並びをこのファイルに持つ。`MICRONUTRIENTS` と
 * ずれると列が栄養素と取り違わるので、`composition.test.ts` が並びの一致を見ている。
 */
export const COMPOSITION_NUTRIENTS = [
  'vitaminA',
  'vitaminB1',
  'vitaminB2',
  'vitaminC',
  'vitaminD',
  'vitaminE',
  'folate',
  'vitaminB12',
  'calcium',
  'iron',
  'zinc',
  'potassium',
  'magnesium',
  'phosphorus',
  'copper',
  'manganese',
  'iodine',
  'selenium',
  'chromium',
  'molybdenum',
] as const satisfies readonly Exclude<Micronutrient, 'salt'>[];

/** 食品群ごとの、100g あたりの値。`COMPOSITION_NUTRIENTS` の順。 */
const GROUPS = {
  greenVegetable: [3500, 0.08, 0.15, 45, 0, 1.5, 120, 0, 55, 1.5, 0.6, 450, 25, 50, 0.08, 0.4, 2, 1, 1, 5],
  paleVegetable: [40, 0.04, 0.03, 20, 0, 0.3, 40, 0, 20, 0.4, 0.2, 200, 12, 25, 0.05, 0.12, 1, 0.5, 1, 3],
  mushroom: [0, 0.15, 0.2, 0, 2, 0, 20, 0, 1, 0.5, 0.5, 300, 10, 80, 0.1, 0.1, 0, 2, 0, 2],
  seaweed: [300, 0.1, 0.3, 0, 0, 1, 200, 0, 800, 2, 1, 2500, 500, 150, 0.2, 1, 2000, 1, 3, 10],
  potato: [5, 0.08, 0.03, 25, 0, 0.5, 30, 0, 15, 0.5, 0.2, 400, 20, 40, 0.1, 0.2, 1, 0.5, 1, 3],
  fruit: [30, 0.05, 0.04, 15, 0, 1, 25, 0, 10, 0.3, 0.3, 350, 25, 25, 0.1, 0.2, 1, 0.5, 1, 3],
  poultry: [40, 0.1, 0.12, 0, 0.1, 0.3, 5, 0.3, 5, 0.5, 1, 300, 25, 200, 0.05, 0, 1, 15, 1, 2],
  pork: [10, 0.6, 0.15, 0, 0.2, 0.3, 2, 0.3, 5, 0.7, 1.5, 300, 22, 180, 0.06, 0, 1, 12, 1, 2],
  beef: [5, 0.08, 0.15, 0, 0.1, 0.5, 5, 1, 5, 1.5, 3.5, 280, 20, 170, 0.07, 0, 2, 15, 1, 2],
  fishBlue: [30, 0.15, 0.25, 0, 15, 1.5, 5, 8, 20, 0.8, 0.6, 320, 30, 240, 0.07, 0, 30, 35, 1, 3],
  fishWhite: [10, 0.1, 0.15, 0, 20, 1, 5, 5, 15, 0.3, 0.4, 350, 30, 250, 0.05, 0, 15, 30, 1, 3],
  egg: [210, 0.06, 0.4, 0, 2.6, 1.3, 40, 1.1, 50, 1.5, 1.3, 130, 11, 180, 0.08, 0.02, 25, 22, 0, 4],
  milk: [40, 0.04, 0.15, 1, 0.3, 0.1, 5, 0.3, 110, 0.02, 0.4, 150, 10, 90, 0.01, 0, 15, 3, 0, 4],
  cheese: [260, 0.03, 0.4, 0, 0.5, 0.6, 20, 1, 700, 0.3, 4, 80, 20, 550, 0.03, 0, 30, 15, 0, 5],
  yogurt: [30, 0.04, 0.14, 1, 0, 0.1, 5, 0.1, 120, 0.1, 0.5, 170, 12, 100, 0.01, 0, 10, 2, 0, 4],
  soy: [0, 0.1, 0.05, 0, 0, 0.3, 25, 0, 90, 1.5, 0.6, 200, 55, 90, 0.15, 0.6, 5, 2, 2, 30],
  riceWhite: [0, 0.02, 0.01, 0, 0, 0.1, 3, 0, 5, 0.1, 0.6, 30, 6, 35, 0.1, 0.3, 0, 1, 0, 10],
  riceBrown: [0, 0.16, 0.02, 0, 0, 0.4, 10, 0, 10, 0.6, 1.2, 100, 50, 130, 0.2, 1, 0, 2, 1, 30],
  bread: [0, 0.07, 0.05, 0, 0, 0.3, 20, 0, 20, 0.6, 0.6, 90, 20, 60, 0.06, 0.2, 2, 10, 1, 10],
  noodle: [0, 0.05, 0.03, 0, 0, 0.2, 8, 0, 10, 0.4, 0.4, 40, 10, 40, 0.05, 0.2, 1, 5, 1, 5],
  oats: [0, 0.2, 0.05, 0, 0, 0.5, 30, 0, 50, 3.5, 2.5, 250, 100, 300, 0.4, 3, 1, 5, 2, 20],
  cereal: [100, 0.15, 0.15, 0, 0, 1, 40, 0, 60, 2, 1.2, 200, 60, 150, 0.2, 1, 3, 5, 2, 10],
  nuts: [5, 0.3, 0.15, 0, 0, 5, 60, 0, 100, 3, 2.5, 500, 200, 350, 0.9, 1.5, 3, 5, 3, 20],
  oil: [0, 0, 0, 0, 0, 3.5, 0, 0, 2, 0, 0, 2, 1, 2, 0, 0, 0, 0, 0, 0],
  butter: [400, 0, 0, 0, 0.5, 2, 1, 0.1, 15, 0.2, 0.1, 20, 2, 15, 0, 0, 5, 1, 0, 1],
  sugar: [0, 0, 0, 0, 0, 0, 0, 0, 2, 0.1, 0, 5, 1, 1, 0.01, 0, 0, 0, 0, 0],
  seasoning: [5, 0.02, 0.05, 0, 0, 0.2, 10, 0, 20, 0.5, 0.4, 150, 30, 60, 0.05, 0.2, 5, 2, 1, 10],
  pickle: [10, 0.02, 0.05, 0, 0, 1, 5, 0, 30, 1.5, 0.3, 900, 30, 20, 0.1, 0.3, 2, 0.5, 1, 2],
  starch: [0, 0.05, 0.02, 0, 0, 0.1, 8, 0, 10, 0.5, 0.4, 30, 8, 30, 0.05, 0.2, 1, 3, 1, 5],
  water: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  // こんにゃく。ほぼ水分で、ビタミン・ミネラルはごく僅か。
  konjac: [0, 0, 0, 0, 0, 0, 0, 0, 45, 0.5, 0.1, 10, 5, 10, 0.02, 0.02, 0, 0.2, 0, 1],
} as const satisfies Record<string, readonly number[]>;

/** 食品群の名前。 */
export type FoodGroup = keyof typeof GROUPS;

/**
 * 食材名 → 食品群。
 *
 * `recipes/*.yaml` に出てくる食材をすべて載せる。載っていない食材があると
 * `scripts/validate-recipes.mjs` が落ちる(値を勝手に 0 にしない)。
 */
export const INGREDIENT_GROUP: Record<string, FoodGroup> = {
  水: 'water',
  // 野菜
  ほうれん草: 'greenVegetable',
  小松菜: 'greenVegetable',
  にら: 'greenVegetable',
  大葉: 'greenVegetable',
  ブロッコリー: 'greenVegetable',
  ピーマン: 'greenVegetable',
  にんじん: 'greenVegetable',
  ねぎ: 'paleVegetable',
  キャベツ: 'paleVegetable',
  レタス: 'paleVegetable',
  玉ねぎ: 'paleVegetable',
  もやし: 'paleVegetable',
  なす: 'paleVegetable',
  きゅうり: 'paleVegetable',
  白菜: 'paleVegetable',
  トマト: 'paleVegetable',
  とうもろこし: 'paleVegetable',
  しめじ: 'mushroom',
  'わかめ(乾燥)': 'seaweed',
  焼きのり: 'seaweed',
  青のり: 'seaweed',
  じゃがいも: 'potato',
  さつまいも: 'potato',
  アボカド: 'fruit',
  バナナ: 'fruit',
  りんご: 'fruit',
  // 肉・魚・卵・乳
  鶏むね肉: 'poultry',
  鶏もも肉: 'poultry',
  鶏ささみ: 'poultry',
  鶏ひき肉: 'poultry',
  豚こま切れ肉: 'pork',
  豚バラ薄切り肉: 'pork',
  豚ロース薄切り肉: 'pork',
  豚ひき肉: 'pork',
  牛こま切れ肉: 'beef',
  牛豚合挽肉: 'beef',
  さば: 'fishBlue',
  生鮭: 'fishWhite',
  'ツナ缶(水煮)': 'fishWhite',
  ベーコン: 'pork',
  卵: 'egg',
  牛乳: 'milk',
  スライスチーズ: 'cheese',
  粉チーズ: 'cheese',
  無糖ヨーグルト: 'yogurt',
  // 豆・穀物
  木綿豆腐: 'soy',
  絹ごし豆腐: 'soy',
  納豆: 'soy',
  白米: 'riceWhite',
  玄米ごはん: 'riceBrown',
  切り餅: 'riceWhite',
  食パン: 'bread',
  パン粉: 'bread',
  ホットケーキミックス: 'cereal',
  グラノーラ: 'cereal',
  オートミール: 'oats',
  ゆでうどん: 'noodle',
  ゆで中華麺: 'noodle',
  乾パスタ: 'noodle',
  しらたき: 'konjac',
  片栗粉: 'starch',
  小麦粉: 'starch',
  // 果物・ナッツ・菓子
  ミックスナッツ: 'nuts',
  白ごま: 'nuts',
  きなこ: 'nuts',
  こしあん: 'sugar',
  はちみつ: 'sugar',
  砂糖: 'sugar',
  // 油脂・調味料
  サラダ油: 'oil',
  オリーブオイル: 'oil',
  ごま油: 'oil',
  バター: 'butter',
  しょうゆ: 'seasoning',
  味噌: 'seasoning',
  塩: 'seasoning',
  塩こしょう: 'seasoning',
  ケチャップ: 'seasoning',
  マヨネーズ: 'oil',
  中濃ソース: 'seasoning',
  ウスターソース: 'seasoning',
  ポン酢: 'seasoning',
  顆粒だし: 'seasoning',
  鶏ガラスープの素: 'seasoning',
  カレールー: 'seasoning',
  豆板醤: 'seasoning',
  酒: 'seasoning',
  みりん: 'seasoning',
  'しょうが(チューブ)': 'seasoning',
  'にんにく(チューブ)': 'seasoning',
  梅干し: 'pickle',
};

/** すべて 0。食塩も含めて返す(呼び出し側が `saltG` で埋める)。 */
function zeros(): NutrientAmounts {
  const amounts = { salt: 0 } as NutrientAmounts;
  for (const nutrient of COMPOSITION_NUTRIENTS) amounts[nutrient] = 0;
  return amounts;
}

/** 食材100gあたりの値。表に無い食材は undefined。 */
export function compositionOf(ingredientName: string): NutrientAmounts | undefined {
  const group = INGREDIENT_GROUP[ingredientName];
  if (group === undefined) return undefined;
  const values = GROUPS[group];
  const amounts = zeros();
  COMPOSITION_NUTRIENTS.forEach((nutrient, index) => {
    amounts[nutrient] = values[index];
  });
  return amounts;
}

/** レシピ1食ぶんのビタミン・ミネラル。食塩は含まない(`saltG` が正)。 */
export function nutrientsOfIngredients(
  ingredients: readonly { name: string; g: number }[],
): NutrientAmounts {
  const total = zeros();
  for (const ingredient of ingredients) {
    const composition = compositionOf(ingredient.name);
    if (!composition) continue;
    const ratio = ingredient.g / 100;
    for (const nutrient of COMPOSITION_NUTRIENTS) total[nutrient] += composition[nutrient] * ratio;
  }
  return total;
}
