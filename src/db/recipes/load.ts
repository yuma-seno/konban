/**
 * `recipes.db` から、画面とエンジンが使う形に読む。
 *
 * レシピは `EngineRecipe`(献立生成の入力)と同じ形で返す。生成はエンジン、表示は
 * この形、と決めておくと、画面ごとに DB の行を組み立て直さずに済む。
 *
 * `ingredients` はレシピ1行に畳んで seq 順の配列に、`tags` は JSON 配列の文字列を
 * パースして返す。どちらも副表・文字列のままでは画面が扱えない。
 */
import { asc, eq } from 'drizzle-orm';

import { fillAmounts } from '../../nutrition/nutrients';
import type { EngineRecipe, RecipeIngredient } from '../../solver/types';
import type { RecipesDatabase } from './driver';
import { ingredients, recipes, steps } from './schema';

/** 組み立て中のレシピ。`ingredients` を push で足すので、読み取り専用を外す。 */
type LoadedRecipe = EngineRecipe & { ingredients: RecipeIngredient[] };

/**
 * レシピの一覧。ID 順。
 *
 * 順序を固定するのは、同じ DB からはいつも同じ並びが返るようにするため(画面の
 * 一覧も、エンジンに渡すプールも同じ並びで見える)。
 */
export async function loadEngineRecipes(db: RecipesDatabase): Promise<EngineRecipe[]> {
  const rows = await db
    .select({
      id: recipes.id,
      name: recipes.name,
      mealType: recipes.mealType,
      kcal: recipes.kcal,
      proteinG: recipes.proteinG,
      fatG: recipes.fatG,
      carbsG: recipes.carbsG,
      prepMin: recipes.prepMin,
      fiberG: recipes.fiberG,
      saltG: recipes.saltG,
      tags: recipes.tags,
      nutrients: recipes.nutrients,
      ingredientName: ingredients.name,
      ingredientG: ingredients.g,
    })
    .from(recipes)
    .leftJoin(ingredients, eq(ingredients.recipeId, recipes.id))
    .orderBy(asc(recipes.id), asc(ingredients.seq));

  const byId = new Map<string, LoadedRecipe>();
  for (const row of rows) {
    let recipe = byId.get(row.id);
    if (!recipe) {
      recipe = {
        id: row.id,
        name: row.name,
        mealType: row.mealType,
        kcal: row.kcal,
        proteinG: row.proteinG,
        fatG: row.fatG,
        carbsG: row.carbsG,
        prepMin: row.prepMin,
        fiberG: row.fiberG,
        saltG: row.saltG,
        tags: parseTags(row.tags),
        nutrients: withSalt(row.nutrients, row.saltG),
        ingredients: [],
      };
      byId.set(row.id, recipe);
    }
    if (row.ingredientName !== null && row.ingredientG !== null) {
      recipe.ingredients.push({ name: row.ingredientName, g: row.ingredientG });
    }
  }
  return [...byId.values()];
}

/**
 * レシピIDごとの手順。`seq` の順の配列。
 *
 * 1日の詳細は3食ぶんの手順を並べるので、1件ずつ引かずにまとめて読む。
 */
export async function loadRecipeSteps(db: RecipesDatabase): Promise<Map<string, string[]>> {
  const rows = await db
    .select({ recipeId: steps.recipeId, text: steps.text })
    .from(steps)
    .orderBy(asc(steps.recipeId), asc(steps.seq));

  const byRecipe = new Map<string, string[]>();
  for (const row of rows) {
    const texts = byRecipe.get(row.recipeId);
    if (texts) {
      texts.push(row.text);
    } else {
      byRecipe.set(row.recipeId, [row.text]);
    }
  }
  return byRecipe;
}

/**
 * レシピが持つタグの一覧(重複なし)。
 *
 * タグはレシピ1行に JSON 配列で入っているので、SQL の `DISTINCT` では
 * `["鶏肉","洋食"]` と `["洋食","鶏肉"]` が別物になる。ここで畳む。
 * 並びはコード順で、端末の言語設定に依らず同じになる。
 */
export async function loadTags(db: RecipesDatabase): Promise<string[]> {
  const rows = await db.select({ tags: recipes.tags }).from(recipes);
  return [...new Set(rows.flatMap((row) => parseTags(row.tags)))].sort();
}

/**
 * ビタミン・ミネラルに、レシピの食塩相当量を足して全項目の形にする。
 *
 * 食塩はレシピの `salt_g` が正で、生成側は栄養素の JSON に入れていない(二重に
 * 数えないため)。画面は食塩も他のミネラルと同じ表に並べるので、読むときに1か所で
 * 合流させる。
 */
function withSalt(
  nutrients: Partial<Record<string, number>>,
  saltG: number | null,
): EngineRecipe['nutrients'] {
  return fillAmounts({ ...nutrients, salt: saltG ?? 0 });
}

/** `tags` 列は YAML の検証を通した配列を JSON にしたもの。 */
function parseTags(json: string): string[] {
  return JSON.parse(json) as string[];
}
