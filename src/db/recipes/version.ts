/**
 * 同梱レシピDBの版。
 *
 * `assets/db/recipes.sql` を差し替えたら、その `PRAGMA user_version` とこの数字を
 * 同じ値に上げる(src/db/schema.test.ts がずれを見張っている)。端末には
 * `recipes-<版>.db` として置き、版が上がると新しいファイルを展開して古い版を消す。
 */
export const RECIPES_DB_VERSION = 1;
