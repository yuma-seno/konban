/**
 * 栄養の画面(#135、デザイン designs/130/05-nutrition)。
 *
 * 「今日・今週・今月」の3つを切り替え、量ではなく充足率で見せる。ビタミン・
 * ミネラルは摂取量そのものに意味が読み取りにくく、足りているかどうかだけが
 * 判断材料になるため。食塩だけは「未満」の上限なので、赤ではなく琥珀と数字で扱う。
 *
 * 数字の組み立ては `src/nutrition/view.ts` が持つ。この画面は並べるだけにして、
 * 週・月の分母(期間の目標か、経過日数の目標か)を取り違えないようにする。
 *
 * データの読み込みはルート(`src/app/nutrition.tsx`)が持ち、ここは入力と選択中の
 * タブだけを受け取る。スクリーンショットの比較(`scripts/screenshots.mjs`)が、
 * 同じ部品をフィクスチャで描いて確かめるため。
 */
import { useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';
import { formatAmount, formatIntake, percentText } from './adequacy';
import {
  monthResultView,
  monthView,
  todayView,
  weekView,
  type NutrientRow,
  type NutritionInput,
} from './view';

/** 表示するタブ。 */
export type Tab = 'today' | 'week' | 'month';

/**
 * 栄養の画面。入力と選択中のタブを受け取って、タブの中身だけを描く。
 * 見出しとタブはルートが置くので、ここには含めない。
 */
export function NutritionScreen({
  tab,
  input,
  today,
  caption,
  onOpenMonthResult,
}: {
  tab: Tab;
  input: NutritionInput;
  today: string;
  caption: string;
  onOpenMonthResult: () => void;
}) {
  return <Content tab={tab} input={input} today={today} caption={caption} onOpenMonthResult={onOpenMonthResult} />;
}

/** 画面の見出し。「目標を変える」はプロフィールへ。 */
export function NutritionHeader({
  onBack,
  onChangeTargets,
}: {
  onBack: () => void;
  onChangeTargets: () => void;
}) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="戻る"
        onPress={onBack}
        hitSlop={8}
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
      >
        <Text style={styles.backLabel}>‹</Text>
      </Pressable>
      <Text style={styles.title}>栄養</Text>
      <Pressable
        accessibilityRole="button"
        onPress={onChangeTargets}
        hitSlop={8}
        style={({ pressed }) => [styles.headerLink, pressed && styles.pressed]}
      >
        <Text style={styles.headerLinkLabel}>目標を変える</Text>
      </Pressable>
    </View>
  );
}

/** 今日 / 今週 / 今月 の切り替え。 */
export function NutritionTabs({ value, onChange }: { value: Tab; onChange: (tab: Tab) => void }) {
  return <Tabs value={value} onChange={onChange} />;
}

const TABS: readonly { value: Tab; label: string }[] = [
  { value: 'today', label: '今日' },
  { value: 'week', label: '今週' },
  { value: 'month', label: '今月' },
];

function Content({
  tab,
  input,
  today,
  caption,
  onOpenMonthResult,
}: {
  tab: Tab;
  input: NutritionInput;
  today: string;
  caption: string;
  onOpenMonthResult: () => void;
}) {
  if (tab === 'today') return <TodayTab view={todayView(input, today)} caption={caption} />;
  if (tab === 'week') return <WeekTab view={weekView(input, today)} />;
  return <MonthTab view={monthView(input, today)} onOpenMonthResult={onOpenMonthResult} />;
}

