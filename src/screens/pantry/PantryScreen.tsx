/**
 * 家にあるもの(画面 07)。値を受け取って描くだけにして、DB はルート
 * (`src/app/pantry.tsx`)が持つ。
 *
 * アラートもバッジも出さない。残りが少ないことは買い物リスト側の1行が伝えるので、
 * この画面は「いま何がいくつあって、いつまでか」を静かに並べるだけにする。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { PantryItem } from '../../data';
import { quantityStep } from '../../pantry/items';
import type { PantryGroup } from '../../pantry/view';
import { colors, radius, spacing, typography } from '../../theme';

export interface PantryScreenProps {
  groups: PantryGroup<PantryItem>[];
  editing: boolean;
  onToggleEdit: () => void;
  onStep: (item: PantryItem, direction: 1 | -1) => void;
  onRemove: (item: PantryItem) => void;
  onAdd: () => void;
  onBack: () => void;
}

export function PantryScreen({
  groups,
  editing,
  onToggleEdit,
  onStep,
  onRemove,
  onAdd,
  onBack,
}: PantryScreenProps) {
  // 何も入っていないときは、直す量の例を出さない(刻みが1つも無い)。
  const hint = editing ? stepHint(groups) : null;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="買い物に戻る"
          onPress={onBack}
          style={({ pressed }) => [styles.headerSide, pressed && styles.pressed]}
        >
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>家にあるもの</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onToggleEdit}
          style={({ pressed }) => [styles.headerSide, pressed && styles.pressed]}
        >
          <Text style={styles.edit}>{editing ? '完了' : '編集'}</Text>
        </Pressable>
      </View>

      <View style={styles.lead}>
        <Text style={styles.leadText}>期限が近い順に並びます。</Text>
        <Text style={styles.leadNote}>残りは推定。少なくなった調味料は、買い物リストに出ます。</Text>
      </View>

      {groups.map((group) => (
        <View key={group.aisle} style={styles.group}>
          <Text style={styles.aisle}>{group.aisle}</Text>
          <View style={styles.card}>
            {group.rows.map((row, index) => (
              <View
                key={row.item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
              >
                <View style={styles.rowText}>
                  <Text style={styles.rowName}>{row.item.name}</Text>
                  <View style={styles.expiryRow}>
                    {row.expiringSoon ? <View style={styles.dot} /> : null}
                    <Text style={[styles.expiry, row.expiringSoon && styles.expirySoon]}>
                      {row.expiry}
                    </Text>
                  </View>
                </View>

                {editing ? (
                  <View style={styles.stepper}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${row.item.name}の残りを減らす`}
                      onPress={() => onStep(row.item, -1)}
                      style={({ pressed }) => [styles.step, pressed && styles.pressed]}
                    >
                      <Text style={styles.stepText}>−</Text>
                    </Pressable>
                    <Text style={styles.remaining}>{row.remaining}</Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${row.item.name}の残りを増やす`}
                      onPress={() => onStep(row.item, 1)}
                      style={({ pressed }) => [styles.step, pressed && styles.pressed]}
                    >
                      <Text style={styles.stepText}>+</Text>
                    </Pressable>
                  </View>
                ) : null}

                {editing ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${row.item.name}を削除`}
                    onPress={() => onRemove(row.item)}
                    style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
                  >
                    <Text style={styles.removeText}>削除</Text>
                  </Pressable>
                ) : (
                  <Text style={styles.remaining}>{row.remaining}</Text>
                )}
              </View>
            ))}
          </View>
        </View>
      ))}

      {groups.length === 0 ? (
        <Text style={styles.empty}>
          まだ何も入っていません。買ったものは、ここに戻ります。
        </Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        onPress={onAdd}
        style={({ pressed }) => [styles.add, pressed && styles.pressed]}
      >
        <Text style={styles.addText}>+ 食材を追加</Text>
      </Pressable>

      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </ScrollView>
  );
}

/** 直す量が何g かは品ごとに違う。編集中だけ、いちばん小さい刻みを例に出す。 */
function stepHint(groups: PantryGroup<PantryItem>[]): string | null {
  const steps = groups.flatMap((group) => group.rows.map((row) => quantityStep(row.item)));
  if (steps.length === 0) return null;
  return `残りは1割ずつ動きます。1品あたり ${Math.min(...steps)} g まで。`;
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  headerSide: {},
  title: {
    flex: 1,
    paddingLeft: spacing.sm,
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  back: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    color: colors.textMuted,
  },
  edit: {
    textAlign: 'right',
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accent,
  },
  lead: {
    gap: spacing.xs,
  },
  leadText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  leadNote: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
    opacity: 0.8,
  },
  group: {
    gap: spacing.sm,
  },
  aisle: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.semibold,
    color: colors.textMuted,
  },
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowName: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: radius.full,
    backgroundColor: colors.notice,
  },
  expiry: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  expirySoon: {
    color: colors.notice,
  },
  remaining: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  remove: {
    paddingLeft: spacing.md,
  },
  removeText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  step: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
  },
  stepText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.accent,
  },
  empty: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  add: {
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  addText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.accent,
  },
  hint: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  pressed: {
    opacity: 0.6,
  },
});
