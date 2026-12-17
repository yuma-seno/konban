/**
 * 月間カレンダー(designs/130/03-today-calendar の ⑤)。
 *
 * 献立は今日から28日ぶんしか無いので、月の枠は献立の期間より広い。期間の外の日は
 * 数字だけを淡く出し、印を付けない。栄養は出さず、献立のある日には短い印だけを置く。
 *
 * 月を送る操作は、献立の期間の外も見られる(先の月の予定を確かめたいときに、
 * 画面が勝手に戻らない)。選んだ日は1枚のカードにまとめ、そこから1日詳細へ入る。
 */
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { todayDate } from '../../plan/ensure';
import { usePlanView, type PlanScreenData } from '../../plan/usePlanView';
import {
  dayCells,
  dayMeals,
  formatDayLabel,
  monthOf,
  monthWeeks,
} from '../../plan/view';
import { Notice, Shell } from '../../ui/Shell';
import { MonthView } from '../../ui/MonthView';

export default function MonthScreen() {
  const view = usePlanView();
  // 1日詳細から戻ったときに選んでいた日を出したいので、`?date=` を受ける。
  const requested = useLocalSearchParams<{ date?: string }>().date;

  if (view.kind === 'no-profile') return <Redirect href="/profile" />;

  return (
    <Shell>
      {view.kind === 'loading' && <Notice text="献立を用意しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'ready' && <Month data={view.data} requested={requested} />}
    </Shell>
  );
}

function Month({ data, requested }: { data: PlanScreenData; requested?: string }) {
  const today = todayDate();
  const cells = dayCells(data.plan, data.profile.targets);
  const [selected, setSelected] = useState(requested ?? today);
  const [shown, setShown] = useState(() => monthOf(selected));

  const summary = cells.some((cell) => cell.date === selected)
    ? {
        date: selected,
        dateLabel: formatDayLabel(selected),
        mealCount: dayMeals(data.plan, selected, data.recipes, data.steps).length,
        meals: dayMeals(data.plan, selected, data.recipes, data.steps).map((meal) => ({
          mealType: meal.slot.mealType,
          name: meal.name,
          recipeId: meal.slot.recipeId,
        })),
      }
    : null;

  return (
    <MonthView
      year={shown.year}
      month={shown.month}
      today={today}
      selected={selected}
      weeks={monthWeeks(shown.year, shown.month, cells)}
      summary={summary}
      onPrevMonth={() => setShown(shiftMonth(shown, -1))}
      onNextMonth={() => setShown(shiftMonth(shown, 1))}
      onSelectDay={setSelected}
      onOpenDay={(date) => router.push(`/day/${date}`)}
      onOpenMeal={(date, meal) =>
        router.push(meal.recipeId === null ? `/day/${date}` : `/recipe/${meal.recipeId}`)
      }
      onOpenShopping={(date) => router.push({ pathname: '/shopping', params: { from: date } })}
      onOpenNutrition={() => router.push('/nutrition')}
    />
  );
}

/** 1か月送る。12月の次は翌年の1月。 */
function shiftMonth(
  shown: { year: number; month: number },
  delta: number,
): { year: number; month: number } {
  const zeroBased = shown.year * 12 + (shown.month - 1) + delta;
  return { year: Math.floor(zeroBased / 12), month: (zeroBased % 12) + 1 };
}
