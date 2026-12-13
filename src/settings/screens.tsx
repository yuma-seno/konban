/**
 * 設定の画面(#135、デザイン designs/130/08-targets-settings の右)。
 *
 * 並べるのは、アカウント・からだのこと・プロフィール・データ削除だけ。
 * 同期や保存先の設定は作らない(親 Issue で決まっていない)。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';
import { TabBar, type TabKey } from '../ui/TabBar';

/** サインインしていないときの、名前の位置。 */
const SIGNED_OUT_NAME = 'ゲスト';

/**
 * サインイン済みのときの、名前の位置。
 *
 * 表示名は出さない。要求する権限は `drive.appdata` だけで、アカウントの名前も
 * メールアドレスも読めない(`src/data/auth.ts` の `DRIVE_APPDATA_SCOPE`)。
 */
const SIGNED_IN_NAME = 'サインイン済み';

/** サインアウトで何が起きるか。アカウント行のキャプションと確認ダイアログで言う。 */
export const SIGN_OUT_NOTE =
  '端末のデータは消え、Drive に残ったデータはまたサインインすれば戻せます。';

export function SettingsScreen({
  profileCount,
  bodyReady,
  signedIn,
  onOpenAccount,
  onOpenBody,
  onOpenProfiles,
  onSelectTab,
  onDelete,
}: {
  /** 保存済みプロフィールの人数。 */
  profileCount: number;
  /** 年齢と性別が入っていれば、目安を出せている。 */
  bodyReady: boolean;
  /** サインインしていれば、アカウント行はサインアウトの入口になる。 */
  signedIn: boolean;
  onOpenAccount: () => void;
  onOpenBody: () => void;
  onOpenProfiles: () => void;
  /** 下のタブ。設定はタブの1つなので、戻る矢印ではなくここから移る。 */
  onSelectTab: (tab: TabKey) => void;
  onDelete: () => void;
}) {
  const name = signedIn ? SIGNED_IN_NAME : SIGNED_OUT_NAME;

  return (
    <View style={styles.screen}>
      {/* 中身は伸び縮みする。下のタブは画面の下端に残す(小さい端末でも押せる)。 */}
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.heading}>設定</Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`アカウント(${name})`}
          onPress={onOpenAccount}
          style={({ pressed }) => [styles.accountCard, pressed && styles.pressed]}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarMark}>{signedIn ? '✓' : name.slice(0, 1)}</Text>
          </View>
          <View style={styles.accountText}>
            <Text style={styles.accountName}>{name}</Text>
            <Text style={styles.accountCaption}>
              {signedIn ? SIGN_OUT_NOTE : 'Google アカウントでログイン'}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>

        {!signedIn && (
          <Text style={styles.lead}>アカウントで入れば、{'\n'}どの端末でも続きから始まります。</Text>
        )}

        <Text style={styles.sectionLabel}>あなたの設定</Text>
        <Row
          label="からだのこと"
          value={bodyReady ? '目安を計算済み' : '未入力'}
          onPress={onOpenBody}
        />
        <Row label="プロフィール" value={`${profileCount}人`} onPress={onOpenProfiles} />

        <Text style={styles.sectionLabel}>データ</Text>
          <Row
            label="データを削除"
            note="アプリのデータと、この端末から消えます"
            tone="notice"
            onPress={onDelete}
          />
      </ScrollView>

      <TabBar active="settings" onSelect={onSelectTab} />
    </View>
  );
}

/** 1行。右側に今の値と矢印。 */
function Row({
  label,
  value,
  note,
  tone = 'normal',
  onPress,
}: {
  label: string;
  value?: string;
  note?: string;
  tone?: 'normal' | 'notice';
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={value === undefined ? label : `${label}(${value})`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, tone === 'notice' && styles.rowLabelNotice]}>{label}</Text>
        {note !== undefined && <Text style={styles.rowNote}>{note}</Text>}
      </View>
      {value !== undefined && <Text style={styles.rowValue}>{value}</Text>}
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.lg },
  heading: {
    fontSize: typography.size.heading,
    lineHeight: typography.lineHeight.heading,
    fontWeight: '600',
    color: colors.text,
  },
  accountCard: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarMark: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: '600',
    color: colors.accent,
  },
  accountText: { flex: 1, gap: spacing.xs },
  accountName: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: '600',
    color: colors.text,
  },
  accountCaption: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  lead: {
    marginTop: spacing.lg,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption + 4,
    color: colors.textMuted,
  },
  sectionLabel: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    marginBottom: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    minHeight: 56,
  },
  rowText: { flex: 1, gap: spacing.xs },
  rowLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  rowLabelNotice: { color: colors.notice },
  rowNote: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  rowValue: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  chevron: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    color: colors.textMuted,
  },
  pressed: { opacity: 0.85 },
});
