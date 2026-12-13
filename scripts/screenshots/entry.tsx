/**
 * スクリーンショットのための入口(#135)。`scripts/screenshots.mjs` が
 * react-native-web で束ね、chromium で撮る。
 *
 * 画面の部品(`src/nutrition/screens.tsx`, `src/onboarding/screens.tsx`,
 * `src/settings/screens.tsx`)は props だけで描けるので、DB も expo-router も
 * 通さずに、実際のレシピから作ったデータで同じ見た目になる。
 */
import { AppRegistry, View } from 'react-native';

import { fiberTargetG, referenceIntakes } from '../../src/nutrition/reference';
import {
  MonthResultScreen,
  NutritionHeader,
  NutritionScreen,
  NutritionTabs,
  captionOf,
  type Tab,
} from '../../src/nutrition/screens';
import { BodyScreen, GoalScreen, WelcomeScreen } from '../../src/onboarding/screens';
import {
  DEFAULT_BODY,
  targetsFor,
  typedFrom,
} from '../../src/onboarding/body';
import { SettingsScreen } from '../../src/settings/screens';
import { TabBarView } from '../../src/ui/TabBar';
import type { EngineRecipe } from '../../src/solver/types';
import type { NutritionInput } from '../../src/nutrition/view';
import { colors } from '../../src/theme';

/**
 * ページに埋め込まれたフィクスチャ。`scripts/screenshots.mjs` が書く。
 * ブラウザの型はこのプロジェクトの型には入っていないので、ここで最小限だけ宣言する。
 */
declare const window: { __SCREEN__: string; __FIXTURE__: Fixture };
declare const document: { getElementById(id: string): never };

interface Fixture {
  plan: NutritionInput['plan'];
  recipes: EngineRecipe[];
  profile: { sex: 'male' | 'female'; age: number; kcal: number; proteinG: number; fatG: number; carbsG: number };
  today: string;
}

/** フィクスチャから、画面が受け取る入力を組み立てる。 */
function getInput(fixture: Fixture): NutritionInput {
  const reference = referenceIntakes(fixture.profile.sex, fixture.profile.age);
  return {
    plan: fixture.plan,
    recipes: new Map(fixture.recipes.map((recipe) => [recipe.id, recipe])),
    targets: {
      kcal: fixture.profile.kcal,
      proteinG: fixture.profile.proteinG,
      fatG: fixture.profile.fatG,
      carbsG: fixture.profile.carbsG,
    },
    fiberG: fiberTargetG(fixture.profile.sex, fixture.profile.age),
    saltG: reference.salt.amount,
    reference,
  };
}

/** 画面ごとの見た目。デザインの PNG と同じ幅に置く。 */
function Screen({ name }: { name: string }) {
  const fixture = window.__FIXTURE__;
  const input = getInput(fixture);

  if (name === 'welcome') {
    return (
      <View style={{ width: 390, minHeight: 844, backgroundColor: colors.background }}>
        <WelcomeScreen onStart={() => {}} onContinue={() => {}} />
      </View>
    );
  }

  if (name === 'goal') {
    return (
      <View style={{ width: 390, minHeight: 844, backgroundColor: colors.background }}>
        <GoalScreen goal="maintain" onChangeGoal={() => {}} onNext={() => {}} onBack={() => {}} />
      </View>
    );
  }

  if (name === 'body') {
    return (
      <View style={{ width: 390, minHeight: 844, backgroundColor: colors.background }}>
        <BodyScreen
          values={DEFAULT_BODY}
          goal="maintain"
          mode="easy"
          typed={typedFrom(targetsFor(DEFAULT_BODY, 'maintain'))}
          targets={targetsFor(DEFAULT_BODY, 'maintain')}
          onChangeValues={() => {}}
          onChangeGoal={() => {}}
          onChangeMode={() => {}}
          onChangeTyped={() => {}}
          onSave={() => {}}
          onBack={() => {}}
        />
      </View>
    );
  }

  // 数値で入力に切り替えたところ。エネルギーは4桁(2,000 kcal)が入る。
  if (name === 'body-numbers') {
    const typed = { kcal: 2000, proteinG: 110, fatG: 60, carbsG: 220 };
    return (
      <View style={{ width: 390, minHeight: 844, backgroundColor: colors.background }}>
        <BodyScreen
          values={DEFAULT_BODY}
          goal="maintain"
          mode="numbers"
          typed={typed}
          targets={typed}
          onChangeValues={() => {}}
          onChangeGoal={() => {}}
          onChangeMode={() => {}}
          onChangeTyped={() => {}}
          onSave={() => {}}
          onBack={() => {}}
        />
      </View>
    );
  }

  if (name === 'settings') {
    return (
      // 設定はタブの根なので、下のタブが画面の下端に来るよう高さを決め打ちする。
      <View style={{ width: 390, height: 844, backgroundColor: colors.background }}>
        <SettingsScreen
          profileCount={2}
          bodyReady
          signedIn={false}
          onOpenAccount={() => {}}
          onOpenBody={() => {}}
          onOpenProfiles={() => {}}
          onDelete={() => {}}
        />
        <TabBarView active="settings" bottom={0} onSelect={() => {}} />
      </View>
    );
  }

  if (name === 'settings-signed-in') {
    return (
      <View style={{ width: 390, height: 844, backgroundColor: colors.background }}>
        <SettingsScreen
          profileCount={2}
          bodyReady
          signedIn
          onOpenAccount={() => {}}
          onOpenBody={() => {}}
          onOpenProfiles={() => {}}
          onDelete={() => {}}
        />
        <TabBarView active="settings" bottom={0} onSelect={() => {}} />
      </View>
    );
  }

  if (name === 'result') {
    return (
      <View style={{ width: 390, minHeight: 844, backgroundColor: colors.background }}>
        <MonthResultScreen
          input={input}
          date={fixture.today}
          onBack={() => {}}
          onGoHome={() => {}}
        />
      </View>
    );
  }

  const tab: Tab = name === 'week' ? 'week' : name === 'month' ? 'month' : 'today';
  return (
    <View style={{ width: 390, minHeight: 844, backgroundColor: colors.background }}>
      <NutritionHeader onBack={() => {}} onChangeTargets={() => {}} />
      <NutritionTabs value={tab} onChange={() => {}} />
      <NutritionScreen
        tab={tab}
        input={input}
        today={fixture.today}
        caption={captionOf(fixture.profile)}
        onOpenMonthResult={() => {}}
      />
    </View>
  );
}

/**
 * react-native-web の `AppRegistry` で描く。react-dom を直接使うと、ブラウザ用の
 * 依存がこのリポジトリの package.json に無いまま型検査だけが通らなくなる。
 */
function App() {
  return <Screen name={window.__SCREEN__} />;
}

AppRegistry.registerComponent('KonbanScreenshots', () => App);
AppRegistry.runApplication('KonbanScreenshots', {
  rootTag: document.getElementById('root'),
  initialProps: {},
});
