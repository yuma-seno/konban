/**
 * 画面の撮影用の入口。4つの画面を 390x844 の枠に描く。
 *
 * 撮っているのは実装した部品そのもの(`src/ui`)で、データだけをここで用意する。
 * 実行環境にエミュレータが無いので、react-native-web の描画を Chromium で撮る。
 * 献立は `designs/130` の PNG と同じ日付・同じ品名にして、並べて比べられるようにする。
 *
 * 使い方は `scripts/screenshots.mjs`。
 */
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { View } from 'react-native';

import type { StoredMealSlot, StoredPlan } from '../../src/data/plans';
import { RECOMPUTED_LINES } from '../../src/plan/declare';
import { searchFoods } from '../../src/plan/foods';
import {
  dayCells,
  dayMeals,
  formatDayLabel,
  formatLongDate,
  formatMealMeta,
  monthWeeks,
} from '../../src/plan/view';
import { DayView } from '../../src/ui/DayView';
import { DeclareSheet } from '../../src/ui/DeclareSheet';
import { MonthView } from '../../src/ui/MonthView';
import { TabBarView } from '../../src/ui/TabBar';
import { TodayView } from '../../src/ui/TodayView';
import type { MealType, NutritionTargets } from '../../src/solver/types';

/** 撮影する日。designs/130 の PNG と同じ日にする。 */
const TODAY = '2025-12-12';
/** 献立の期間。designs/130 と同じく、12月28日までしか組んでいない。 */
const PLAN_DAYS = 17;

const NAMES: Record<MealType, string> = {
  breakfast: 'オートミールとヨーグルト',
  lunch: '鶏むねの照り焼き',
  dinner: '鮭の塩焼きと味噌汁',
  snack: 'ゆで卵とアーモンド',
};

const NUTRITION: Record<MealType, NutritionTargets> = {
  breakfast: { kcal: 480, proteinG: 22, fatG: 12, carbsG: 62 },
  lunch: { kcal: 620, proteinG: 42, fatG: 16, carbsG: 72 },
  dinner: { kcal: 540, proteinG: 35, fatG: 18, carbsG: 48 },
  snack: { kcal: 120, proteinG: 6, fatG: 8, carbsG: 4 },
};

const MEALS: readonly MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

function addDays(date: string, days: number): string {
  const at = new Date(`${date}T00:00:00Z`);
  at.setUTCDate(at.getUTCDate() + days);
  return at.toISOString().slice(0, 10);
}

function slot(date: string, mealType: MealType, extra: Partial<StoredMealSlot> = {}): StoredMealSlot {
  return {
    date,
    mealType,
    recipeId: `${mealType}-recipe`,
    name: NAMES[mealType],
    label: null,
    nutrition: { ...NUTRITION[mealType] },
    fixed: false,
    ...extra,
  };
}

/** 撮影用の献立。12日だけ夕食を申告済みにする。 */
function fixturePlan(declared: boolean): StoredPlan {
  const slots: StoredMealSlot[] = [];
  for (let index = 0; index < PLAN_DAYS; index++) {
    const date = addDays(TODAY, index);
    for (const mealType of MEALS) {
      // 月間の「琥珀は、申告した日」を1つ出すため、4日後を申告済みにしておく。
      if (mealType === 'dinner' && (date === addDays(TODAY, 4) || (declared && date === TODAY))) {
        slots.push(
          slot(date, mealType, {
            recipeId: null,
            name: 'ラーメン（醤油）',
            label: 'ラーメン（醤油）',
            nutrition: { kcal: 500, proteinG: 20, fatG: 15, carbsG: 68 },
            fixed: true,
          }),
        );
        continue;
      }
      slots.push(slot(date, mealType));
    }
  }
  return {
    id: 'plan-1',
    profileId: 'member-1',
    startDate: TODAY,
    days: PLAN_DAYS,
    createdAt: '2025-12-12T12:40:00.000Z',
    slots,
  };
}

const TARGETS: NutritionTargets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const RECIPES = new Map();
const STEPS = new Map();

function mealsOn(plan: StoredPlan, date: string) {
  return dayMeals(plan, date, RECIPES, STEPS);
}

function Panel({ caption, note, children }: { caption: string; note: string; children: ReactNode }) {
  return (
    <div className="panel">
      <div className="cap">{caption}</div>
      <div className="note">{note}</div>
      <div className="phone">{children}</div>
    </div>
  );
}

/** 端末の画面と同じ 390x844。高さを決めておかないと flex の子が上に詰まる。 */
function Screen({ children }: { children: ReactNode }) {
  return (
    <View style={{ width: 390, height: 844, backgroundColor: '#f3f1e9' }}>{children}</View>
  );
}

const noop = () => {};