function TodayTab({ view, caption }: { view: ReturnType<typeof todayView>; caption: string }) {
  const ratio = view.energy.actual / view.energy.target;
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.ringWrap}>
        <Ring ratio={ratio} size={168} thickness={10}>
          <Text style={styles.ringNumber}>{formatAmount(view.energy.actual)}</Text>
          <Text style={styles.ringUnit}>kcal</Text>
          <Text style={styles.ringTarget}>目標 {formatAmount(view.energy.target)}</Text>
        </Ring>
        <Text style={styles.remaining}>あと {formatAmount(view.energy.remaining)} kcal</Text>
      </View>

      <Text style={styles.caption}>{caption}</Text>

      {view.macros.map((row) => (
        <BarRow key={row.key} row={row} />
      ))}

      <View style={styles.pairCard}>
        {view.pair.map((row) => (
          <View key={row.key} style={styles.pairColumn}>
            <Text style={styles.pairLabel}>{row.label}</Text>
            <Text style={styles.pairValue}>
              {formatAmount(row.actual)} / {formatAmount(row.target)} {row.unit}
              {row.kind === 'limit' ? '未満' : ''}
            </Text>
            <Bar ratio={row.ratio} tone={row.kind === 'limit' && row.ratio > 1 ? 'amber' : 'accent'} />
          </View>
        ))}
      </View>

      <View style={styles.microColumns}>
        <MicroColumn title="ビタミン" rows={view.vitamins} />
        <MicroColumn title="ミネラル" rows={view.minerals} />
      </View>

      <Text style={styles.footnote}>目標は「日本人の食事摂取基準 2025」。{caption}。</Text>
    </ScrollView>
  );
}

function WeekTab({ view }: { view: ReturnType<typeof weekView> }) {
  // 棒の高さは「その日の目標」と実績の大きいほうを目一杯にする。目標の線を
  // 同じ物差しに載せるため、目標より大きい日があっても線が枠の外に出ない。
  const target = view.summary.days === 0 ? 0 : view.summary.paceTargets.kcal / view.summary.days;
  const max = Math.max(target, ...view.days.map((day) => day.energy), 1);
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.periodRow}>
        <Text style={styles.period}>{periodText(view.start, view.end)}</Text>
        <Text style={styles.periodNote}>残り{view.remainingDays}日</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>1日の kcal</Text>
          <Text style={styles.chartGoal}>目標 {formatAmount(Math.round(target))}</Text>
        </View>
        <View style={styles.chart}>
          <View style={styles.chartTargetRow}>
            <View style={styles.chartTargetLine} />
          </View>
          {view.days.map((day) => (
            <View key={day.date} style={styles.chartColumn}>
              <View style={styles.chartTrack}>
                <View
                  style={[
                    styles.chartBar,
                    { height: `${Math.min(100, (day.energy / max) * 100)}%` },
                    day.future && styles.chartBarFuture,
                  ]}
                />
              </View>
              <Text style={styles.chartLabel}>{day.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>充足率</Text>
      {view.rows.map((row) => (
        <BarRow key={row.key} row={row} showPercent />
      ))}

      <View style={styles.gapCard}>
        <View style={styles.gapHeader}>
          <Text style={styles.gapLabel}>7日の合計</Text>
          <Text style={styles.gapValue}>{formatSigned(view.totalGapKcal)} kcal</Text>
        </View>
        <Bar ratio={view.rows[0].ratio} />
      </View>
    </ScrollView>
  );
}

function MonthTab({
  view,
  onOpenMonthResult,
}: {
  view: ReturnType<typeof monthView>;
  onOpenMonthResult: () => void;
}) {
  const percent = Math.round(view.summary.ratios.kcal * 100);
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.periodRow}>
        <Text style={styles.period}>{periodText(view.first, view.last)}</Text>
        <Text style={styles.periodNote}>{view.elapsedDays}日経過</Text>
      </View>

      <View style={styles.monthCard}>
        <Text style={styles.monthCardLabel}>
          {view.month}月の合計（{view.elapsedDays}日分）
        </Text>
        <Text style={styles.monthCardValue}>{formatAmount(view.summary.totals.kcal)} kcal</Text>
        <Text style={styles.monthCardMeta}>
          {view.daysInMonth}日分の目標 {formatAmount(view.summary.targets.kcal)} kcal・{percent}%
        </Text>
        <Text style={styles.monthCardPace}>
          このペースなら、月末に {view.projectionPercent}%
        </Text>
      </View>

      <Text style={styles.sectionTitle}>栄養素ごと</Text>
      {view.summaryRows.map((row) => (
        <BarRow key={row.key} row={row} />
      ))}

      <MicroDetails rows={view.microRows} />

      {view.lowRows.length === 0 ? null : (
        <>
          <Text style={styles.sectionTitle}>少なめのもの</Text>
          {view.lowRows.map((row) => (
            <BarRow key={row.key} row={row} showPercent tone="amber" />
          ))}
        </>
      )}

      <Pressable
        accessibilityRole="button"
        onPress={onOpenMonthResult}
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.primaryButtonLabel}>月末のリザルトを見る</Text>
      </Pressable>
    </ScrollView>
  );
}

