/**
 * 同梱レシピDBの版。
 *
 * `recipes/*.yaml`(正)の内容を変えたら、その `PRAGMA user_version` とこの数字を
 * 同じ値に上げる(src/db/schema.test.ts がずれを見張っている)。生成側
 * (scripts/build-recipes-db.mjs)はこの数字を読むので、手で書くのはここだけ。
 * 端末には `recipes-<版>.db` として置き、版が上がると新しいファイルを展開して
 * 古い版を消す。
 */
export const RECIPES_DB_VERSION = 2;
