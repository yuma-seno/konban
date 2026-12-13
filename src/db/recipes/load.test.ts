import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

import { describe, expect, it } from 'vitest';

import type { EngineRecipe } from '../../solver/types';
import { nodeRecipesDb } from '../testing';
import { loadEngineRecipes, loadRecipeSteps, loadTags } from './load';

/** アプリに焼きこむ DB そのもの。`pretest` の `npm run db:recipes` が作る。 */
const BUNDLED_DB = new URL('../../../assets/db/recipes.db', import.meta.url).pathname;

const recipesSql = readFileSync(new URL('../../../assets/db/recipes.sql', import.meta.url), 'utf8');

/** 同梱 DB をそのまま読む(端末と同じく読み取り専用)。 */
function openBundledDb() {
  const sqlite = new DatabaseSync(BUNDLED_DB, { readOnly: true });
  return { db: nodeRecipesDb(sqlite), sqlite };
}

/**
 * 中身を作り分けられる小さなレシピDB。生成 SQL で表だけ作り、行はテストが入れる。
 * 同梱 DB では作れない形(任意の栄養素が無い、seq の順が挿入順と違う)を確かめるため。
 */
function openFixtureDb() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(recipesSql);
  // 生成 SQL は同梱のレシピまで INSERT している。表だけ残して、行はテストが入れる。
  sqlite.exec('DELETE FROM ingredients; DELETE FROM steps; DELETE FROM recipes;');
  return { db: nodeRecipesDb(sqlite), sqlite };
}

function insertRecipe(
  sqlite: DatabaseSync,
  recipe: {
    id: string;
    mealType: string;
    fiberG?: number;
    saltG?: number;
    tags: string[];
    nutrients?: Record<string, number>;
    ingredients: { name: string; g: number }[];
  },
): void {
  sqlite
    .prepare(
      `INSERT INTO recipes (id, name, kcal, protein_g, fat_g, carbs_g, meal_type, prep_min, fiber_g, salt_g, tags, nutrients)
       VALUES (?, ?, 500, 20, 10, 60, ?, 10, ?, ?, ?, ?)`,
    )
    .run(
      recipe.id,
      `レシピ ${recipe.id}`,
      recipe.mealType,
      recipe.fiberG ?? null,
      recipe.saltG ?? null,
      JSON.stringify(recipe.tags),
      JSON.stringify(recipe.nutrients ?? {}),
    );
  recipe.ingredients.forEach((ingredient, index) => {
    sqlite
      .prepare('INSERT INTO ingredients (recipe_id, seq, name, g) VALUES (?, ?, ?, ?)')
      .run(recipe.id, index + 1, ingredient.name, ingredient.g);
  });
}

function byId(recipes: EngineRecipe[], id: string): EngineRecipe {
  const recipe = recipes.find((candidate) => candidate.id === id);
  if (!recipe) {
    throw new Error(`レシピ ${id} がありません`);
  }
  return recipe;
}

