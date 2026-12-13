/**
 * 栄養の画面(#135、デザイン designs/130/05-nutrition)。
 *
 * データの読み込みとタブの状態だけを持ち、描画は `src/nutrition/screens.tsx` が持つ。
 * 画面の部品を画面ファイルから出しておくと、スクリーンショットの比較
 * (`scripts/screenshots.mjs`)が DB を通さずに同じ部品を描いて確かめられる。
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fiberTargetG, referenceIntakes } from '../nutrition/reference';
import {
  Notice,
  NutritionHeader,
  NutritionScreen,
  NutritionTabs,
  captionOf,
  type Tab,
} from '../nutrition/screens';
import type { NutritionInput } from '../nutrition/view';
import { usePlanView, type PlanScreenData } from '../plan/usePlanView';
import { colors, spacing } from '../theme';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function NutritionRoute() {
  const view = usePlanView();
  const [tab, setTab] = useState<Tab>('today');
  const today = todayDate();

  const openTargets = () => router.push('/profile');

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <NutritionHeader onBack={() => router.back()} onChangeTargets={openTargets} />
      <NutritionTabs value={tab} onChange={setTab} />
      {view.kind === 'loading' && <Notice text="栄養を集計しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'no-profile' && <Notice text="からだのことを入れると、栄養が出ます。" />}
      {view.kind === 'ready' &&
        (view.data.profile.sex === null || view.data.profile.age === null ? (
          <MissingBody onChangeTargets={openTargets} />
        ) : (
          <NutritionScreen
            tab={tab}
            input={inputOf(view.data)}
            today={today}
            caption={captionOf(view.data.profile)}
            onOpenMonthResult={() =>
              router.push({ pathname: '/month-result', params: { date: today } })
            }
          />
        ))}
    </SafeAreaView>
  );
}

/** 画面が使う入力を、読み込んだデータから作る。 */
export function inputOf(data: PlanScreenData): NutritionInput {
  const sex = data.profile.sex ?? 'female';
  const age = data.profile.age ?? 30;
  const reference = referenceIntakes(sex, age);
  return {
    plan: data.plan,
    recipes: data.recipes,
    targets: data.profile.targets,
    fiberG: fiberTargetG(sex, age),
    saltG: reference.salt.amount,
    reference,
  };
}

/** 端末の「今日」。UTC ずれを避けるため、ローカルの年月日を組み立てる。 */
export function todayDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function MissingBody({ onChangeTargets }: { onChangeTargets: () => void }) {
  return (
    <Notice text="ビタミン・ミネラルの充足率は、年齢と性別で基準値が変わります。">
      <Pressable accessibilityRole="button" onPress={onChangeTargets} style={styles.button}>
        <Text style={styles.buttonLabel}>からだのことを入れる</Text>
      </Pressable>
    </Notice>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  button: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: spacing.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  buttonLabel: { color: colors.surface },
});
