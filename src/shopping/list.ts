/**
 * 買い物リスト抽出。選んだ日付範囲の献立から、食材を名前で重複集計する
 * (親 Issue §3.4)。
 *
 * 単位は g のまま出す。レシピの食材は g で持ち(`npm run db:validate` が 0.1g 刻みと
 * 正の値を保証する)、個・枚への換算に必要な「1個あたり何g」はデータに無い。表記ゆれの
 * 吸収も YAML 側の責務なので、ここは名前の完全一致で数える。
 */
import type { EngineRecipe } from '../solver/types';

/** 献立の1食。`MealSlot` をそのまま渡せる(`date` と `recipeId` だけを見る)。 */
export interface ShoppingMeal {
  date: string;
  /** 外食などレシピにない食事は null。集計に入れない。 */
  recipeId: string | null;
}

/** 集計する日付範囲。両端を含む(`YYYY-MM-DD`)。 */
export interface ShoppingRange {
  from: string;
  to: string;
}

export interface ShoppingListRequest {
  meals: readonly ShoppingMeal[];
  range: ShoppingRange;
  recipes: readonly EngineRecipe[];
}

/** 買う食材1品。 */
export interface ShoppingListItem {
  name: string;
  /** 範囲内の献立ぶんの合計(g)。食材の g に合わせて小数第1位まで。 */
  g: number;
}

/** 入力が前提を満たしていない。呼び出し側の直し方がメッセージに入る。 */
export class ShoppingInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ShoppingInputError';
  }
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function assertDate(date: string, label: string): void {
  if (!DATE_PATTERN.test(date)) {
    throw new ShoppingInputError(`${label} は YYYY-MM-DD で指定してください: ${date}`);
  }
}

/**
 * 範囲内の献立から、食材名 → 合計グラムの一覧を作る。
 *
 * 範囲は両端を含む。日付は `YYYY-MM-DD` の固定幅なので、文字列の比較がそのまま
 * 日付の前後になる(タイムゾーンを持ち込まない)。
 *
 * 境界の扱い:
 * - `from > to` の空の範囲は空の一覧を返す。カレンダーの選択が空でも呼べて、
 *   「買うものが無い」以上の意味は無い。
 * - 範囲内に食事が無い日は、何も足さずに飛ばす。
 * - `recipeId` が null の食事(外食)は食材を持たないので飛ばす。
 * - 範囲内の `recipeId` がレシピデータに無い場合は `ShoppingInputError`。献立と
 *   レシピDBが食い違ったまま黙って飛ばすと、買い忘れとして表に出る。範囲外の食事は
 *   そもそも集計の対象ではないので、この検査もしない。
 */
export function buildShoppingList(request: ShoppingListRequest): ShoppingListItem[] {
  const { meals, range, recipes } = request;
  assertDate(range.from, 'range.from');
  assertDate(range.to, 'range.to');
  if (range.from > range.to) return [];

  const byId = new Map(recipes.map((recipe) => [recipe.id, recipe]));
  const totals = new Map<string, number>();

  for (const meal of meals) {
    if (meal.date < range.from || meal.date > range.to) continue;
    if (meal.recipeId === null) continue;

    const recipe = byId.get(meal.recipeId);
    if (!recipe) {
      throw new ShoppingInputError(
        `献立のレシピ ${meal.recipeId} がレシピデータにありません(${meal.date})`,
      );
    }
    for (const ingredient of recipe.ingredients) {
      totals.set(ingredient.name, (totals.get(ingredient.name) ?? 0) + ingredient.g);
    }
  }

  return [...totals]
    // 食材の g は 0.1g 刻みなので、和もそのまま 0.1g 刻みで足りる。丸めるのは
    // 浮動小数の和(0.1 + 0.2)の誤差を表示に持ち込まないため。
    .map(([name, g]) => ({ name, g: Math.round(g * 10) / 10 }))
    // 量の多い食材から並べる。五十音順にしないのは、食材名の大半が漢字で、
    // 端末の照合順序(Hermes は Intl の照合が不完全)に頼らずに意味のある並びに
    // ならないため。同量は名前の符号位置順で決める(同じ入力なら同じ並び)。
    .sort((a, b) => b.g - a.g || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}
