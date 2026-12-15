/**
 * 献立画面に渡すデータを1か所で読み込む(親 Issue §3.2・§3.3)。
 *
 * 月間俯瞰と1日詳細の両方がここを通るので、片方だけ古い献立や別のプロフィールを
 * 見ることがない。画面が欲しいのは「プロフィール・今日を含む献立・レシピの手順」で、
 * その組み立て(生成と保存)は `ensurePlanForDate` が持つ。
 *
 * 端末のレシピDBを開くのは `usePlanView` の `loadRecipeSource` で、この関数は開いた
 * レシピを受け取るだけにしてある。だから端末の DB が無いところ(ブラウザ)でも同じ道を
 * 通せて、画面の e2e(`e2e/start-to-home.test.ts`)はここを実際に呼んで確かめる。
 */
import type { AppData } from '../data/app';
import { loadActiveProfile, type StoredProfile } from '../data/profiles';
import type { StoredPlan } from '../data/plans';
import type { EngineRecipe } from '../solver/types';
import { ensurePlanForDate, todayDate } from './ensure';

/** 献立画面が必要とするデータ一式。 */
export interface PlanScreenData {
  profile: StoredProfile;
  /** 今日を含む献立。無ければこの読み込みで組んで保存したもの。 */
  plan: StoredPlan;
  /** いま組んだときの注意書き。保存済みを開いたときは空。 */
  warnings: string[];
  /** 1日詳細の調理時間を引くためのレシピ。 */
  recipes: ReadonlyMap<string, EngineRecipe>;
  /** 1日詳細の手順。 */
  steps: ReadonlyMap<string, string[]>;
}

/**
 * 献立画面が引くレシピ。`recipes.db` の読み口(`src/db/recipes/load.ts`)が返す2つを、
 * 開いた側がそのまま渡す。
 */
export interface PlanRecipeSource {
  /** 献立を組むレシピプール。 */
  pool: readonly EngineRecipe[];
  /** レシピの手順。 */
  steps: ReadonlyMap<string, string[]>;
}

/**
 * データ層から画面のデータを読む。プロフィールが無ければ null。
 *
 * レシピは呼ぶ側が渡す(端末では同梱の `recipes.db` から読んだもの)。献立とプロフィールは
 * データ層から読む。
 */
export async function loadPlanScreen(
  data: AppData,
  recipes: PlanRecipeSource,
  today: string = todayDate(),
): Promise<PlanScreenData | null> {
  const profile = await loadActiveProfile(data);
  if (!profile) return null;

  const { plan, warnings } = await ensurePlanForDate({
    data,
    recipes: recipes.pool,
    profile,
    today,
  });

  return {
    profile,
    plan,
    warnings,
    recipes: new Map(recipes.pool.map((recipe) => [recipe.id, recipe])),
    steps: recipes.steps,
  };
}
