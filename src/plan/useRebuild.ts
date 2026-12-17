/**
 * 作り直しを走らせ、そのあいだの進み具合を持つフック。`progress` が null でないあいだ、
 * 画面は `RebuildingScreen` を全面に出す。
 */
import { useCallback, useState } from 'react';

import { loadProfile, openAppData } from '../data';
import { openDatabases } from '../db';
import { loadEngineRecipes } from '../db/recipes/load';
import { DEFAULT_PLAN_DAYS, todayDate } from './ensure';
import { rebuildPlan } from './rebuild';

export interface RebuildProgress {
  done: number;
  total: number;
}

export function useRebuild() {
  const [progress, setProgress] = useState<RebuildProgress | null>(null);

  /** その人の献立を今日から組み直す。失敗はそのまま投げる(画面が案内を出す)。 */
  const rebuild = useCallback(async (profileId: string) => {
    setProgress({ done: 0, total: DEFAULT_PLAN_DAYS });
    try {
      const data = openAppData();
      const profile = await loadProfile(data, profileId);
      if (!profile) throw new Error('プロフィールが見つかりませんでした');
      const { recipes } = await openDatabases();
      await rebuildPlan(
        { data, recipes: await loadEngineRecipes(recipes), profile, today: todayDate() },
        (done, total) => setProgress({ done, total }),
      );
    } finally {
      setProgress(null);
    }
  }, []);

  return { progress, rebuild };
}
