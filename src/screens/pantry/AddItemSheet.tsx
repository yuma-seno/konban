/**
 * 「食材を追加」のシート(画面 07)。
 *
 * 常備品を先に出す。買ったその日に1本ぶんを入れて、あとは残量で管理する。すでに
 * 入っているものは選べない(2本目を買ったときは、買い物リストから戻す)。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PANTRY_STAPLES } from '../../pantry/master';
import { colors, radius, spacing, typography } from '../../theme';

export interface AddItemSheetProps {
  /** すでに家にあるもの。 */
  existing: readonly string[];
  onAdd: (name: string) => void;
  onClose: () => void;
}

export function AddItemSheet({ existing, onAdd, onClose }: AddItemSheetProps) {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>食材を追加</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.close}>閉じる</Text>
        </Pressable>
      </View>

      <Text style={styles.lead}>買ったものは、買い物リストのしるしから戻ります。</Text>

      <ScrollView contentContainerStyle={styles.chips}>
        {PANTRY_STAPLES.map((staple) => {
          const added = existing.includes(staple.name);
          return (
            <Pressable
              key={staple.name}
              accessibilityRole="button"
              accessibilityState={{ disabled: added }}
              disabled={added}
              onPress={() => onAdd(staple.name)}
              style={({ pressed }) => [
                styles.chip,
                added && styles.chipAdded,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.chipText, added && styles.chipTextAdded]}>{staple.name}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  close: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  lead: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingTop: spacing.lg,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipAdded: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accentSoft,
  },
  chipText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  chipTextAdded: {
    color: colors.accent,
  },
  pressed: {
    opacity: 0.6,
  },
});
