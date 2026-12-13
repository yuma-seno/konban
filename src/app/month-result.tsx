/**
 * 月末のリザルト(#135、デザイン designs/130/09-month-result)。
 *
 * 月のタブから開く。表示は `src/nutrition/screens.tsx` の `MonthResultScreen` が持つ。
 */
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MissingBodyNotice, MonthResultScreen, Notice } from '../nutrition/screens';
import { nutritionInput, todayDate } from '../nutrition/view';
import { usePlanView } from '../plan/usePlanView';
import { colors } from '../theme';

export default function MonthResultRoute() {
  const date = useLocalSearchParams<{ date?: string }>().date ?? todayDate();
  const view = usePlanView();
  const input = view.kind === 'ready' ? nutritionInput(view.data) : null;
  // 栄養画面から来るのが普通だが、深いリンクでは戻り先が無い。そのときは献立のタブへ。
  const back = () => (router.canGoBack() ? router.back() : router.replace('/month'));

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right', 'bottom']}>
      {view.kind === 'loading' && <Notice text="集計しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'no-profile' && <Notice text="からだのことを入れると、リザルトが出ます。" />}
      {view.kind === 'ready' &&
        (input === null ? (
          <MissingBodyNotice onChangeTargets={() => router.push('/profile')} />
        ) : (
          <MonthResultScreen
            input={input}
            date={date}
            onBack={back}
            onGoHome={() => router.dismissTo('/')}
          />
        ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
});
