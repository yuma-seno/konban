/**
 * 月末のリザルト(#135、デザイン designs/130/09-month-result)。
 *
 * 月のタブから開く。表示は `src/nutrition/screens.tsx` の `MonthResultScreen` が持つ。
 */
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MonthResultScreen, Notice } from '../nutrition/screens';
import { usePlanView } from '../plan/usePlanView';
import { colors } from '../theme';
import { inputOf, todayDate } from './nutrition';

export default function MonthResultRoute() {
  const date = useLocalSearchParams<{ date?: string }>().date ?? todayDate();
  const view = usePlanView();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      {view.kind === 'loading' && <Notice text="集計しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'no-profile' && <Notice text="からだのことを入れると、リザルトが出ます。" />}
      {view.kind === 'ready' && (
        <MonthResultScreen
          input={inputOf(view.data)}
          date={date}
          onBack={() => router.back()}
          onGoHome={() => router.replace('/')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
});
