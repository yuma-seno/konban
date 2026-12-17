/**
 * 画面の e2e のための入口。`scripts/screen-e2e.ts` が react-native-web で束ね、
 * chromium に出す。`e2e/start-to-home.test.ts` がこのページの DOM を読み、押す。
 *
 * expo-router のナビゲータは端末のものなのでブラウザでは動かない。だから画面の部品と
 * データ層を、`src/app/start.tsx`(ようこそ→何を目指すか→からだのこと)と
 * `src/app/(tabs)/index.tsx`(今日のホーム)と同じ順にここで繋ぐ。ここにあるのは
 * 繋ぎ方だけで、画面(`src/onboarding/screens.tsx`, `src/ui/TodayView.tsx`)と
 * データ層(`src/data/testing.ts` のメモリ実装)とホームの読み込み
 * (`src/plan/screenData.ts` の `loadPlanScreen`)はアプリと同じものをそのまま使う。
 */
import { useEffect, useState } from 'react';
import { AppRegistry, Text, View } from 'react-native';

import { listProfiles, saveProfile } from '../../src/data/profiles';
import { openTestAppData } from '../../src/data/testing';
import {
  DEFAULT_BODY,
  targetsFor,
  targetsToSave,
  typedFrom,
  type BodyMode,
  type BodyValues,
} from '../../src/onboarding/body';
import { BodyScreen, GoalScreen, WelcomeScreen } from '../../src/onboarding/screens';
import { dayMeals, formatLongDate, greetingFor } from '../../src/plan/view';
import { loadPlanScreen, type PlanScreenData } from '../../src/plan/screenData';
import type { Goal } from '../../src/profile/estimate';
import type { MealType, NutritionTargets } from '../../src/solver/types';
import { colors } from '../../src/theme';
import { TodayView, type TodayMeal } from '../../src/ui/TodayView';
import type { ScreenFixture } from './fixture';

/**
 * ページに埋め込まれたフィクスチャと、テストが読む口。`scripts/screen-e2e.ts` が書く。
 * ブラウザの型はこのプロジェクトの型には入っていないので、ここで最小限だけ宣言する。
 */
declare const window: { __FIXTURE__: ScreenFixture; __e2e: Harness };
declare const document: { getElementById(id: string): never };

/** テストがページに聞くこと。 */
interface Harness {
  /** データ層に保存されているプロフィール(メモリ実装の中身をそのまま見る)。 */
  profiles(): Promise<
    { name: string; sex: string | null; age: number | null; goal: string | null; kcal: number }[]
  >;
  /** ホームが読んだデータ。`kind` は `loadPlanScreen` の結果。 */
  home(): { kind: HomeState['kind']; meals: TodayMeal[] };
}

/** ホームに並べる3食。間食は1日詳細でだけ見せる(`src/app/(tabs)/index.tsx` と同じ)。 */
const HOME_MEALS: readonly MealType[] = ['breakfast', 'lunch', 'dinner'];

/** ページの中のデータ層。押すたびに作り直さないよう、モジュールに1つだけ置く。 */
const { data } = openTestAppData();

type Stage = 'welcome' | 'goal' | 'body' | 'home';

type HomeState =
  | { kind: 'loading' }
  | { kind: 'no-profile' }
  | { kind: 'failed'; message: string }
  | { kind: 'ready'; data: PlanScreenData };

