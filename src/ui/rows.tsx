/**
 * 献立の1食を1行で見せる部品。ホーム(名前だけ)と1日詳細(栄養まで)で使う。
 *
 * 行そのものが押せる範囲で、押すとその枠の記録に進む。押せることを示すのは右端の
 * 山形だけで、行全体に色は敷かない(1画面に判断を1つだけ置くため)。
 */
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { MealType } from '../solver/types';
import { colors, typography } from '../theme';
import { formatMealType } from '../plan/view';
import { MealIcon, PencilIcon } from './icons';

/** ホームの3食。名前だけを見せる。 */
export function MealSummaryRow({
  mealType,
  name,
  onPress,
}: {
  mealType: MealType;
  name: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${formatMealType(mealType)}の${name}を開く`}
      onPress={onPress}
      style={({ pressed }) => [styles.summary, pressed && styles.pressed]}
    >
      <MealIcon mealType={mealType} />
      <View style={styles.summaryText}>
        <Text style={styles.label}>{formatMealType(mealType)}</Text>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
      </View>
      <Chevron />
    </Pressable>
  );
}

/** 1日詳細の1食。栄養と、申告・組み直しの印まで見せる。 */
export function MealDetailRow({
  mealType,
  name,
  meta,
  declared,
  highlighted,
  onPress,
}: {
  mealType: MealType;
  name: string;
  meta: string;
  /** 申告した食事。栄養の行を強調の色にする。 */
  declared: boolean;
  /** いま記録した枠。枠線を淡い緑にする。 */
  highlighted: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${formatMealType(mealType)}の${name}を開く`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.detail,
        highlighted && styles.detailHighlighted,
        pressed && styles.pressed,
      ]}
    >
      <MealIcon mealType={mealType} />
      <View style={styles.detailText}>
        <Text style={styles.label}>{formatMealType(mealType)}</Text>
        <Text style={styles.detailName} numberOfLines={1}>
          {name}
        </Text>
        <Text style={[styles.meta, declared && styles.metaDeclared]} numberOfLines={1}>
          {meta}
        </Text>
      </View>
      <Chevron />
    </Pressable>
  );
}

/** ホームの「食べたものを記録」への入口。 */
export function RecordCard({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="食べたものを記録する"
      onPress={onPress}
      style={({ pressed }) => [styles.record, pressed && styles.pressed]}
    >
      <View style={styles.pencil}>
        <PencilIcon />
      </View>
      <View style={styles.recordText}>
        <Text style={styles.recordTitle}>食べたものを記録</Text>
        <Text style={styles.recordNote}>献立と違うとき ・ 追加で食べたとき</Text>
      </View>
      <Chevron />
    </Pressable>
  );
}

function Chevron() {
  return <Text style={styles.chevron}>›</Text>;
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.55,
  },
  summary: {
    height: 66,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
    paddingRight: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  summaryText: {
    flex: 1,
    marginLeft: 22,
  },
  label: {
    fontSize: 10,
    lineHeight: 14,
    color: colors.textMuted,
  },
  name: {
    marginTop: 1,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  detail: {
    height: 88,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
    paddingRight: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  detailHighlighted: {
    borderColor: colors.mark,
  },
  detailText: {
    flex: 1,
    marginLeft: 20,
  },
  detailName: {
    marginTop: 1,
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  meta: {
    marginTop: 3,
    fontSize: 10,
    lineHeight: 14,
    color: colors.textMuted,
  },
  metaDeclared: {
    color: colors.accent,
  },
  record: {
    height: 84,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    paddingRight: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pencil: {
    width: 24,
    height: 24,
  },
  recordText: {
    flex: 1,
    marginLeft: 10,
  },
  recordTitle: {
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  recordNote: {
    marginTop: 3,
    fontSize: 9.8,
    lineHeight: 14,
    color: colors.textMuted,
  },
  chevron: {
    marginLeft: 6,
    fontSize: 20,
    lineHeight: 22,
    color: colors.quiet,
  },
});
