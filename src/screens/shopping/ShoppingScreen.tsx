/**
 * 買い物リスト(画面 06)。値を受け取って描くだけにして、DB と範囲の状態は
 * ルート(`src/app/shopping.tsx`)が持つ。画面を単体で描けるようにしておくと、
 * 実装した画面をデザインと並べて確認できる(`npm run screenshots:shopping`)。
 *
 * 並びは店の中を歩く順(売り場ごと)。調味料は畳んで1行にし、開いたときだけ出す。
 * 上に1行だけ出すのは、残りが20%を切った味を決める調味料。
 */
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { LowCondiment } from '../../shopping/view';
import type { AisleGroup } from '../../shopping/aisles';
import type { Purchase } from '../../shopping/buy';
import { colors, radius, spacing, typography } from '../../theme';

export interface ShoppingScreenProps {
  /** 「12月12日 〜 12月14日」。 */
  rangeLabel: string;
  /** 「3日分 ・ 18品 ・ 調味料を除く」。 */
  summary: string;
  low: LowCondiment | null;
  usePantry: boolean;
  onTogglePantry: () => void;
  onChangeRange: () => void;
  /** 買うものが無い・出せないときの案内。買うものがあるときは null。 */
  notice: { title: string; detail: string } | null;
  groups: AisleGroup<Purchase>[];
  condiments: Purchase[];
  checked: ReadonlySet<string>;
  onCheck: (name: string) => void;
  /** 献立へ戻る。タブができたら要らなくなる。 */
  onBack: () => void;
  /** 家にあるものへ。タブができたら導線はそちらへ移す。 */
  onOpenPantry: () => void;
}

export function ShoppingScreen({
  rangeLabel,
  summary,
  low,
  usePantry,
  onTogglePantry,
  onChangeRange,
  notice,
  groups,
  condiments,
  checked,
  onCheck,
  onBack,
  onOpenPantry,
}: ShoppingScreenProps) {
  const [showCondiments, setShowCondiments] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="献立に戻る"
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.title}>買い物</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onOpenPantry}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.pantryLink}>家にあるもの</Text>
        </Pressable>
      </View>

      <View style={styles.rangeCard}>
        <View style={styles.rangeText}>
          <Text style={styles.rangeLabel}>{rangeLabel}</Text>
          <Text style={styles.rangeSummary}>{summary}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="買い物の範囲を変える"
          onPress={onChangeRange}
          style={({ pressed }) => [styles.changeButton, pressed && styles.pressed]}
        >
          <Text style={styles.changeText}>変更</Text>
        </Pressable>
      </View>

      {low ? <LowLine condiment={low} /> : null}

      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: usePantry }}
        onPress={onTogglePantry}
        style={styles.toggleRow}
      >
        <Text style={styles.toggleLabel}>家にあるものは省く</Text>
        <View style={[styles.track, usePantry && styles.trackOn]}>
          <View style={[styles.knob, usePantry && styles.knobOn]} />
        </View>
      </Pressable>

      {notice ? (
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>{notice.title}</Text>
          <Text style={styles.noticeDetail}>{notice.detail}</Text>
        </View>
      ) : null}

      {groups.map((group) => (
        <View key={group.aisle} style={styles.group}>
          <Text style={styles.aisle}>{group.aisle}</Text>
          <View style={styles.card}>
            {group.items.map((item) => (
              <Row key={item.name} item={item} checked={checked.has(item.name)} onCheck={onCheck} />
            ))}
          </View>
        </View>
      ))}

      {condiments.length > 0 ? (
        <View style={styles.group}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showCondiments }}
            onPress={() => setShowCondiments((open) => !open)}
            style={({ pressed }) => [styles.collapsed, pressed && styles.pressed]}
          >
            <Text style={styles.collapsedText}>
              調味料 {condiments.length}品は、たたんであります
            </Text>
            <Text style={styles.collapsedAction}>{showCondiments ? '閉じる' : '表示'}</Text>
          </Pressable>
          {showCondiments ? (
            <View style={styles.card}>
              {condiments.map((item) => (
                <Row
                  key={item.name}
                  item={item}
                  checked={checked.has(item.name)}
                  onCheck={onCheck}
                />
              ))}
            </View>
          ) : null}
        </View>
      ) : null}
    </ScrollView>
  );
}

/** 買い物リストの上に出す1行。いちばん残りが少ない調味料だけ。 */
function LowLine({ condiment }: { condiment: LowCondiment }) {
  return (
    <View style={styles.low}>
      <View style={styles.lowDot} />
      <Text style={styles.lowText}>{condiment.name}が、そろそろ切れます</Text>
      <Text style={styles.lowPercent}>残り {condiment.percent}%</Text>
    </View>
  );
}

/** 買うもの1品。丸いしるしを押すと買ったものになる(パントリーに戻す)。 */
function Row({
  item,
  checked,
  onCheck,
}: {
  item: Purchase;
  checked: boolean;
  onCheck: (name: string) => void;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={`${item.name}を買った`}
      onPress={() => onCheck(item.name)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.check, checked && styles.checkOn]}>
        {checked ? <Text style={styles.checkMark}>✓</Text> : null}
      </View>
      <Text style={[styles.rowName, checked && styles.rowNameChecked]}>{item.name}</Text>
      <Text style={styles.rowAmount}>{item.g} g</Text>
    </Pressable>
  );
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
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  back: {
    paddingRight: spacing.xs,
  },
  backText: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    color: colors.textMuted,
  },
  pantryLink: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accent,
  },
  title: {
    flex: 1,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  rangeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rangeText: {
    flex: 1,
    gap: spacing.xs,
  },
  rangeLabel: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  rangeSummary: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  changeButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
  },
  changeText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.semibold,
    color: colors.accent,
  },
  low: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.noticeSoft,
  },
  lowDot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.notice,
  },
  lowText: {
    flex: 1,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.medium,
    color: colors.notice,
  },
  lowPercent: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.notice,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  toggleLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  track: {
    width: 44,
    height: 26,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    justifyContent: 'center',
    padding: 3,
  },
  trackOn: {
    backgroundColor: colors.accent,
  },
  knob: {
    width: 20,
    height: 20,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  knobOn: {
    alignSelf: 'flex-end',
  },
  notice: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  noticeTitle: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  noticeDetail: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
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
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  check: {
    width: 18,
    height: 18,
    borderRadius: radius.full,
    borderWidth: 1.4,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkMark: {
    fontSize: 11,
    lineHeight: 13,
    color: colors.surface,
  },
  rowName: {
    flex: 1,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  rowNameChecked: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  rowAmount: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  collapsed: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  collapsedText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.medium,
    color: colors.accent,
  },
  collapsedAction: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accent,
  },
  pressed: {
    opacity: 0.6,
  },
});