/**
 * ビタミン・ミネラルの月合計。21項目を開いたまま並べると、月のタブが長くなり
 * すぎて「少なめのもの」に届かない。閉じておいて、必要なら開く(デザイン 05 の
 * 「ほか 7項目 ▾」と同じ扱い)。
 */
function MicroDetails({ rows }: { rows: NutrientRow[] }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.microDetails}>
      <Pressable
        accessibilityRole="button"
        onPress={() => setOpen((current) => !current)}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.microDetailsLabel}>
          ほか {rows.length}項目 {open ? '▴' : '▾'}
        </Text>
      </Pressable>
      {open &&
        rows.map((row) => <BarRow key={row.key} row={row} />)}
    </View>
  );
}

/** ビタミン・ミネラルの2列。デザイン 05 の「名前 実績 / 基準 単位」の並び。 */
function MicroColumn({ title, rows }: { title: string; rows: ReturnType<typeof todayView>['vitamins'] }) {
  return (
    <View style={styles.microColumn}>
      <Text style={styles.microTitle}>{title}</Text>
      {rows.map((row) => (
        <View key={row.nutrient} style={styles.microRow}>
          <Text style={styles.microName}>{row.label}</Text>
          <Text style={styles.microValue}>{formatIntake(row)}</Text>
        </View>
      ))}
    </View>
  );
}

/** 見出しの左にラベル、右に実績 / 目標、下に棒。 */
function BarRow({ row, showPercent = false, tone }: { row: NutrientRow; showPercent?: boolean; tone?: 'accent' | 'amber' }) {
  const amber = tone === 'amber' || (row.kind === 'limit' && row.ratio > 1);
  return (
    <View style={styles.barRow}>
      <View style={styles.barHeader}>
        <Text style={styles.barLabel}>{row.label}</Text>
        <Text style={[styles.barValue, amber && styles.amberText]}>
          {showPercent
            ? percentText(row.ratio)
            : `${formatAmount(row.actual)} / ${formatAmount(row.target)} ${row.unit}${
                row.kind === 'limit' ? '未満' : ''
              }`}
        </Text>
      </View>
      <Bar ratio={row.ratio} tone={amber ? 'amber' : 'accent'} />
    </View>
  );
}

/** 充足率の棒。100% を超えた分は満タンで止める(上限の食塩だけは超過を色で示す)。 */
function Bar({ ratio, tone = 'accent' }: { ratio: number; tone?: 'accent' | 'amber' }) {
  const width = `${Math.min(100, Math.max(0, ratio * 100))}%` as const;
  return (
    <View style={styles.barTrack}>
      <View
        style={[
          styles.barFill,
          { width },
          tone === 'amber' ? styles.barAmber : styles.barAccent,
        ]}
      />
    </View>
  );
}

/**
 * エネルギーの円。SVG を使わず、円周を等分した目盛りで描く。
 *
 * 塗る目盛りの数 = `round(ratio × 目盛り数)` なので、弧の長さは比率に比例する
 * (0%で0個、50%で半分、100%で全部)。角度を計算して1本の弧を回す作りは、
 * クリップした半円の中で回すことになって回転角と見える長さが比例しない。
 *
 * 目盛りは少し重ねてあるので、120個並べると継ぎ目の無いリングに見える。
 */
