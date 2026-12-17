/**
 * 売り場と常備品のマスタ(親 Issue §3.4)。
 *
 * レシピの食材は名前と g しか持たない。どこに売っているか、味を決める調味料か、
 * 買う量をどこまで丸めてよいか、買ってから何日もつかは食材そのものの性質で、レシピごとに
 * 変わるものではない。同じ「しょうゆ」はどのレシピでも同じ答えになるので、名前を鍵に
 * したこの1枚に置く。レシピYAMLに持たせると、同じ食材の情報がレシピの数だけ散らばり、
 * 直すときに全部を直すことになる。
 *
 * ここに無い名前は「その他」に落ちる。落ちても買い物リストは壊れないが、売り場が
 * 分からないまま並ぶので、`src/pantry/master.test.ts` がレシピの食材を全部突き合わせる。
 */

/** 売り場。買い物リストとパントリーはこの順に並べる。調味料を最後にするのは畳むため。 */
export const AISLES = ['野菜', '肉・魚', '乳製品・卵', '主食・乾物', 'その他', '調味料'] as const;
export type Aisle = (typeof AISLES)[number];

/** 味を決める調味料の丸め幅。味が変わると献立が崩れるので、量をほとんど動かさない。 */
export const MARGIN_CONDIMENT = 0.05;

/** それ以外の食材の丸め幅。少し多く買っても余るだけなので、買い足しを減らすほうを取る。 */
export const MARGIN_MINOR = 0.5;

/** 食材1品について、店と買い方の側から決まること。 */
export interface IngredientInfo {
  readonly aisle: Aisle;
  /** 味を決める調味料。畳んで1行にし、量ではなく「ある／切れた」で管理する。 */
  readonly condiment: boolean;
  /** 常備品。買ったその日から残量で管理する。 */
  readonly staple: boolean;
  /** 買う量を丸めてよい幅(必要な量に対する比)。 */
  readonly margin: number;
  /** 買ってから使い切るまでの日数。パントリーに戻すときの消費期限になる。 */
  readonly shelfLifeDays: number;
  /** 買い物リストに出すか。水のように買わないものは false。 */
  readonly buyable: boolean;
}

/**
 * 基本の調味料。最初から「ある」にしておき(`seedBasicCondiments`)、買ったときの量を
 * `packageG` に持つ。レシピが使う調味料のうち、どの家にもあるものだけを並べる。
 */
export const PANTRY_STAPLES: readonly { readonly name: string; readonly packageG: number }[] = [
  { name: '塩', packageG: 500 },
  { name: '砂糖', packageG: 500 },
  { name: 'しょうゆ', packageG: 500 },
  { name: '味噌', packageG: 500 },
  { name: 'みりん', packageG: 500 },
  { name: '酢', packageG: 500 },
  { name: '酒', packageG: 500 },
  { name: 'サラダ油', packageG: 900 },
  { name: 'ごま油', packageG: 100 },
  { name: 'こしょう', packageG: 50 },
  { name: '塩こしょう', packageG: 100 },
  { name: '顆粒だし', packageG: 100 },
];

const VEGETABLES = [
  'トマト',
  '玉ねぎ',
  'レタス',
  'にんじん',
  'キャベツ',
  'ねぎ',
  'きゅうり',
  '白菜',
  'ピーマン',
  'ブロッコリー',
  'もやし',
  'ほうれん草',
  'じゃがいも',
  'しめじ',
  '小松菜',
  '大葉',
  'アボカド',
  'にら',
  'なす',
  'とうもろこし',
  'さつまいも',
  'りんご',
  'バナナ',
  '梅干し',
] as const;

const MEAT_AND_FISH = [
  '豚こま切れ肉',
  '豚ロース薄切り肉',
  '豚バラ薄切り肉',
  '豚ひき肉',
  '鶏もも肉',
  '鶏むね肉',
  '鶏ささみ',
  '鶏ひき肉',
  '牛こま切れ肉',
  '牛豚合挽肉',
  'ベーコン',
  '生鮭',
  '鮭',
  'さば',
] as const;

const DAIRY_AND_EGG = ['卵', '牛乳', '粉チーズ', 'スライスチーズ', '無糖ヨーグルト', 'バター'] as const;

