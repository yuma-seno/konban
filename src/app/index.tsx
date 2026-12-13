/**
 * 今日のホーム(designs/130/03-today-calendar の ④)。
 *
 * プロフィールがまだ無ければ初期設定へ送る。献立が無い(または今日が期間の外)ときは、
 * この画面を開いた時点で今日から28日を組んで保存する(`usePlanView` →
 * `ensurePlanForDate`)。
 *
 * 数字は出さない。何を食べるかはアプリが決めているので、画面が渡すのは「今日の3食」と
 * 「食べたものを記録」の入口だけにする(親 Issue #130)。
 */
import { Redirect, router } from 'expo-router';

import { todayDate } from '../plan/ensure';
import { usePlanView, type PlanScreenData } from '../plan/usePlanView';
import { dayMeals, formatLongDate, greetingFor } from '../plan/view';
import type { MealType } from '../solver/types';
import { Notice, Shell } from '../ui/Shell';
import { tabRoute } from '../ui/tabs';
import { TodayView, type TodayMeal } from '../ui/TodayView';

/** ホームに並べる3食。間食は1日詳細でだけ見せる。 */
const HOME_MEALS: readonly MealType[] = ['breakfast', 'lunch', 'dinner'];

export default function HomeScreen() {
  const view = usePlanView();
  if (view.kind === 'no-profile') return <Redirect href="/profile" />;

  return (
    <Shell>
      {view.kind === 'loading' && <Notice text="献立を用意しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'ready' && <Home data={view.data} />}
    </Shell>
  );
}

function Home({ data }: { data: PlanScreenData }) {
  const today = todayDate();
  const meals: TodayMeal[] = HOME_MEALS.flatMap((mealType) => {
    const meal = dayMeals(data.plan, today, data.recipes, data.steps).find(
      (candidate) => candidate.slot.mealType === mealType,
    );
    return meal ? [{ mealType, name: meal.name }] : [];
  });

  return (
    <TodayView
      dateLabel={formatLongDate(today)}
      greeting={greetingFor(new Date().getHours())}
      initial={data.profile.name.slice(0, 1)}
      meals={meals}
      onOpenMeal={() => router.push(`/day/${today}`)}
      onRecord={() =>
        router.push({ pathname: '/day/[date]', params: { date: today, declare: 'dinner' } })
      }
      onOpenPlan={() => router.push(tabRoute('plan'))}
      onSelectTab={(tab) => router.push(tabRoute(tab))}
    />
  );
}
