import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>コンバン</Text>
      <Text style={styles.lead}>今日の献立を、ここに用意します。</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  title: {
    fontSize: typography.size.display,
    lineHeight: typography.lineHeight.display,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  lead: {
    marginTop: spacing.sm,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
});
