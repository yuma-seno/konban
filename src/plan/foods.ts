/**
 * 申告シートの検索に出す食べものの表(親 Issue #130 の申告シート)。
 *
 * 献立に無いものを食べたとき、利用者は名前で検索して「いちばん近いもの」を選ぶ。
 * 全品を用意することはできないので、よくある外食・中食・間食だけを置き、選ばれた
 * ものの栄養で申告する。値は各社の表示や一般的な1食ぶんの**概算**で、確定ではない
 * (レシピの栄養値と同じ扱い。人のレビュー待ち)。
 *
 * カテゴリを持つのは検索の埋め草のため。名前が当たった品のほかに、同じカテゴリの
 * 近い品を並べる(`searchFoods`)。「ラーメン」と打った人の候補に餃子とチャーハンが
 * 出るのは、その並びが「だいたいで足りる」申告の助けになるから。
 */
import type { NutritionTargets } from '../solver/types';

/** 検索の埋め草に使う分類。 */
export type FoodCategory = '中華' | '和食' | '洋食' | '軽食';

/** 表の1品。 */
export interface Food {
  /** 画面と献立に出す名前。 */
  name: string;
  /** 検索用の読み(ひらがな)。「らーめん」でも当たるようにする。 */
  reading: string;
  category: FoodCategory;
  /** 1食ぶんの概算。 */
  nutrition: NutritionTargets;
}

export const FOODS: readonly Food[] = [
  {
    name: 'ラーメン（醤油）',
    reading: 'らーめんしょうゆ',
    category: '中華',
    nutrition: { kcal: 500, proteinG: 20, fatG: 15, carbsG: 68 },
  },
  {
    name: 'ラーメン（豚骨）',
    reading: 'らーめんとんこつ',
    category: '中華',
    nutrition: { kcal: 570, proteinG: 24, fatG: 22, carbsG: 68 },
  },
  {
    name: '餃子',
    reading: 'ぎょうざ',
    category: '中華',
    nutrition: { kcal: 300, proteinG: 12, fatG: 14, carbsG: 30 },
  },
  {
    name: 'チャーハン',
    reading: 'ちゃーはん',
    category: '中華',
    nutrition: { kcal: 700, proteinG: 18, fatG: 24, carbsG: 95 },
  },
  {
    name: '牛丼',
    reading: 'ぎゅうどん',
    category: '和食',
    nutrition: { kcal: 650, proteinG: 22, fatG: 20, carbsG: 95 },
  },
  {
    name: 'カレーライス',
    reading: 'かれーらいす',
    category: '和食',
    nutrition: { kcal: 700, proteinG: 18, fatG: 25, carbsG: 100 },
  },
  {
    name: '天ぷらそば',
    reading: 'てんぷらそば',
    category: '和食',
    nutrition: { kcal: 480, proteinG: 18, fatG: 16, carbsG: 65 },
  },
  {
    name: 'おにぎり（鮭）',
    reading: 'おにぎりさけ',
    category: '和食',
    nutrition: { kcal: 175, proteinG: 5, fatG: 2, carbsG: 34 },
  },
  {
    name: 'ハンバーガー',
    reading: 'はんばーがー',
    category: '洋食',
    nutrition: { kcal: 550, proteinG: 25, fatG: 30, carbsG: 45 },
  },
  {
    name: 'ピザ（2切れ）',
    reading: 'ぴざ',
    category: '洋食',
    nutrition: { kcal: 600, proteinG: 26, fatG: 28, carbsG: 60 },
  },
  {
    name: 'パスタ（ミートソース）',
    reading: 'ぱすたみーとそーす',
    category: '洋食',
    nutrition: { kcal: 620, proteinG: 20, fatG: 20, carbsG: 90 },
  },
  {
    name: 'サンドイッチ',
    reading: 'さんどいっち',
    category: '洋食',
    nutrition: { kcal: 400, proteinG: 16, fatG: 18, carbsG: 42 },
  },
  {
    name: 'ゆで卵とアーモンド',
    reading: 'ゆでたまとあーもんど',
    category: '軽食',
    nutrition: { kcal: 120, proteinG: 6, fatG: 8, carbsG: 4 },
  },
  {
    name: 'サラダチキン',
    reading: 'さらだちきん',
    category: '軽食',
    nutrition: { kcal: 110, proteinG: 23, fatG: 2, carbsG: 1 },
  },
  {
    name: 'ヨーグルト',
    reading: 'よーぐると',
    category: '軽食',
    nutrition: { kcal: 60, proteinG: 4, fatG: 3, carbsG: 12 },
  },
  {
    name: 'バナナ',
    reading: 'ばなな',
    category: '軽食',
    nutrition: { kcal: 90, proteinG: 1, fatG: 0, carbsG: 22 },
  },
  {
    name: 'プロテインバー',
    reading: 'ぷろていんばー',
    category: '軽食',
    nutrition: { kcal: 200, proteinG: 15, fatG: 4, carbsG: 15 },
  },
];

/** 検索結果に並べる品数の上限。シートの一覧が3行で収まる。 */
export const SEARCH_LIMIT = 3;

/**
 * 検索語に近い順に品を返す。当たらなければ空。
 *
 * 並びは「名前が完全一致 → 名前が前方一致 → 名前を含む → 読みを含む」で、同点は表の
 * 並び。当たった品が上限に満たないときは、先頭の品と同じカテゴリから表の並びで足す。
 * 埋め草まで名前で絞ると「ラーメン」の候補が2品で終わり、餃子やチャーハンを選びたい
 * 人が検索語を打ち直すことになる。
 */
export function searchFoods(query: string, limit: number = SEARCH_LIMIT): Food[] {
  const needle = query.trim();
  if (needle === '') return [];
  const reading = toHiragana(needle);

  const matched = FOODS.map((food) => ({ food, rank: rankOf(food, needle, reading) }))
    .filter((entry): entry is { food: Food; rank: number } => entry.rank !== null)
    .sort((a, b) => a.rank - b.rank);

  const picked = matched.slice(0, limit).map((entry) => entry.food);
  const [first] = picked;
  if (first === undefined) return [];

  for (const food of FOODS) {
    if (picked.length >= limit) break;
    if (food.category !== first.category || picked.includes(food)) continue;
    picked.push(food);
  }
  return picked;
}

function rankOf(food: Food, needle: string, reading: string): number | null {
  if (food.name === needle) return 0;
  if (food.name.startsWith(needle)) return 1;
  if (food.name.includes(needle)) return 2;
  if (food.reading.includes(reading)) return 3;
  return null;
}

/** カタカナをひらがなに寄せる。読みはひらがなで持っているので、打った字を合わせる。 */
function toHiragana(text: string): string {
  return text.replace(/[\u30a1-\u30f6]/g, (char) =>
    String.fromCharCode(char.charCodeAt(0) - 0x60),
  );
}
