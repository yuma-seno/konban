/**
 * 献立を作り直しているあいだの全画面。マスコットが動き続け、組み終えた日数を出す。
 * 計算は1日ごとに JS スレッドを空けるので、ここのアニメーションは止まらない。
 */
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MascotCard } from '../mascot';
import { colors, spacing, typography } from '../theme';

export function RebuildingScreen({ done, total }: { done: number; total: number }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.body} accessibilityRole="progressbar" accessibilityLabel="献立を組み直しています">
        <MascotCard />
        <Text style={styles.title}>献立を組み直しています</Text>
        <Text style={styles.progress}>
          {done}/{total} 日
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  title: { fontSize: typography.size.body, color: colors.text },
  progress: { fontSize: typography.size.caption, color: colors.textMuted },
});
