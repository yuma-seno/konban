/**
 * 1日詳細と申告シート(designs/130/04-day-declare の ⑥⑦)。
 *
 * その日の食事を出し、行を押すと申告シートが開く。記録すると `recomputeAndSave` が
 * 同じ期間の献立を組み直して保存し、この画面は差し替えた献立と帯を持つ。
 *
 * 組み直しは申告した日までを済んだこととして動かさず、その日より後だけを解き直す
 * (`buildRecoveryPlanRequest`)。買い物が済んだ分に触れない、という画面の約束は
 * この1行に乗っている。
 */
import { Redirect, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { openAppData } from '../../data';
import { DEFAULT_PLAN_DAYS } from '../../plan/ensure';
import { withMinimumDuration } from '../../plan/rebuild';
import type { RebuildProgress } from '../../plan/useRebuild';
import {
  RECOMPUTED_LINES,
  declarationFrom,
  declareTarget,
  recomputeAndSave,
  recordedMessage,
  recoveryMessage,
  type DeclarePath,
  type RecomputedPlan,
} from '../../plan/declare';
import { searchFoods, type Food } from '../../plan/foods';
import { usePlanView, type PlanScreenData } from '../../plan/usePlanView';
import { dayMeals, formatDayLabel, formatKcal, formatMealMeta } from '../../plan/view';
import { MEAL_TYPES, type MealType } from '../../solver/types';
import { DeclareSheet } from '../../ui/DeclareSheet';
import { DayView } from '../../ui/DayView';
import { RebuildingScreen } from '../../ui/RebuildingScreen';
import { Notice, Shell } from '../../ui/Shell';

export default function DayScreen() {
  const params = useLocalSearchParams<{ date: string; declare?: string }>();
  const date = typeof params.date === 'string' ? params.date : '';
  const view = usePlanView();

  if (view.kind === 'no-profile') return <Redirect href="/profile" />;

  return (
    <Shell>
      {view.kind === 'loading' && <Notice text="献立を用意しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'ready' && <Day data={view.data} date={date} declare={params.declare} />}
    </Shell>
  );
}

function Day({
  data,
  date,
  declare,
}: {
  data: PlanScreenData;
  date: string;
  /** ホームの「食べたものを記録」から来たときの食タイプ。シートを開いた状態で出す。 */
  declare?: string;
}) {
  /** 申告で差し替えた献立。null なら読み込んだ献立のまま。 */
  const [recomputed, setRecomputed] = useState<RecomputedPlan | null>(null);
  const plan = recomputed?.plan ?? data.plan;

  /** シートを開いている枠。null なら閉じている。 */
  const [sheetFor, setSheetFor] = useState<MealType | null>(() =>
    MEAL_TYPES.find((mealType) => mealType === declare) ?? null,
  );
  const [path, setPath] = useState<DeclarePath>('replace');
  const [query, setQuery] = useState('');
  const [food, setFood] = useState<Food | null>(null);
  const [busy, setBusy] = useState(false);
  /** 記録した直後の帯。次に記録するまで出す。 */
  const [banner, setBanner] = useState<{ title: string; mealType: MealType } | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  /** 組み直しているあいだだけ入る。全画面の「組み直しています」を出す。 */
  const [progress, setProgress] = useState<RebuildProgress | null>(null);

  // 申告シートは画面の中の状態なので、Android の戻るで画面ごと閉じると記録の途中で
  // 消える。シートが開いている間は、戻るでシートだけを閉じる。別の画面が上に来た
  // ときに横取りしないよう、見ている間だけ受け取る。
  useFocusEffect(
    useCallback(() => {
      if (sheetFor === null) return;
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        setSheetFor(null);
        return true;
      });
      return () => subscription.remove();
    }, [sheetFor]),
  );

  const open = (mealType: MealType) => {
    setSheetFor(mealType);
    setPath('replace');
    setQuery('');
    setFood(null);
  };

  const submit = async () => {
    if (sheetFor === null || food === null) return;
    const target = declareTarget(path, sheetFor);
    setBusy(true);
    setFailure(null);
    try {
      // 開いたデータ層は読み込みと同じものが返る(`openAppData` は2回目以降を覚えている)。
      setProgress({ done: 0, total: DEFAULT_PLAN_DAYS });
      const result = await withMinimumDuration(
        recomputeAndSave({
          data: openAppData(),
          recipes: [...data.recipes.values()],
          profile: data.profile,
          plan,
          declarations: [declarationFrom({ food, date, mealType: target.mealType })],
          onProgress: (done, total) => setProgress({ done, total }),
        }),
      );
      setRecomputed(result);
      setBanner({ title: recordedMessage(path, sheetFor), mealType: target.mealType });
      setSheetFor(null);
      setQuery('');
      setFood(null);
    } catch (error: unknown) {
      // 献立は前のまま残っている。同じ枠から選び直せる。
      setFailure(recoveryMessage(error));
    } finally {
      setProgress(null);
      setBusy(false);
    }
  };

  if (progress !== null) return <RebuildingScreen done={progress.done} total={progress.total} />;

  return (
    <View style={styles.screen}>
      {/* 下端は中身だけが空ける。申告シートの暗幕は画面の下端まで届かせたいので、
          インセットは暗幕の外側に取る。`Shell` の下端を空けると暗幕の下に地の色が
          帯で残り、シートが浮いて見える。 */}
      <SafeAreaView style={styles.content} edges={['bottom']}>
        <DayView
          dateLabel={formatDayLabel(date)}
          meals={dayMeals(plan, date, data.recipes, data.steps).map((meal) => {
            const declared = meal.slot.recipeId === null;
            return {
              mealType: meal.slot.mealType,
              name: meal.name,
              // 申告した枠は、栄養の代わりに何が起きたかを出す(designs/130 の ⑥)。
              meta: declared
                ? `${formatKcal(meal.slot.nutrition.kcal)} kcal ・ 申告済み${
                    recomputed === null ? '' : ' ・ 組み直し済み'
                  }`
                : formatMealMeta(meal.slot.nutrition),
              declared,
              recipeId: meal.slot.recipeId,
              highlighted: banner?.mealType === meal.slot.mealType,
            };
          })}
          banner={banner === null ? null : { title: banner.title, lines: RECOMPUTED_LINES }}
          failure={failure}
          onBack={() => (router.canGoBack() ? router.back() : router.replace('/month'))}
          // レシピの食事は詳細へ。申告した食事はレシピが無いので、選び直すシートを開く。
          onOpenMeal={(meal) =>
            meal.recipeId === null
              ? open(meal.mealType)
              : router.push(`/recipe/${meal.recipeId}`)
          }
          onRecord={() => open('dinner')}
          onOpenShopping={() => router.push({ pathname: '/shopping', params: { from: date } })}
        />
      </SafeAreaView>

      {sheetFor !== null && (
        <DeclareSheet
          dateLabel={formatDayLabel(date)}
          mealLabel={declareTarget('replace', sheetFor).label}
          path={path}
          query={query}
          selected={food}
          results={searchFoods(query)}
          busy={busy}
          onChangeQuery={(next) => {
            setQuery(next);
            setFood(null);
          }}
          onSelectPath={setPath}
          onSelectFood={setFood}
          onSubmit={submit}
          onCancel={() => setSheetFor(null)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
