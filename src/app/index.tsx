/**
 * 起動して最初に出る画面(親 Issue §3.2)。
 *
 * プロフィールがまだ無ければ初期設定(§3.1)へ送り、保存済みなら月間俯瞰を出す。
 * 献立が無い(または今日が期間の外)ときは、この画面を開いた時点で今日から28日を
 * 組んで保存する(`usePlanView` → `ensurePlanForDate`)。
 *
 * 日次の乖離は淡い表現で示す。達成感が先の画面なので、警告色も「未達」の強調も
 * 置かない(親 Issue §3.2)。
 *
 * ここが画面群の入口でもある。買い物リスト(§3.4)と栄養(#135)、プロフィールの編集(§3.1)、
 * 設定(#135)へは、この画面の上端の導線から入る。プロフィールは未保存なら `Redirect` で
 * ようこそ画面(#135)へ送るが、保存済みだとその `Redirect` は走らないので、編集に戻る道は
 * この導線だけになる。
 */
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { usePlanView, type PlanScreenData } from '../plan/usePlanView';
import {
  calendarWeeks,
  dayCells,
  formatGap,
  formatKcal,
  formatPeriodLabel,
  type DayCell,
} from '../plan/view';
import { colors, radius, spacing, typography } from '../theme';

/** 日曜始まりの見出し。カレンダーの並び(`calendarWeeks`)と合わせる。 */
const WEEKDAY_LABELS = ['日', '月', '火', '水', '木', '金', '土'];

export default function HomeScreen() {
  const view = usePlanView();
  // プロフィール画面は保存のあと `?saved=1` を付けてこの画面へ移ってくる。移動先でも
  // 保存できたことが分かるよう、そのときだけ知らせを出す。
  const justSaved = useLocalSearchParams<{ saved?: string }>().saved === '1';

  // プロフィールが無いのは初回。ようこそ画面(Google で続ける)から始める。
  if (view.kind === 'no-profile') return <Redirect href="/start" />;

  return (
    <Shell>
      <NavLinks />
      {view.kind === 'loading' && <Notice text="献立を用意しています" busy />}
      {view.kind === 'failed' && <Notice text={view.message} />}
      {view.kind === 'ready' && <MonthOverview data={view.data} justSaved={justSaved} />}
    </Shell>
  );
}

/**
 * ほかの画面への入口。買い物リスト(§3.4)とプロフィールの編集(§3.1)。
 *
 * 画面内のヘッダーに置くのは、献立の読み込みが失敗しても行き止まりにしないため
 * (献立を組めないときでも、目標を変えるためにプロフィールを開ける必要がある)。
 */
function NavLinks() {
  return (
    <View style={styles.navRow}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="買い物リストを開く"
        onPress={() => router.push('/shopping')}
        style={({ pressed }) => [styles.nav, pressed && styles.pressed]}
      >
        <Text style={styles.navText}>買い物リスト</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="栄養を見る"
        onPress={() => router.push('/nutrition')}
        style={({ pressed }) => [styles.nav, pressed && styles.pressed]}
      >
        <Text style={styles.navText}>栄養</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="プロフィールを編集する"
        onPress={() => router.push('/profile')}
        style={({ pressed }) => [styles.nav, pressed && styles.pressed]}
      >
        <Text style={styles.navText}>プロフィール</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="設定を開く"
        onPress={() => router.push('/settings')}
        style={({ pressed }) => [styles.nav, pressed && styles.pressed]}
      >
        <Text style={styles.navText}>設定</Text>
      </Pressable>
    </View>
  );
}

function MonthOverview({ data, justSaved }: { data: PlanScreenData; justSaved: boolean }) {
  const cells = dayCells(data.plan, data.profile.targets);
  const weeks = calendarWeeks(cells);
  const first = cells[0];
  const last = cells[cells.length - 1];

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {justSaved ? <Text style={styles.savedNotice}>プロフィールを保存しました。</Text> : null}
      <Text style={styles.title}>{data.profile.name}さんの献立</Text>
      {first && last && (
        <Text style={styles.period}>{formatPeriodLabel(first.date, last.date)}</Text>
      )}

      {/* 生成時の注意書き(プロフィールの条件外の固定)。初回生成では普通は空。 */}
      {data.warnings.map((warning) => (
        <Text key={warning} style={styles.warning}>
          {warning}
        </Text>
      ))}

      <Text style={styles.legend}>数字は1日の合計 kcal と、目標との差です。</Text>

      <View style={styles.weekdayRow}>
        {WEEKDAY_LABELS.map((label) => (
          <Text key={label} style={styles.weekday}>
            {label}
          </Text>
        ))}
      </View>

      {weeks.map((week, index) => (
        <View key={index} style={styles.week}>
          {week.map((cell, position) =>
            cell ? (
              <DayCard key={cell.date} cell={cell} />
            ) : (
              <View key={`blank-${position}`} style={styles.cell} />
            ),
          )}
        </View>
      ))}
    </ScrollView>
  );
}

function DayCard({ cell }: { cell: DayCell }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${cell.dayOfMonth}日の献立を開く`}
      onPress={() => router.push(`/day/${cell.date}`)}
      style={({ pressed }) => [styles.cell, styles.day, pressed && styles.dayPressed]}
    >
      <Text style={styles.dayNumber}>{cell.dayOfMonth}</Text>
      <Text style={styles.dayKcal}>{formatKcal(cell.actual.kcal)}</Text>
      <Text style={styles.dayGap}>{formatGap(cell.gap.kcal)}</Text>
    </Pressable>
  );
}

/** 読み込み中と失敗の共通の見た目。 */
function Notice({ text, busy = false }: { text: string; busy?: boolean }) {
  return (
    <View style={styles.notice}>
      {busy && <ActivityIndicator color={colors.accent} />}
      <Text style={styles.noticeText}>{text}</Text>
    </View>
  );
}

/** 画面の地とステータスバー。 */
function Shell({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  navRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  nav: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
  },
  navText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  pressed: {
    opacity: 0.5,
  },
  title: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  savedNotice: {
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  period: {
    marginTop: spacing.xs,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  warning: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.noticeSoft,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.notice,
  },
  legend: {
    marginTop: spacing.lg,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  weekdayRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  weekday: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  week: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  cell: {
    flex: 1,
  },
  day: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  dayPressed: {
    backgroundColor: colors.accentSoft,
  },
  dayNumber: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  dayKcal: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.number,
  },
  dayGap: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  notice: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.sm,
  },
  noticeText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
