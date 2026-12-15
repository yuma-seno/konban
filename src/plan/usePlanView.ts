/**
 * 献立画面のデータを読むフック(親 Issue §3.2・§3.3)。読み込みの本体は
 * `screenData.ts`(端末の DB を開かない純粋な読み口)にあり、ここは
 * 「端末のレシピDBを開く」「画面が戻るたびに読み直す」の2つを持つ。
 */
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { openAppData } from '../data';
import { openDatabases } from '../db';
import { loadEngineRecipes, loadRecipeSteps } from '../db/recipes/load';
import { loadPlanScreen, type PlanRecipeSource, type PlanScreenData } from './screenData';

export type { PlanScreenData } from './screenData';

export type PlanView =
  | { kind: 'loading' }
  | { kind: 'no-profile' }
  | { kind: 'failed'; message: string }
  | { kind: 'ready'; data: PlanScreenData };

/**
 * 画面に戻るたびに読み直す。申告と選び直しは保存してある献立を差し替えるので
 * (親 Issue §3.3)、1日詳細から月間俯瞰へ戻ったときに読み直さないと、申告したはずの
 * 日が前の献立のまま残る。読み直しの間は前のデータを出したままにする(申告のたびに
 * 画面が白くならない)。
 *
 * プロフィールがまだ無ければ `no-profile`(初期設定へ送る)。生成は初回だけで数十
 * ミリ秒かかるので、読み込み中は `loading` を返す。失敗は握りつぶさずに `failed` で
 * 返す(`PlanInputError` のメッセージはそのまま出せる)。
 */
export function usePlanView(): PlanView {
  const [view, setView] = useState<PlanView>({ kind: 'loading' });

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      load()
        .then(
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

/** 端末のレシピDBから、献立画面が引くレシピを読む。 */
async function loadRecipeSource(): Promise<PlanRecipeSource> {
  const { recipes } = await openDatabases();
  const [pool, steps] = await Promise.all([loadEngineRecipes(recipes), loadRecipeSteps(recipes)]);
  return { pool, steps };
}

async function load(): Promise<PlanScreenData | null> {
  const data = openAppData();
  return loadPlanScreen(data, await loadRecipeSource());
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
