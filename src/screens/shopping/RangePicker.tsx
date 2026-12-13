/**
 * 買い物の範囲選択(画面 06 の右)。日付を2回タップさせない。
 *
 * 長押しした日を端にして、そのまま指を動かすと範囲が伸びる。短く触れただけなら
 * その日1日ぶん。指の位置から日付を出すのはこの部品の仕事で、日付の並びと範囲の
 * 決め方は `src/shopping/select.ts` が持つ。
 */
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';

import type { ShoppingRange } from '../../shopping/list';
import { addDays } from '../../solver/model';
import {
  dayAtPoint,
  monthCells,
  selectionRange,
  type DaySelection,
  type GridBox,
} from '../../shopping/select';
import { colors, radius, spacing, typography } from '../../theme';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'] as const;

/** 日付1つの高さ。指の位置から行を出すのに使う。 */
const CELL_HEIGHT = 44;

/** 格子の余白。指の位置を格子上の座標に直すときにも同じ値を使う。 */
const GRID_PADDING = spacing.xl;
const GRID_PADDING_TOP = spacing.xs;

export interface RangeSummary {
  /** 「12月12日 〜 12月14日」。 */
  rangeLabel: string;
  /** 「3日分 ・ 18品 ・ 調味料を除く」。 */
  summary: string;
  /** 何が入るかの例。 */
  preview: string[];
  /** 「ほか 14品 ・ 調味料 6品は省略」。 */
  more: string;
}

export interface RangePickerProps {
  range: ShoppingRange;
  summary: RangeSummary;
  onCommit: (range: ShoppingRange) => void;
  onCancel: () => void;
}

export function RangePicker({ range, summary, onCommit, onCancel }: RangePickerProps) {
  const [month, setMonth] = useState(range.from.slice(0, 7));
  const [selection, setSelection] = useState<DaySelection>({
    anchor: range.from,
    hover: range.to,
  });
  const gridRef = useRef<ComponentRef<typeof View>>(null);
  const [box, setBox] = useState<GridBox | null>(null);

  const cells = monthCells(month);
  const chosen = selectionRange(selection);

  /** 格子が画面のどこにあるかを測る。指の位置は画面座標で来るので、その差で日付を出す。 */
  function measureGrid() {
    gridRef.current?.measureInWindow((x, y, width) =>
      setBox({
        x: x + GRID_PADDING,
        y: y + GRID_PADDING_TOP,
        width: width - GRID_PADDING * 2,
      }),
    );
  }

  function dayAt(event: GestureResponderEvent): string | null {
    if (!box) return null;
    const { pageX, pageY } = event.nativeEvent;
    return dayAtPoint({ x: pageX, y: pageY }, box, cells, CELL_HEIGHT);
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          onPress={onCancel}
          hitSlop={8}
          style={({ pressed }) => [styles.headerSide, pressed && styles.pressed]}
        >
          <Text style={styles.cancel}>キャンセル</Text>
        </Pressable>
        <Text style={styles.headerTitle}>範囲を選ぶ</Text>
        <View style={styles.headerSide} />
      </View>

      <View style={styles.guide}>
        <Text style={styles.guideText}>長押ししたまま、指を動かして調整できます</Text>
      </View>

      <View style={styles.monthRow}>
        <Text style={styles.monthLabel}>{formatMonth(month)}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="前の月"
          onPress={() => setMonth(previousMonth(month))}
          hitSlop={8}
          style={({ pressed }) => [styles.monthStep, pressed && styles.pressed]}
        >
          <Text style={styles.monthStepText}>‹</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="次の月"
          onPress={() => setMonth(nextMonth(month))}
          hitSlop={8}
          style={({ pressed }) => [styles.monthStep, pressed && styles.pressed]}
        >
          <Text style={styles.monthStepText}>›</Text>
        </Pressable>
      </View>

      <View style={styles.weekdays}>
        {WEEKDAYS.map((weekday) => (
          <Text key={weekday} style={styles.weekday}>
            {weekday}
          </Text>
        ))}
      </View>

      <View
        ref={gridRef}
        style={styles.grid}
        onLayout={measureGrid}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={(event) => {
          const day = dayAt(event);
          if (day) setSelection({ anchor: day, hover: day });
        }}
        onResponderMove={(event) => {
          const day = dayAt(event);
          if (day) setSelection((current) => ({ ...current, hover: day }));
        }}
      >
        {cells.map((day, index) => {
          const selected = day !== null && day >= chosen.from && day <= chosen.to;
          return (
            <View key={day ?? `empty-${index}`} style={styles.cell}>
              {day === null ? null : (
                <View
                  style={[
                    styles.day,
                    selected && styles.daySelected,
                    day === chosen.from && styles.dayStart,
                    day === chosen.to && styles.dayEnd,
                  ]}
                >
                  <Text style={[styles.dayText, selected && styles.dayTextSelected]}>
                    {Number(day.slice(8, 10))}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.sheet}>
        <View style={styles.grabber} />
        <Text style={styles.sheetTitle}>{summary.rangeLabel}</Text>
        <Text style={styles.sheetSummary}>{summary.summary}</Text>
        {summary.preview.map((line) => (
          <Text key={line} style={styles.sheetPreview}>
            {line}
          </Text>
        ))}
        <Text style={styles.sheetMore}>{summary.more}</Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => onCommit(selectionRange(selection))}
          style={({ pressed }) => [styles.primary, pressed && styles.pressed]}
        >
          <Text style={styles.primaryText}>この範囲でリストを作る</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => setSelection({ anchor: selection.anchor, hover: selection.anchor })}
          style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryText}>日付を選び直す</Text>
        </Pressable>
        <Text style={styles.footnote}>タップで、その日だけ。</Text>
      </View>
    </View>
  );
}

/** `2025-12` を「2025年12月」にする。 */
function formatMonth(month: string): string {
  return `${month.slice(0, 4)}年${Number(month.slice(5, 7))}月`;
}

function previousMonth(month: string): string {
  return addDays(`${month}-01`, -1).slice(0, 7);
}

function nextMonth(month: string): string {
  const [year, monthNumber] = month.split('-').map(Number);
  const next = monthNumber === 12 ? `${year + 1}-01` : `${year}-${`${monthNumber + 1}`.padStart(2, '0')}`;
  return next;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerSide: {
    width: 96,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  cancel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  guide: {
    marginHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  guideText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accent,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  monthLabel: {
    flex: 1,
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  monthStep: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  monthStepText: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    color: colors.textMuted,
  },
  weekdays: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
  },
  weekday: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: GRID_PADDING,
    paddingTop: GRID_PADDING_TOP,
  },
  cell: {
    width: `${100 / 7}%`,
    height: CELL_HEIGHT,
    justifyContent: 'center',
  },
  day: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daySelected: {
    backgroundColor: colors.accentSoft,
  },
  dayStart: {
    borderTopLeftRadius: radius.md,
    borderBottomLeftRadius: radius.md,
  },
  dayEnd: {
    borderTopRightRadius: radius.md,
    borderBottomRightRadius: radius.md,
  },
  dayText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  dayTextSelected: {
    fontWeight: typography.weight.semibold,
    color: colors.accent,
  },
  sheet: {
    flex: 1,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    marginBottom: spacing.sm,
  },
  sheetTitle: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  sheetSummary: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  sheetPreview: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  sheetMore: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  primary: {
    marginTop: spacing.md,
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  primaryText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
  },
  secondary: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  secondaryText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  footnote: {
    textAlign: 'center',
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  pressed: {
    opacity: 0.6,
  },
});
