/**
 * レシピ詳細。今日・1日詳細の行から開く。レシピDBを直接引くので、献立の組み立ては待たない。
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { openDatabases } from '../../db';
import { loadEngineRecipes, loadRecipeSteps } from '../../db/recipes/load';
import type { EngineRecipe } from '../../solver/types';
import { Notice, Shell } from '../../ui/Shell';
import { RecipeView } from '../../ui/RecipeView';

type State =
  | { kind: 'loading' }
  | { kind: 'failed'; message: string }
  | { kind: 'ready'; recipe: EngineRecipe; steps: string[] };

export default function RecipeScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = typeof params.id === 'string' ? params.id : '';
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    let alive = true;
    openDatabases()
      .then(async ({ recipes }) => {
        const [pool, steps] = await Promise.all([loadEngineRecipes(recipes), loadRecipeSteps(recipes)]);
        const recipe = pool.find((candidate) => candidate.id === id);
        return recipe
          ? ({ kind: 'ready', recipe, steps: steps.get(id) ?? [] } as const)
          : ({ kind: 'failed', message: 'このレシピは見つかりませんでした。' } as const);
      })
      .catch((error: unknown) => {
        console.error('レシピを読み込めませんでした', error);
        return { kind: 'failed', message: 'レシピを読み込めませんでした。もう一度開き直してください。' } as const;
      })
      .then((next) => {
        if (alive) setState(next);
      });
    return () => {
      alive = false;
    };
  }, [id]);

  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Shell>
      {state.kind === 'loading' && <Notice text="レシピを読み込んでいます" busy />}
      {state.kind === 'failed' && <Notice text={state.message} />}
      {state.kind === 'ready' && <RecipeView recipe={state.recipe} steps={state.steps} onBack={back} />}
    </Shell>
  );
}