function App() {
  const fixture = window.__FIXTURE__;
  const [stage, setStage] = useState<Stage>('welcome');
  const [goal, setGoal] = useState<Goal>('maintain');
  const [values, setValues] = useState<BodyValues>(DEFAULT_BODY);
  const [mode, setMode] = useState<BodyMode>('easy');
  const [typed, setTyped] = useState<NutritionTargets>(
    typedFrom(targetsFor(DEFAULT_BODY, 'maintain')),
  );
  const [edited, setEdited] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [home, setHome] = useState<HomeState>({ kind: 'loading' });

  // ホームは開いたときにデータを読む(`usePlanView` と同じ順。プロフィールが無ければ
  // ようこそへ戻す代わりに、そのことを `kind` で見せる)。
  useEffect(() => {
    if (stage !== 'home') return;
    let alive = true;
    loadPlanScreen(data, { pool: fixture.recipes, steps: new Map(fixture.steps) }, fixture.today).then(
      (loaded) => {
        if (alive) setHome(loaded ? { kind: 'ready', data: loaded } : { kind: 'no-profile' });
      },
      (error: unknown) => {
        if (alive) setHome({ kind: 'failed', message: messageOf(error) });
      },
    );
    return () => {
      alive = false;
    };
  }, [stage, fixture]);

  // 読み終わったあとの状態をテストに渡す。描くたびに入れ直すので、押した結果がそのまま出る。
  useEffect(() => {
    window.__e2e = {
      profiles: async () =>
        (await listProfiles(data)).map((profile) => ({
          name: profile.name,
          sex: profile.sex,
          age: profile.age,
          goal: profile.goal,
          kcal: profile.targets.kcal,
        })),
      home: () => ({
        kind: home.kind,
        meals: home.kind === 'ready' ? homeMeals(home.data, fixture.today) : [],
      }),
    };
  });

  const targets = targetsToSave({
    mode,
    typed,
    derived: targetsFor(values, goal),
    stored: null,
    edited,
  });

  // 保存は `src/app/start.tsx` の `save` と同じ `saveProfile`。初回なので、保存したら
  // ホームへ進む(ルートは `router.replace('/')` で同じことをする)。
  const save = async () => {
    setBusy(true);
    try {
      await saveProfile(data, {
        name: 'ゲスト',
        targets,
        sex: values.sex,
        age: values.age,
        goal,
        heightCm: values.heightCm,
        weightKg: values.weightKg,
        activity: values.activity,
      });
      setStage('home');
    } catch (error: unknown) {
      setNotice(messageOf(error));
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, width: 390, minHeight: 844, backgroundColor: colors.background }}>
      {stage === 'welcome' && (
        <WelcomeScreen onStart={() => setStage('goal')} onContinue={() => setStage('goal')} />
      )}
      {stage === 'goal' && (
        <GoalScreen
          goal={goal}
          onChangeGoal={setGoal}
          onNext={() => setStage('body')}
          onBack={() => setStage('welcome')}
          notice={notice}
        />
      )}
      {stage === 'body' && (
        <BodyScreen
          values={values}
          goal={goal}
          mode={mode}
          typed={typed}
          targets={targets}
          onChangeValues={(next) => {
            setEdited(true);
            setValues(next);
          }}
          onChangeGoal={(next) => {
            setEdited(true);
            setGoal(next);
          }}
          onChangeMode={setMode}
          onChangeTyped={setTyped}
          onSave={save}
          onBack={() => setStage('goal')}
          busy={busy}
          notice={notice}
        />
      )}
      {stage === 'home' && home.kind === 'ready' && (
        <TodayView
          dateLabel={formatLongDate(fixture.today)}
          greeting={greetingFor(new Date().getHours())}
          initial={home.data.profile.name.slice(0, 1)}
          notice="プロフィールを保存しました。"
          meals={homeMeals(home.data, fixture.today)}
          onOpenMeal={() => {}}
          onRecord={() => {}}
          onOpenPlan={() => {}}
        />
      )}
      {stage === 'home' && home.kind !== 'ready' && <HomeStatus kind={home} />}
    </View>
  );
}

/** ホームに並べる今日の3食。レシピ名は保存した献立から引く(`(tabs)/index.tsx` と同じ)。 */
function homeMeals(screen: PlanScreenData, today: string): TodayMeal[] {
  const meals = dayMeals(screen.plan, today, screen.recipes, screen.steps);
  return HOME_MEALS.flatMap((mealType) => {
    const meal = meals.find((candidate) => candidate.slot.mealType === mealType);
    return meal ? [{ mealType, name: meal.name, recipeId: meal.slot.recipeId }] : [];
  });
}

/**
 * ホームがまだデータを持っていないとき。アプリは `src/ui/Shell.tsx` の `Notice` を出すが、
 * そこは端末の SafeArea を読むので、この入口では素の `View` と `Text` で同じことを書く。
 */
function HomeStatus({ kind }: { kind: Exclude<HomeState, { kind: 'ready' }> }) {
  const text =
    kind.kind === 'failed'
      ? kind.message
      : kind.kind === 'no-profile'
        ? 'プロフィールがありません'
        : '献立を用意しています';
  return (
    <View style={{ padding: 24 }}>
      <Text>{text}</Text>
    </View>
  );
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

AppRegistry.registerComponent('KonbanE2E', () => App);
AppRegistry.runApplication('KonbanE2E', {
  rootTag: document.getElementById('root'),
  initialProps: {},
});