function todayContent() {
  const plan = fixturePlan(false);
  const meals = mealsOn(plan, TODAY).map((meal) => ({
    mealType: meal.slot.mealType,
    name: meal.name,
    recipeId: meal.slot.recipeId,
  }));
  return (
    <Screen>
      <TodayView
          dateLabel={formatLongDate(TODAY)}
          greeting="こんばんは"
          initial="せ"
          meals={meals.filter((meal) => meal.mealType !== 'snack')}
          onOpenMeal={noop}
          onRecord={noop}
          onOpenPlan={noop}
        />
        {/* タブバーはナビゲータが置くので、撮るためにここで並べる。 */}
        <TabBarView active="index" bottom={0} onSelect={noop} />
    </Screen>
  );
}

function todayPanel() {
  return (
    <Panel caption="④ 今日" note="カードはマスコットの動きだけ。3食は行で見せる。">
      {todayContent()}
    </Panel>
  );
}

function monthContent() {
  const plan = fixturePlan(false);
  const cells = dayCells(plan, TARGETS);
  const meals = mealsOn(plan, TODAY).filter((meal) => meal.slot.mealType !== 'snack');
  return (
    <Screen>
      <MonthView
          year={2025}
          month={12}
          today={TODAY}
          selected={TODAY}
          weeks={monthWeeks(2025, 12, cells)}
          summary={{
            date: TODAY,
            dateLabel: formatDayLabel(TODAY),
            mealCount: meals.length,
            meals: meals.map((meal) => ({ mealType: meal.slot.mealType, name: meal.name, recipeId: meal.slot.recipeId })),
          }}
          onPrevMonth={noop}
          onNextMonth={noop}
          onSelectDay={noop}
          onOpenDay={noop}
          onOpenMeal={noop}
          onOpenShopping={noop}
          onOpenNutrition={noop}
        />
        <TabBarView active="month" bottom={0} onSelect={noop} />
    </Screen>
  );
}

function monthPanel() {
  return (
    <Panel caption="⑤ 月間カレンダー" note="栄養は出さず、献立のある日に短い印を置く。">
      {monthContent()}
    </Panel>
  );
}

function dayRows(plan: StoredPlan, declared: boolean) {
  return mealsOn(plan, TODAY).map((meal) => {
    const isDeclared = meal.slot.recipeId === null;
    return {
      mealType: meal.slot.mealType,
      name: meal.name,
      meta: isDeclared
        ? `${formatMealMeta(meal.slot.nutrition).split(' kcal')[0]} kcal ・ 申告済み${
            declared ? ' ・ 組み直し済み' : ''
          }`
        : formatMealMeta(meal.slot.nutrition),
      declared: isDeclared,
      recipeId: meal.slot.recipeId,
      highlighted: isDeclared,
    };
  });
}

function sheetContent() {
  const plan = fixturePlan(false);
  const [first] = searchFoods('ラーメン');
  return (
    <Screen>
        <DayView
          dateLabel={formatDayLabel(TODAY)}
          meals={dayRows(plan, false)}
          banner={null}
          failure={null}
          onBack={noop}
          onOpenMeal={noop}
          onRecord={noop}
          onOpenShopping={noop}
        />
        <DeclareSheet
          dateLabel={formatDayLabel(TODAY)}
          mealLabel="夕食"
          path="replace"
          query="ラーメン"
          selected={first ?? null}
          results={searchFoods('ラーメン')}
          busy={false}
          onChangeQuery={noop}
          onSelectPath={noop}
          onSelectFood={noop}
          onSubmit={noop}
        onCancel={noop}
      />
    </Screen>
  );
}

function sheetPanel() {
  return (
    <Panel caption="⑦ 申告シート" note="経路は2つ。検索欄の下に、ずっと「概算で大丈夫」と書く。">
      {sheetContent()}
    </Panel>
  );
}

function recordedContent() {
  const plan = fixturePlan(true);
  return (
    <Screen>
        <DayView
          dateLabel={formatDayLabel(TODAY)}
          meals={dayRows(plan, true)}
          banner={{ title: '夕食を記録しました', lines: RECOMPUTED_LINES }}
          failure={null}
          onBack={noop}
          onOpenMeal={noop}
          onRecord={noop}
          onOpenShopping={noop}
      />
    </Screen>
  );
}

function recordedPanel() {
  return (
    <Panel caption="⑥ 1日詳細（記録後）" note="記録したら、献立と買い物がその場で変わる。">
      {recordedContent()}
    </Panel>
  );
}

/**
 * `?panel=today|month|sheet|day` なら、その画面だけを 390x844 で描く(1枚ずつ撮る)。
 * 指定が無ければ4画面を並べた1枚にする(見比べる用)。
 */
const PANELS: Record<string, () => ReactNode> = {
  today: todayContent,
  month: monthContent,
  sheet: sheetContent,
  day: recordedContent,
};

const wanted = new URLSearchParams(window.location.search).get('panel');
const alone = wanted === null ? undefined : PANELS[wanted];
// 1画面だけを撮るときは、余白も机の色も要らない(390x844 がそのまま端末の画面になる)。
if (alone) document.body.classList.add('alone');

createRoot(document.getElementById('root')!).render(
  alone ? (
    alone()
  ) : (
    <>
      {todayPanel()}
      {monthPanel()}
      {sheetPanel()}
      {recordedPanel()}
    </>
  ),
);
