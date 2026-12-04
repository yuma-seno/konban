-- 同梱レシピDB(recipes.db)の元になる SQL。
--
-- `npm run db:recipes` がこれを実行して assets/db/recipes.db を作る。出来た .db は
-- コミットしない(.gitignore)。レシピを量産するパイプラインは後続 Issue で、
-- いまの中身は接続と差し替えの経路を通すための仮データ。
--
-- `PRAGMA user_version` は版。src/db/recipes/version.ts の RECIPES_DB_VERSION と
-- 同じ値にする(ずれは src/db/schema.test.ts が落とす)。
-- 列を変えるときは src/db/recipes/schema.ts も直す。
PRAGMA user_version = 1;

CREATE TABLE recipes (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  kcal INTEGER NOT NULL,
  protein_g INTEGER NOT NULL,
  fat_g INTEGER NOT NULL,
  carbs_g INTEGER NOT NULL
);

INSERT INTO recipes (id, name, kcal, protein_g, fat_g, carbs_g) VALUES
  ('chicken-breast-grilled', '鶏むね肉のグリル', 165, 31, 4, 0),
  ('brown-rice-150g', '玄米ごはん 150g', 228, 5, 2, 50);
