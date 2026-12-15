/**
 * 画面の e2e がページに埋め込むデータ。
 *
 * `e2e/start-to-home.test.ts` が同梱の `recipes.db` から作り、
 * `scripts/screen-e2e.ts` が HTML に書き、`scripts/e2e/entry.tsx` が読む。
 * 端末では `src/db/recipes/load.ts` が `recipes.db` を開いて同じ2つを作る。
 */
import type { EngineRecipe } from '../../src/solver/types';

export interface ScreenFixture {
  /** 献立を組むレシピのプール。 */
  recipes: EngineRecipe[];
  /** レシピの手順。Map は JSON にできないので対で渡し、ページが Map に戻す。 */
  steps: [string, string[]][];
  /** 端末の今日(`YYYY-MM-DD`)。献立はこの日から組む。 */
  today: string;
}
