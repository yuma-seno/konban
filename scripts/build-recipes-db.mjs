// recipes/*.yaml(レシピDBの正)から assets/db/recipes.sql を作り、それを実行して
// アプリに同梱する assets/db/recipes.db を作る。出来た 2 つは生成物(.gitignore 済み)。
// レシピを直すときは YAML を直す。node:sqlite を使うので Node 22 以降が要る。
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { COMPOSITION_NUTRIENTS, nutrientsOfIngredients } from '../src/nutrition/composition.ts';
import { loadRecipes } from './validate-recipes.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

// 版は src/db/recipes/version.ts が正。ここは読むだけにして、数字を2か所で
// 管理しない。ずれは src/db/schema.test.ts が落とす。
const version = Number(
  (readFileSync(join(root, 'src/db/recipes/version.ts'), 'utf8').match(/RECIPES_DB_VERSION = (\d+)/) ?? [])[1],
);
if (!Number.isInteger(version)) {
  throw new Error('src/db/recipes/version.ts の RECIPES_DB_VERSION が読めません');
}

const { recipes, errors } = loadRecipes(join(root, 'recipes'));
if (errors.length > 0) {
  console.error(`レシピの検証に失敗しました(${errors.length} 件)`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

/**
 * レシピのビタミン・ミネラル(#135)。食材のグラムから食品群の代表値を積み上げる。
 * 食塩は `salt_g` が持つので、ここには入れない(二重に数えない)。
 */
function nutrientsJson(data) {
  const amounts = nutrientsOfIngredients(data.ingredients);
  const stored = {};
  for (const nutrient of COMPOSITION_NUTRIENTS) {
    // 小数第2位まで。µg の小さい値が 0 に丸まらない程度に残す。
    stored[nutrient] = Math.round(amounts[nutrient] * 100) / 100;
  }
  return JSON.stringify(stored);
}

/** SQL 文字列として安全な形にする。数値は YAML 検証で型を見ている。 */
function sqlValue(value) {
  if (value === null) return 'NULL';
  if (typeof value === 'number') return String(value);
  return `'${String(value).replace(/'/g, "''")}'`;
}

function emitSql(recipes, version) {
  const sorted = [...recipes].sort((a, b) => a.data.id.localeCompare(b.data.id));
  const lines = [
    '-- このファイルは生成物。レシピDBの正はリポジトリの recipes/*.yaml。',
    '-- 直すときは YAML を直して npm run db:recipes を走らせる。手では直さない。',
    '--',
    '-- `PRAGMA user_version` は版。src/db/recipes/version.ts の RECIPES_DB_VERSION と',
    '-- 同じ値(生成側が読み込む)。列を変えるときは src/db/recipes/schema.ts も直す。',
    `PRAGMA user_version = ${version};`,
    '',
    'CREATE TABLE recipes (',
    '  id TEXT PRIMARY KEY NOT NULL,',
    '  name TEXT NOT NULL,',
    '  kcal INTEGER NOT NULL,',
    '  protein_g REAL NOT NULL,',
    '  fat_g REAL NOT NULL,',
    '  carbs_g REAL NOT NULL,',
    '  meal_type TEXT NOT NULL,',
    '  prep_min INTEGER NOT NULL,',
    '  fiber_g REAL,',
    '  salt_g REAL,',
    '  tags TEXT NOT NULL,',
    '  nutrients TEXT NOT NULL',
    ');',
    '',
    'CREATE TABLE ingredients (',
    '  recipe_id TEXT NOT NULL REFERENCES recipes(id),',
    '  seq INTEGER NOT NULL,',
    '  name TEXT NOT NULL,',
    '  g REAL NOT NULL',
    ');',
    '',
    'CREATE TABLE steps (',
    '  recipe_id TEXT NOT NULL REFERENCES recipes(id),',
    '  seq INTEGER NOT NULL,',
    '  text TEXT NOT NULL',
    ');',
    '',
    'INSERT INTO recipes (id, name, kcal, protein_g, fat_g, carbs_g, meal_type, prep_min, fiber_g, salt_g, tags, nutrients) VALUES',
    sorted
      .map(({ data }) => {
        const optional = (key) => (data[key] === undefined ? 'NULL' : sqlValue(data[key]));
        return `  (${[
          sqlValue(data.id),
          sqlValue(data.name),
          sqlValue(data.kcal),
          sqlValue(data.proteinG),
          sqlValue(data.fatG),
          sqlValue(data.carbsG),
          sqlValue(data.mealType),
          sqlValue(data.prepMin),
          optional('fiberG'),
          optional('saltG'),
          sqlValue(JSON.stringify(data.tags)),
          sqlValue(nutrientsJson(data)),
        ].join(', ')})`;
      })
      .join(',\n'),
    ';',
    '',
    'INSERT INTO ingredients (recipe_id, seq, name, g) VALUES',
    sorted
      .flatMap(({ data }) =>
        data.ingredients.map((ingredient, index) =>
          `  (${[sqlValue(data.id), String(index + 1), sqlValue(ingredient.name), sqlValue(ingredient.g)].join(', ')})`,
        ),
      )
      .join(',\n'),
    ';',
    '',
    'INSERT INTO steps (recipe_id, seq, text) VALUES',
    sorted
      .flatMap(({ data }) =>
        data.steps.map((step, index) =>
          `  (${[sqlValue(data.id), String(index + 1), sqlValue(step)].join(', ')})`,
        ),
      )
      .join(',\n'),
    ';',
    '',
  ];
  return lines.join('\n');
}

const sql = emitSql(recipes, version);
const sqlPath = join(root, 'assets', 'db', 'recipes.sql');
const dbPath = join(root, 'assets', 'db', 'recipes.db');

mkdirSync(dirname(sqlPath), { recursive: true });
writeFileSync(sqlPath, sql);
rmSync(dbPath, { force: true });

const db = new DatabaseSync(dbPath);
try {
  db.exec(sql);
} finally {
  db.close();
}

console.log(`built ${dbPath} from ${recipes.length} recipes (version ${version})`);
