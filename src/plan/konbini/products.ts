/**
 * コンビニで買える商品の表(親 Issue §3.3 の「自炊レス逃げ道プリセット」)。
 *
 * 疲れて自炊できない日に、その枠をコンビニの商品で置き換えるための材料。1ファイルに
 * まとめてあるのは、値の出どころを1か所にするため。画面も組み合わせの求解
 * (`combine.ts`)も同じ表を読み、表を直せば両方が追随する。
 *
 * ## 栄養値は推定で、確定ではない
 *
 * 値は各社の代表的な商品について置いた**推定**で、確定は人のレビュー待ち
 * (レシピの栄養値と同じ扱い)。`kcal` は PFC の 4-4-9 換算を丸めた値なので、商品の
 * 表示とは数 kcal ずれる(食物繊維や糖アルコールの換算差)。実際の表示と突き合わせる
 * のは人の仕事で、桁の誤りや列の取り違えのような粗い間違いは `validate.ts` が落とす。
 *
 * ## 価格
 *
 * `priceYen` は目安の税込価格。店舗や時期で変わるので、組み合わせの求解では
 * 栄養の近さに比べて軽い重みでしか効かせない(`PRICE_WEIGHT_PER_YEN`)。
 */
/** 商品を買える店。表の表示にもそのまま出す。 */
export const KONBINI_STORES = ['セブン-イレブン', 'ファミリーマート'] as const;
export type KonbiniStore = (typeof KONBINI_STORES)[number];

/** 商品1点。 */
export interface KonbiniProduct {
  id: string;
  name: string;
  store: KonbiniStore;
  /** 推定のエネルギー(kcal)。 */
  kcal: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  /** 目安の税込価格(円)。 */
  priceYen: number;
}

export const KONBINI_PRODUCTS: readonly KonbiniProduct[] = [
  // セブン-イレブン
  {
    id: 'seven-onigiri-salmon',
    name: 'おにぎり(鮭)',
    store: 'セブン-イレブン',
    kcal: 174,
    proteinG: 5,
    fatG: 2,
    carbsG: 34,
    priceYen: 150,
  },
  {
    id: 'seven-inari',
    name: 'いなり寿司(3個)',
    store: 'セブン-イレブン',
    kcal: 220,
    proteinG: 6,
    fatG: 4,
    carbsG: 40,
    priceYen: 160,
  },
  {
    id: 'seven-salad-chicken',
    name: 'サラダチキン(プレーン)',
    store: 'セブン-イレブン',
    kcal: 112,
    proteinG: 24,
    fatG: 1.5,
    carbsG: 0.5,
    priceYen: 250,
  },
  {
    id: 'seven-yakitori-negi',
    name: '焼き鳥(ねぎま)',
    store: 'セブン-イレブン',
    kcal: 114,
    proteinG: 12,
    fatG: 6,
    carbsG: 3,
    priceYen: 170,
  },
  {
    id: 'seven-seaweed-salad',
    name: '海藻ミックスサラダ',
    store: 'セブン-イレブン',
    kcal: 83,
    proteinG: 1.5,
    fatG: 5,
    carbsG: 8,
    priceYen: 210,
  },
  {
    id: 'seven-low-sugar-yogurt',
    name: '低糖ヨーグルト',
    store: 'セブン-イレブン',
    kcal: 83,
    proteinG: 8,
    fatG: 3,
    carbsG: 6,
    priceYen: 180,
  },
  {
    id: 'seven-protein-drink',
    name: 'プロテインドリンク',
    store: 'セブン-イレブン',
    kcal: 105,
    proteinG: 20,
    fatG: 1,
    carbsG: 4,
    priceYen: 220,
  },
  {
    id: 'seven-zaru-soba',
    name: 'ざるそば',
    store: 'セブン-イレブン',
    kcal: 298,
    proteinG: 12,
    fatG: 2,
    carbsG: 58,
    priceYen: 350,
  },

  // ファミリーマート
  {
    id: 'famima-onigiri-tuna-mayo',
    name: 'おにぎり(ツナマヨ)',
    store: 'ファミリーマート',
    kcal: 199,
    proteinG: 4.5,
    fatG: 4.5,
    carbsG: 35,
    priceYen: 150,
  },
  {
    id: 'famima-onigiri-kombu',
    name: 'おにぎり(昆布)',
    store: 'ファミリーマート',
    kcal: 159,
    proteinG: 3.5,
    fatG: 0.5,
    carbsG: 35,
    priceYen: 140,
  },
  {
    id: 'famima-salad-chicken-pepper',
    name: 'サラダチキン(ペッパー)',
    store: 'ファミリーマート',
    kcal: 114,
    proteinG: 23,
    fatG: 2,
    carbsG: 1,
    priceYen: 245,
  },
  {
    id: 'famima-yakitori-tsukune',
    name: '焼き鳥(つくね)',
    store: 'ファミリーマート',
    kcal: 127,
    proteinG: 11,
    fatG: 7,
    carbsG: 5,
    priceYen: 175,
  },
  {
    id: 'famima-green-salad',
    name: 'グリーンサラダ',
    store: 'ファミリーマート',
    kcal: 90,
    proteinG: 2,
    fatG: 6,
    carbsG: 7,
    priceYen: 200,
  },
  {
    id: 'famima-boiled-eggs',
    name: 'ゆで卵(2個)',
    store: 'ファミリーマート',
    kcal: 142,
    proteinG: 12,
    fatG: 10,
    carbsG: 1,
    priceYen: 120,
  },
  {
    id: 'famima-protein-bar',
    name: 'プロテインバー',
    store: 'ファミリーマート',
    kcal: 156,
    proteinG: 15,
    fatG: 4,
    carbsG: 15,
    priceYen: 160,
  },
  {
    id: 'famima-miso-soup',
    name: '具だくさん味噌汁',
    store: 'ファミリーマート',
    kcal: 62,
    proteinG: 3,
    fatG: 2,
    carbsG: 8,
    priceYen: 90,
  },
];