describe('loadEngineRecipes', () => {
  it('同梱DBのレシピを全部、食材つきで返す', async () => {
    const { db, sqlite } = openBundledDb();

    const recipes = await loadEngineRecipes(db);

    // 生成物のレシピと件数が合い、ID が重複していない(食材の結合で増えていない)。
    const counted = sqlite.prepare('SELECT count(*) AS n FROM recipes').get();
    expect(recipes).toHaveLength(Number(counted?.n));
    expect(new Set(recipes.map((recipe) => recipe.id)).size).toBe(recipes.length);
    for (const recipe of recipes) {
      expect(recipe.ingredients.length).toBeGreaterThan(0);
      expect(recipe.tags.length).toBeGreaterThan(0);
    }
  });

  it('YAML の値をそのまま返す(タグはパース、食材は seq 順)', async () => {
    const { db } = openBundledDb();

    const omurice = byId(await loadEngineRecipes(db), 'omurice');

    // 正は recipes/omurice.yaml。
    expect(omurice).toMatchObject({
      name: 'オムライス',
      mealType: 'dinner',
      prepMin: 30,
      kcal: 558,
      proteinG: 24.2,
      fatG: 13.9,
      carbsG: 83.9,
      fiberG: 2,
      saltG: 2.2,
      tags: ['鶏肉', '卵', '洋食'],
    });
    expect(omurice.ingredients).toEqual([
      { name: '白米', g: 200 },
      { name: '鶏ひき肉', g: 50 },
      { name: '玉ねぎ', g: 30 },
      { name: '卵', g: 60 },
      { name: 'ケチャップ', g: 20 },
      { name: '牛乳', g: 10 },
      { name: 'サラダ油', g: 5 },
    ]);
  });

  it('ビタミン・ミネラルは食材から計算され、食塩は saltG から入る(#135)', async () => {
    const { db } = openBundledDb();

    const omurice = byId(await loadEngineRecipes(db), 'omurice');

    // 白米・鶏ひき肉・玉ねぎ・卵・牛乳が入っているので、カルシウムもビタミンB12も 0 ではない。
    expect(omurice.nutrients?.calcium).toBeGreaterThan(20);
    expect(omurice.nutrients?.vitaminB12).toBeGreaterThan(0.5);
    // 食塩は栄養素の JSON ではなく YAML の saltG が正。
    expect(omurice.nutrients?.salt).toBeCloseTo(2.2);
  });

  it('栄養素の JSON が空でも、食塩と 0 だけの形で返す(欠測で画面が壊れない)', async () => {
    const { db, sqlite } = openFixtureDb();
    insertRecipe(sqlite, {
      id: 'no-nutrients',
      mealType: 'lunch',
      saltG: 1.5,
      tags: ['和食'],
      ingredients: [{ name: '白米', g: 150 }],
    });

    const [recipe] = await loadEngineRecipes(db);

    expect(recipe?.nutrients?.salt).toBeCloseTo(1.5);
    expect(recipe?.nutrients?.vitaminA).toBe(0);
    expect(Object.keys(recipe?.nutrients ?? {})).toHaveLength(21);
  });

  it('任意の栄養素が無いレシピは null で返す', async () => {
    const { db, sqlite } = openFixtureDb();
    insertRecipe(sqlite, {
      id: 'no-fiber',
      mealType: 'lunch',
      tags: ['和食'],
      ingredients: [{ name: '白米', g: 150 }],
    });

    const [recipe] = await loadEngineRecipes(db);

    expect(recipe?.fiberG).toBeNull();
    expect(recipe?.saltG).toBeNull();
  });

  it('食材はレシピごとに seq 順、レシピは ID 順に返す', async () => {
    const { db, sqlite } = openFixtureDb();
    insertRecipe(sqlite, {
      id: 'b-dinner',
      mealType: 'dinner',
      tags: ['和食'],
      ingredients: [
        { name: '鶏肉', g: 100 },
        { name: '玉ねぎ', g: 50 },
      ],
    });
    insertRecipe(sqlite, {
      id: 'a-lunch',
      mealType: 'lunch',
      tags: ['和食'],
      ingredients: [
        { name: '卵', g: 60 },
        { name: '白米', g: 150 },
      ],
    });

    const recipes = await loadEngineRecipes(db);

    expect(recipes.map((recipe) => recipe.id)).toEqual(['a-lunch', 'b-dinner']);
    expect(recipes.map((recipe) => recipe.ingredients.map((item) => item.name))).toEqual([
      ['卵', '白米'],
      ['鶏肉', '玉ねぎ'],
    ]);
  });
});

describe('loadRecipeSteps', () => {
  it('同梱DBの手順をレシピIDごとに返す', async () => {
    const { db } = openBundledDb();

    const steps = await loadRecipeSteps(db);

    // 正は recipes/omurice.yaml。
    expect(steps.get('omurice')).toEqual([
      '玉ねぎと鶏ひき肉を炒め、ケチャップの半量を加える。',
      'ごはんを加えて炒め、チキンライスを作る。',
      '卵と牛乳を溶いて薄焼き卵を焼き、チキンライスを包む。',
      '残りのケチャップをかける。',
    ]);
    // 手順の無いレシピは作らない(検証が落とす)ので、どのレシピにも手順がある。
    for (const recipe of await loadEngineRecipes(db)) {
      expect(steps.get(recipe.id)?.length, recipe.id).toBeGreaterThan(0);
    }
  });

  it('手順は seq 順、関係ないレシピの手順は混ざらない', async () => {
    const { db, sqlite } = openFixtureDb();
    insertRecipe(sqlite, {
      id: 'b-dinner',
      mealType: 'dinner',
      tags: ['和食'],
      ingredients: [{ name: '鶏肉', g: 100 }],
    });
    const insertStep = sqlite.prepare('INSERT INTO steps (recipe_id, seq, text) VALUES (?, ?, ?)');
    insertStep.run('b-dinner', 2, '盛りつける。');
    insertStep.run('b-dinner', 1, '炒める。');

    const steps = await loadRecipeSteps(db);

    expect(steps.get('b-dinner')).toEqual(['炒める。', '盛りつける。']);
    expect(steps.has('a-lunch')).toBe(false);
  });
});

describe('loadTags', () => {
  it('同梱DBのタグを重複なしで返す', async () => {
    const { db } = openBundledDb();

    const tags = await loadTags(db);

    expect(tags).toEqual([...tags].sort());
    expect(new Set(tags).size).toBe(tags.length);
    // 複数のレシピにまたがるタグも1回だけ。omurice の '洋食' など。
    expect(tags).toEqual(expect.arrayContaining(['鶏肉', '卵', '洋食']));
  });

  it('並びの違う同じタグは1つに畳む', async () => {
    const { db, sqlite } = openFixtureDb();
    insertRecipe(sqlite, {
      id: 'a-lunch',
      mealType: 'lunch',
      tags: ['和食', '鶏肉'],
      ingredients: [{ name: '白米', g: 150 }],
    });
    insertRecipe(sqlite, {
      id: 'b-dinner',
      mealType: 'dinner',
      tags: ['鶏肉', '和食', '卵'],
      ingredients: [{ name: '鶏肉', g: 100 }],
    });

    const tags = await loadTags(db);

    expect(tags).toHaveLength(3);
    expect(tags).toEqual(expect.arrayContaining(['和食', '鶏肉', '卵']));
  });
});