const DRY_GOODS = [
  '白米',
  '玄米ごはん',
  '食パン',
  '乾パスタ',
  'ゆでうどん',
  'ゆで中華麺',
  'オートミール',
  'グラノーラ',
  'ホットケーキミックス',
  '切り餅',
  'きなこ',
  'こしあん',
  '焼きのり',
  '青のり',
  'わかめ(乾燥)',
  '白ごま',
  'ツナ缶(水煮)',
  '納豆',
  '絹ごし豆腐',
  '木綿豆腐',
  'ミックスナッツ',
  '片栗粉',
  '小麦粉',
  'パン粉',
  'カレールー',
  'しらたき',
  // 買わないもの。レシピには入るが、買い物リストに出す意味が無い。
  '水',
] as const;

const CONDIMENTS = [
  'しょうゆ',
  'サラダ油',
  '塩こしょう',
  'みりん',
  '砂糖',
  '味噌',
  '顆粒だし',
  'オリーブオイル',
  '塩',
  '酢',
  'こしょう',
  'ポン酢',
  'ウスターソース',
  '中濃ソース',
  '酒',
  'ごま油',
  'ケチャップ',
  'マヨネーズ',
  '豆板醤',
  '鶏ガラスープの素',
  'はちみつ',
  'にんにく(チューブ)',
  'しょうが(チューブ)',
] as const;

/** 買ってから使い切るまでの日数の、売り場ごとの目安。 */
const SHELF_LIFE_DAYS: Record<Aisle, number> = {
  野菜: 7,
  '肉・魚': 3,
  '乳製品・卵': 7,
  '主食・乾物': 30,
  その他: 7,
  調味料: 180,
};

/** 売り場の目安より早く・遅く傷むもの。値は日数。 */
const SHELF_LIFE_OVERRIDES: Record<string, number> = {
  卵: 14,
  牛乳: 7,
  絹ごし豆腐: 3,
  木綿豆腐: 3,
  納豆: 5,
  食パン: 5,
  切り餅: 90,
  白米: 365,
  乾パスタ: 365,
};

const STAPLE_NAMES = new Set(PANTRY_STAPLES.map((staple) => staple.name));

function buildTable(): Map<string, IngredientInfo> {
  const table = new Map<string, IngredientInfo>();

  const add = (names: readonly string[], aisle: Aisle) => {
    for (const name of names) {
      const condiment = aisle === '調味料';
      table.set(name, {
        aisle,
        condiment,
        staple: STAPLE_NAMES.has(name),
        margin: condiment ? MARGIN_CONDIMENT : MARGIN_MINOR,
        shelfLifeDays: SHELF_LIFE_OVERRIDES[name] ?? SHELF_LIFE_DAYS[aisle],
        buyable: name !== '水',
      });
    }
  };

  add(VEGETABLES, '野菜');
  add(MEAT_AND_FISH, '肉・魚');
  add(DAIRY_AND_EGG, '乳製品・卵');
  add(DRY_GOODS, '主食・乾物');
  add(CONDIMENTS, '調味料');
  return table;
}

const TABLE = buildTable();

/** 表に無い食材。売り場だけ分からないので、ほかは既定の扱いにする。 */
const UNKNOWN: IngredientInfo = {
  aisle: 'その他',
  condiment: false,
  staple: false,
  margin: MARGIN_MINOR,
  shelfLifeDays: SHELF_LIFE_DAYS['その他'],
  buyable: true,
};

/** 食材1品の情報。表に無ければ「その他」として扱う。 */
export function ingredientInfo(name: string): IngredientInfo {
  return TABLE.get(name) ?? UNKNOWN;
}

/** マスタにある食材の名前。「食材を追加」の検索はここから探す。 */
export const INGREDIENT_NAMES: readonly string[] = [...TABLE.keys()].filter(
  (name) => TABLE.get(name)?.buyable,
);

/** 検索語を含む食材(前方一致を先に)。空の検索語は何も返さない。 */
export function searchIngredients(query: string): string[] {
  const q = query.trim();
  if (q === '') return [];
  const hits = INGREDIENT_NAMES.filter((name) => name.includes(q));
  return [...hits.filter((n) => n.startsWith(q)), ...hits.filter((n) => !n.startsWith(q))];
}