const RING_SEGMENTS = 120;

function Ring({
  ratio,
  size,
  thickness,
  children,
}: {
  ratio: number;
  size: number;
  thickness: number;
  children: ReactNode;
}) {
  const filled = Math.round(Math.min(1, Math.max(0, ratio)) * RING_SEGMENTS);
  // 1目盛りぶんの弧の長さに少し足して、目盛りの間を埋める。
  const segmentWidth = (Math.PI * (size - thickness)) / RING_SEGMENTS + 1;

  return (
    <View style={{ width: size, height: size }}>
      {Array.from({ length: RING_SEGMENTS }, (_, index) => (
        <View
          key={index}
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: size,
            height: size,
            alignItems: 'center',
            transform: [{ rotate: `${(index / RING_SEGMENTS) * 360}deg` }],
          }}
        >
          <View
            style={{
              width: segmentWidth,
              height: thickness,
              borderRadius: thickness / 2,
              backgroundColor: index < filled ? colors.accent : colors.accentSoft,
            }}
          />
        </View>
      ))}
      <View style={[styles.ringCenter, { width: size, height: size }]}>{children}</View>
    </View>
  );
}

/** 年齢・性別が未入力のときの案内。基準値を作れないので、数字を出さない。 */
export function MissingBodyNotice({ onChangeTargets }: { onChangeTargets: () => void }) {
  return (
    <Notice text="ビタミン・ミネラルの充足率は、年齢と性別で基準値が変わります。">
      <Pressable
        accessibilityRole="button"
        onPress={onChangeTargets}
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.primaryButtonLabel}>からだのことを入れる</Text>
      </Pressable>
    </Notice>
  );
}

