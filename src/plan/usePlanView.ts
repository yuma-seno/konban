/**
 * 献立画面に渡すデータを1か所で読み込む(親 Issue §3.2・§3.3)。
 *
 * 月間俯瞰と1日詳細の両方がここを通るので、片方だけ古い献立や別のプロフィールを
 * 見ることがない。画面が欲しいのは「プロフィール・今日を含む献立・レシピの手順」で、
 * その組み立て(生成と保存)は `ensurePlanForDate` が持つ。
 */
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import type { AppData } from '../data/app';
import { loadActiveProfile, type StoredProfile } from '../data/profiles';
import type { StoredPlan } from '../data/plans';
import { openAppData } from '../data';
import { openDatabases } from '../db';
import { loadEngineRecipes, loadRecipeSteps } from '../db/recipes/load';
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

export type PlanView =
  | { kind: 'loading' }
  | { kind: 'no-profile' }
  | { kind: 'failed'; message: string }
  | { kind: 'ready'; data: PlanScreenData };

/**
 * 画面のデータを読む。プロフィールがまだ無ければ `no-profile`(初期設定へ送る)。
 *
 * 生成は初回だけで数十ミリ秒かかるので、読み込み中は `loading` を返す。失敗は
 * 握りつぶさずに `failed` で返す(`PlanInputError` のメッセージはそのまま出せる)。
 *
 * 画面に戻るたびに読み直す。申告と選び直しは保存してある献立を差し替えるので
 * (親 Issue §3.3)、1日詳細から月間俯瞰へ戻ったときに読み直さないと、申告したはずの
 * 日が前の献立のまま残る。読み直しの間は前のデータを出したままにする(申告のたびに
 * 画面が白くならない)。
 */
export function usePlanView(): PlanView {
  const [view, setView] = useState<PlanView>({ kind: 'loading' });

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      loadPlanScreen().then(
        (data) => {
          if (alive) setView(data ? { kind: 'ready', data } : { kind: 'no-profile' });
        },
        (error: unknown) => {
          if (alive) setView({ kind: 'failed', message: messageOf(error) });
        },
      );
      return () => {
        alive = false;
      };
    }, []),
  );

  return view;
}

/**
 * データ層から画面のデータを読む。プロフィールが無ければ null。
 *
 * レシピは同梱の `recipes.db`、献立とプロフィールはデータ層から読む。
 */
export async function loadPlanScreen(
  data: AppData = openAppData(),
  today: string = todayDate(),
): Promise<PlanScreenData | null> {
  const profile = await loadActiveProfile(data);
  if (!profile) return null;

  const { recipes } = await openDatabases();
  const pool = await loadEngineRecipes(recipes);
  const steps = await loadRecipeSteps(recipes);
  const { plan, warnings } = await ensurePlanForDate({ data, recipes: pool, profile, today });

  return {
    profile,
    plan,
    warnings,
    recipes: new Map(pool.map((recipe) => [recipe.id, recipe])),
    steps,
  };
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
