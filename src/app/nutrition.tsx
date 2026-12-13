/**
 * 栄養の画面(#135、デザイン designs/130/05-nutrition)。
 *
 * データの読み込みとタブの状態だけを持ち、描画は `src/nutrition/screens.tsx` が持つ。
 * 画面の部品を画面ファイルから出しておくと、スクリーンショットの比較
 * (`scripts/screenshots.mjs`)が DB を通さずに同じ部品を描いて確かめられる。
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  MissingBodyNotice,
  Notice,
  NutritionHeader,
  NutritionScreen,
  NutritionTabs,
  captionOf,
  type Tab,
} from '../nutrition/screens';
import { nutritionInput, todayDate } from '../nutrition/view';
import { usePlanView } from '../plan/usePlanView';
import { colors } from '../theme';

export default function NutritionRoute() {
  const view = usePlanView();
  const [tab, setTab] = useState<Tab>('today');
  const today = todayDate();

  const openTargets = () => router.push('/profile');
  // 深いリンクで直接開いたときは戻り先が無い。押しても何も起きないと壊れて見えるので、
  // タブの献立へ移る。
  const back = () => (router.canGoBack() ? router.back() : router.replace('/month'));
  const input = view.kind === 'ready' ? nutritionInput(view.data) : null;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right', 'bottom']}>
      <NutritionHeader onBack={back} onChangeTargets={openTargets} />
      <NutritionTabs value={tab} onChange={setTab} />
      {view.kind === 'loading' && <Notice text="栄養を集計しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'no-profile' && <Notice text="からだのことを入れると、栄養が出ます。" />}
      {view.kind === 'ready' &&
        (input === null ? (
          <MissingBodyNotice onChangeTargets={openTargets} />
        ) : (
          <NutritionScreen
            tab={tab}
            input={input}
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

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
});
