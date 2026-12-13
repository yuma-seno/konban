/**
 * 画面の外枠。地の色とセーフエリア、読み込み中と失敗の見た目。
 *
 * 読み込み中に白い画面を出さないことと、失敗したときに理由を画面に残すことを、
 * 3画面で同じ形にする。献立を組めないときでもタブは動くので、行き止まりにならない。
 */
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, typography } from '../theme';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      {children}
    </SafeAreaView>
  );
}

/** 読み込み中と失敗の共通の見た目。 */
export function Notice({ text, busy = false }: { text: string; busy?: boolean }) {
  return (
    <View style={styles.notice}>
      {busy && <ActivityIndicator color={colors.accent} />}
      <Text style={styles.noticeText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 24,
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  noticeText: {
    flex: 1,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
});