function Tabs({ value, onChange }: { value: Tab; onChange: (tab: Tab) => void }) {
  return (
    <View style={styles.tabs}>
      {TABS.map((tab) => {
        const selected = tab.value === value;
        return (
          <Pressable
            key={tab.value}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(tab.value)}
            style={({ pressed }) => [styles.tab, selected && styles.tabSelected, pressed && styles.pressed]}
          >
            <Text style={[styles.tabLabel, selected && styles.tabLabelSelected]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** 読み込み中・失敗・入力待ちの共通の見た目。 */
export function Notice({
  text,
  busy = false,
  children,
}: {
  text: string;
  busy?: boolean;
  children?: ReactNode;
}) {
  return (
    <View style={styles.notice}>
      {busy && <ActivityIndicator color={colors.accent} />}
      <Text style={styles.noticeText}>{text}</Text>
      {children}
    </View>
  );
}

/**
 * 「30代・女性」。基準値をどの区分で引いたかを注記に出す。
 * 活動量は保存していない(目標 kcal にだけ効く入力なので)ので、ここには出さない。
 */
export function captionOf(profile: { sex: 'male' | 'female' | null; age: number | null }): string {
  const age = profile.age ?? 30;
  const decade = age >= 75 ? '70代以上' : `${Math.floor(age / 10) * 10}代`;
  return `${decade}・${profile.sex === 'male' ? '男性' : '女性'}`;
}

/** 「12月8日〜12月14日」。年は省く(今週・今月しか出さない)。 */
export function periodText(start: string, end: string): string {
  const [, sm, sd] = start.split('-').map(Number);
  const [, em, ed] = end.split('-').map(Number);
  return `${sm}月${sd}日〜${em}月${ed}日`;
}

/** 符号つきの kcal。合計の差であることを読み取れるようにする。 */
function formatSigned(value: number): string {
  if (value === 0) return '±0';
  return `${value > 0 ? '+' : '-'}${formatAmount(Math.abs(value))}`;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  backButton: { paddingRight: spacing.sm },
  backLabel: { fontSize: typography.size.heading, lineHeight: typography.lineHeight.heading, color: colors.text },
  title: {
    flex: 1,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  headerLink: { paddingVertical: spacing.xs },
  headerLinkLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
    gap: spacing.xs,
  },
  tab: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.full, alignItems: 'center' },
  tabSelected: { backgroundColor: colors.surface },
  tabLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  tabLabelSelected: { color: colors.text, fontWeight: typography.weight.semibold },
  ringWrap: { alignItems: 'center', marginTop: spacing.xl },
  ringCenter: { position: 'absolute', top: 0, alignItems: 'center', justifyContent: 'center' },
  ringNumber: {
    fontSize: typography.size.display,
    lineHeight: typography.lineHeight.display,
    fontWeight: typography.weight.bold,
    color: colors.number,
  },
  ringUnit: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  ringTarget: {
    marginTop: spacing.xs,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  remaining: {
    marginTop: spacing.md,
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  caption: {
    marginTop: spacing.xs,
    alignSelf: 'center',
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  barRow: { marginTop: spacing.md },
  barHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  barLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  barValue: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.number,
  },
  amberText: { color: colors.notice },
  barTrack: {
    marginTop: spacing.xs,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  barFill: { height: 8, borderRadius: radius.full },
  barAccent: { backgroundColor: colors.accent },
  barAmber: { backgroundColor: colors.notice },
  pairCard: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  pairColumn: { flex: 1 },
  pairLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  pairValue: {
    marginTop: spacing.xs,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.number,
  },
  microColumns: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.xl },
  microColumn: { flex: 1 },
  microTitle: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.semibold,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  microRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  microName: {
    flexShrink: 1,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  microValue: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  footnote: {
    marginTop: spacing.lg,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  microDetails: { marginTop: spacing.md },
  microDetailsLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  periodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: spacing.sm,
  },
  period: { fontSize: typography.size.body, lineHeight: typography.lineHeight.body, color: colors.textMuted },
  periodNote: { fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption, color: colors.textMuted },
  card: { marginTop: spacing.md, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  chartTitle: { fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption, color: colors.textMuted },
  chartGoal: { fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption, color: colors.textMuted },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    height: 150,
    marginTop: spacing.md,
    paddingTop: spacing.md,
  },
  chartColumn: { flex: 1, alignItems: 'center', height: '100%', justifyContent: 'flex-end' },
  chartTrack: { width: '100%', height: 120, justifyContent: 'flex-end' },
  chartTargetRow: { position: 'absolute', left: 0, right: 0, top: spacing.md + 120 * 0.05, alignItems: 'center' },
  chartTargetLine: { width: '100%', borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.textMuted },
  chartBar: { width: '100%', borderTopLeftRadius: radius.sm, borderTopRightRadius: radius.sm, backgroundColor: colors.accent },
  chartBarFuture: { backgroundColor: colors.accentSoft },
  chartLabel: {
    marginTop: spacing.xs,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  sectionTitle: {
    marginTop: spacing.xl,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  gapCard: { marginTop: spacing.xl, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface },
  gapHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  gapLabel: { fontSize: typography.size.body, lineHeight: typography.lineHeight.body, color: colors.text },
  gapValue: { fontSize: typography.size.body, lineHeight: typography.lineHeight.body, color: colors.number },
  monthCard: { marginTop: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.accentSoft },
  monthCardLabel: { fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption, color: colors.textMuted },
  monthCardValue: {
    marginTop: spacing.xs,
    fontSize: typography.size.heading,
    lineHeight: typography.lineHeight.heading,
    fontWeight: typography.weight.bold,
    color: colors.number,
  },
  monthCardMeta: { marginTop: spacing.sm, fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption, color: colors.text },
  monthCardPace: { marginTop: spacing.xs, fontSize: typography.size.body, lineHeight: typography.lineHeight.body, color: colors.text },
  primaryButton: {
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  primaryButtonLabel: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
  },
  pressed: { opacity: 0.7 },
  notice: { padding: spacing.lg, gap: spacing.md },
  noticeText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
});

/**
 * 月末のリザルト。月を通した充足率を1画面に畳む。日ごとに見せないのは、
 * 日々の細かい上下より「1か月で足りていたか」が次の月の献立に効くから。
 * 繰り越しはしない(#130)ので、ここは振り返りだけを出す。
 */
export function MonthResultScreen({
  input,
  date,
  onBack,
  onGoHome,
}: {
  input: NutritionInput;
  date: string;
  onBack: () => void;
  onGoHome: () => void;
}) {
  const view = monthResultView(input, date);
  const names = view.shortfalls.map((row) => row.label);
  return (
    <>
      <ResultHeader month={view.month} onBack={onBack} />
      <ScrollView contentContainerStyle={resultStyles.content}>
      <View style={resultStyles.hero}>
        <Text style={resultStyles.heroLabel}>
          {view.month}月、{view.basisDays}日分の
        </Text>
        <Text style={resultStyles.heroPercent}>{percentText(view.percent / 100)}</Text>
        <Text style={resultStyles.heroRange}>
          {periodText(view.first, view.last)}
        </Text>
      </View>

      <View style={resultStyles.grid}>
        {view.rows.map((row) => (
          <View key={row.key} style={resultStyles.gridCell}>
            <Text style={resultStyles.gridLabel}>{row.label}</Text>
            <Text style={resultStyles.gridValue}>{percentText(row.ratio)}</Text>
          </View>
        ))}
      </View>

      <View style={resultStyles.card}>
        <Text style={resultStyles.cardLabel}>足りなかったのは</Text>
        <Text style={resultStyles.cardTitle}>
          {names.length === 0 ? 'とくにありません。' : names.join(' と ')}
        </Text>
        <Text style={resultStyles.cardNote}>足りなかった分は、翌月の献立で返します。繰り越しはしません。</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onGoHome}
        style={({ pressed }) => [resultStyles.primaryButton, pressed && resultStyles.pressed]}
      >
        <Text style={resultStyles.primaryButtonLabel}>翌月の献立へ</Text>
      </Pressable>

        <Text style={resultStyles.footnote}>
          {view.elapsedDays}日分の実績を、{view.elapsedDays}日分の目標と比べています。
        </Text>
      </ScrollView>
    </>
  );
}

function ResultHeader({ month, onBack }: { month: number; onBack: () => void }) {
  return (
    <View style={resultStyles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="戻る"
        onPress={onBack}
        hitSlop={8}
        style={({ pressed }) => [resultStyles.backButton, pressed && resultStyles.pressed]}
      >
        <Text style={resultStyles.backLabel}>‹</Text>
      </Pressable>
      <Text style={resultStyles.title}>{month}月のリザルト</Text>
    </View>
  );
}

const resultStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  backButton: { paddingRight: spacing.sm },
  backLabel: { fontSize: typography.size.heading, lineHeight: typography.lineHeight.heading, color: colors.text },
  title: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  hero: {
    marginTop: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
  },
  heroLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accentSoft,
  },
  heroPercent: {
    marginTop: spacing.sm,
    fontSize: 56,
    lineHeight: 64,
    fontWeight: typography.weight.bold,
    color: colors.surface,
  },
  heroRange: {
    marginTop: spacing.lg,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accentSoft,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.lg, gap: spacing.md },
  gridCell: { width: '46%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  gridLabel: { fontSize: typography.size.body, lineHeight: typography.lineHeight.body, color: colors.textMuted },
  gridValue: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.number,
  },
  card: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    gap: spacing.sm,
  },
  cardLabel: { fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption, color: colors.textMuted },
  cardTitle: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  cardBody: { fontSize: typography.size.body, lineHeight: typography.lineHeight.body, color: colors.text },
  cardNote: { fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption, color: colors.textMuted },
  primaryButton: {
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  primaryButtonLabel: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
  },
  pressed: { opacity: 0.7 },
  footnote: {
    marginTop: spacing.md,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  notice: { padding: spacing.lg, gap: spacing.md },
  noticeText: { fontSize: typography.size.body, lineHeight: typography.lineHeight.body, color: colors.textMuted },
});
