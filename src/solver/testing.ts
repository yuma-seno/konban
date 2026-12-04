import { DatabaseSync } from 'node:sqlite';

import type { EngineRecipe, RecipeIngredient } from './types';

/**
 * テスト用に `assets/db/recipes.db` を読む。
 *
 * エンジンは「recipes.db から読んだのと同じ形」の配列を受け取る約束なので、テストも
 * アプリと同じ経路(生成した DB)から読む。DB は `npm run db:recipes`(= `npm test` の
 * pretest)が `recipes/*.yaml` から作る。
 */
export function loadRecipePool(
  path: string = new URL('../../assets/db/recipes.db', import.meta.url).pathname,
): EngineRecipe[] {
  const db = new DatabaseSync(path);
  try {
    const ingredients = new Map<string, RecipeIngredient[]>();
    const ingredientRows = db
      .prepare('SELECT recipe_id, name, g FROM ingredients ORDER BY recipe_id, seq')
      .all();
    for (const row of ingredientRows) {
      const recipeId = String(row.recipe_id);
      const list = ingredients.get(recipeId) ?? [];
      list.push({ name: String(row.name), g: Number(row.g) });
      ingredients.set(recipeId, list);
    }

    return db
      .prepare(
        `SELECT id, name, meal_type, kcal, protein_g, fat_g, carbs_g, prep_min, fiber_g, salt_g, tags
           FROM recipes ORDER BY id`,
      )
      .all()
      .map((row) => ({
        id: String(row.id),
        name: String(row.name),
        mealType: String(row.meal_type),
        kcal: Number(row.kcal),
        proteinG: Number(row.protein_g),
        fatG: Number(row.fat_g),
        carbsG: Number(row.carbs_g),
        prepMin: Number(row.prep_min),
        fiberG: row.fiber_g === null ? null : Number(row.fiber_g),
        saltG: row.salt_g === null ? null : Number(row.salt_g),
        tags: JSON.parse(String(row.tags)) as string[],
        ingredients: ingredients.get(String(row.id)) ?? [],
      }));
  } finally {
    db.close();
  }
}
