/**
 * プロフィール(画面 07 の右)。家族ぶんの一覧と、いま献立を組んでいる相手
 * (親 Issue §3.1)。
 *
 * 選んだ1人だけが「表示中」になる。献立と買い物リストはこの1人ぶんだけを持つので、
 * 家族の人数が増えても、画面に出る行は増えない。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../../theme';

export interface ProfileCard {
  id: string;
  name: string;
  kcal: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  /** 避けたい食材・アレルギー。 */
  avoidTags: string[];
  /** いま献立を組んでいる相手。 */
  active: boolean;
}

export interface ProfileListScreenProps {
  profiles: ProfileCard[];
  onSelect: (id: string) => void;
  onAdd: () => void;
  onEdit: () => void;
  onRebuild: () => void;
  onBack: () => void;
}

export function ProfileListScreen({
  profiles,
  onSelect,
  onAdd,
  onEdit,
  onRebuild,
  onBack,
}: ProfileListScreenProps) {
  const active = profiles.find((profile) => profile.active) ?? profiles[0] ?? null;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="設定に戻る"
          onPress={onBack}
          style={({ pressed }) => [styles.headerSide, pressed && styles.pressed]}
        >
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>プロフィール</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="プロフィールを編集する"
          onPress={onEdit}
          style={({ pressed }) => [styles.headerSide, pressed && styles.pressed]}
        >
          <Text style={styles.edit}>編集</Text>
        </Pressable>
      </View>

      {profiles.map((profile) => (
        <Pressable
          key={profile.id}
          accessibilityRole="button"
          accessibilityState={{ selected: profile.active }}
          onPress={() => onSelect(profile.id)}
          style={({ pressed }) => [
            styles.card,
            profile.active && styles.cardActive,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile.name.slice(0, 1)}</Text>
          </View>
          <View style={styles.cardText}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.meta}>{kcalLabel(profile.kcal)}</Text>
          </View>
          {profile.active ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>表示中</Text>
            </View>
          ) : null}
        </Pressable>
      ))}

      {profiles.length === 0 ? (
        <Text style={styles.note}>
          まだプロフィールがありません。下の「家族を追加」から作れます。
        </Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        onPress={onAdd}
        style={({ pressed }) => [styles.add, pressed && styles.pressed]}
      >
        <Text style={styles.addText}>+ 家族を追加</Text>
      </Pressable>

      {active ? <Targets profile={active} /> : null}

      <Text style={styles.note}>プロフィールごとに、献立と買い物リストを持ちます。</Text>

      {active ? (
        <Pressable
          accessibilityRole="button"
          onPress={onRebuild}
          style={({ pressed }) => [styles.rebuild, pressed && styles.pressed]}
        >
          <Text style={styles.rebuildText}>この人の献立を組み直す</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

/** 選んでいる人の1日の目安。PFC は kcal に占める割合で並べる。 */
function Targets({ profile }: { profile: ProfileCard }) {
  const bars = [
    { label: 'たんぱく質', g: profile.proteinG, kcal: profile.proteinG * 4 },
    { label: '脂質', g: profile.fatG, kcal: profile.fatG * 9 },
    { label: '炭水化物', g: profile.carbsG, kcal: profile.carbsG * 4 },
  ];

  return (
    <View style={styles.targets}>
      <Text style={styles.targetsTitle}>{profile.name}さんの目安</Text>

      <View style={styles.targetsCard}>
        {bars.map((bar) => {
          const share = profile.kcal > 0 ? Math.round((bar.kcal / profile.kcal) * 100) : 0;
          return (
            <View key={bar.label} style={styles.bar}>
              <View style={styles.barLabels}>
                <Text style={styles.barLabel}>{bar.label}</Text>
                <Text style={styles.barValue}>
                  {bar.g} g ・ {share}%
                </Text>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${Math.min(100, share)}%` }]} />
              </View>
            </View>
          );
        })}

        {profile.avoidTags.length > 0 ? (
          <View style={styles.tags}>
            <Text style={styles.tagLabel}>避けたい</Text>
            {profile.avoidTags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </View>
  );
}

/** 「1,900 kcal」。 */
function kcalLabel(kcal: number): string {
  return `${kcal.toLocaleString('ja-JP')} kcal`;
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardActive: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    color: colors.accent,
  },
  cardText: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  meta: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  badge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  badgeText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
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
  targets: {
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  targetsTitle: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.semibold,
    color: colors.textMuted,
  },
  targetsCard: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bar: {
    gap: spacing.xs,
  },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  barLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.text,
  },
  barValue: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  track: {
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
    overflow: 'hidden',
  },
  fill: {
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  tags: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  tag: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
  },
  tagText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accent,
  },
  note: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  rebuild: {
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
  },
  rebuildText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.semibold,
    color: colors.accent,
  },
  pressed: {
    opacity: 0.6,
  },
});
