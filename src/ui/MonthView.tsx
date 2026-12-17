/**
 * 月間カレンダー(designs/130/03-today-calendar の ⑤)。
 *
 * 数字を並べるのは日付だけで、その日の栄養は出さない。献立のある日は数字の下に
 * 短い印を置き、申告した日は琥珀にする(赤は使わない)。選んだ日は1枚のカードに
 * まとめ、3食の名前を札で見せる。カードが出せない日(献立が無い日)は、カードの
 * 位置にその旨を出す。
 *
 * 選んだ日は地ではなく枠で囲む。地を敷くと、下に置いた印(献立・申告)が地に沈んで
 * 見えなくなるため。今日だけは地を敷き、選ばれていても今日の見た目を優先する。
 * 日付の長押しは、その日の買い物リストを開く導線。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { MealType } from '../solver/types';
import { colors, typography } from '../theme';
import { formatDayLabel, formatMealType, type MonthCell } from '../plan/view';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'] as const;

/** 選んだ日のカード。 */
export interface MonthSummary {
  date: string;
  /** 「12月12日(金)」。 */
  dateLabel: string;
  mealCount: number;
  meals: readonly { mealType: MealType; name: string; recipeId: string | null }[];
}

export function MonthView({
  year,
  month,
  today,
  selected,
  weeks,
  summary,
  onPrevMonth,
  onNextMonth,
  onSelectDay,
  onOpenDay,
  onOpenMeal,
  onOpenShopping,
  onOpenNutrition,
}: {
  year: number;
  month: number;
  /** 今日。今日の枠だけ地を敷く。 */
  today: string;
  /** 選んでいる日。今日でなくても枠で囲む。 */
  selected: string;
  weeks: readonly (MonthCell | null)[][];
  summary: MonthSummary | null;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDay: (date: string) => void;
  onOpenDay: (date: string) => void;
  /** 日のカードの1食。レシピの食事は詳細へ、申告した食事は1日詳細へ。 */
  onOpenMeal: (date: string, meal: MonthSummary['meals'][number]) => void;
  /** その日の買い物リストへ。日付の長押しから入る。 */
  onOpenShopping: (date: string) => void;
  /** 栄養画面(#135)へ。デザイン ⑤ の右上の導線。 */
  onOpenNutrition: () => void;
}) {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.month}>
            {year}年{month}月
          </Text>
          <View style={styles.arrows}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="前の月"
              onPress={onPrevMonth}
              hitSlop={12}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={styles.arrow}>‹</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="次の月"
              onPress={onNextMonth}
              hitSlop={12}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.captionRow}>
          <Text style={styles.caption}>今月の献立</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onOpenNutrition}
            hitSlop={10}
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Text style={styles.captionLink}>今月の栄養 ›</Text>
          </Pressable>
        </View>

        <View style={styles.weekRow}>
          {WEEKDAYS.map((label) => (
            <Text key={label} style={styles.weekday}>
              {label}
            </Text>
          ))}
        </View>

        {weeks.map((week, index) => (
          <View key={index} style={styles.week}>
            {week.map((day, position) => {
              if (!day) return <View key={`blank-${position}`} style={styles.cell} />;
              return (
                <DayNumber
                  key={day.date}
                  day={day}
                  isToday={day.date === today}
                  isSelected={day.date === selected}
                  onPress={() => onSelectDay(day.date)}
                  onLongPress={() => onOpenShopping(day.date)}
                />
              );
            })}
          </View>
        ))}

        {summary ? (
          <View style={styles.card}>
            <View style={styles.cardHead}>
              <Text style={styles.cardDate}>{summary.dateLabel}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${summary.dateLabel}を開く`}
                onPress={() => onOpenDay(summary.date)}
                hitSlop={10}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.cardOpen}>開く ›</Text>
              </Pressable>
            </View>
            <Text style={styles.cardNote}>{summary.mealCount}食</Text>
            <View style={styles.chips}>
              {summary.meals.map((meal) => (
                <Pressable
                  key={meal.mealType}
                  accessibilityRole="button"
                  accessibilityLabel={`${formatMealType(meal.mealType)}の${meal.name}を開く`}
                  onPress={() => onOpenMeal(summary.date, meal)}
                  style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
                >
                  <Text style={styles.chipText} numberOfLines={1}>
                    {`${formatMealType(meal.mealType)[0]}${meal.name}`}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          // 献立の期間の外や、まだ組んでいない日。押しても何も出ないと壊れて見えるので、
          // カードの位置に「その日を選んだ」ことだけを返す。
          <View style={styles.card}>
            <Text style={styles.cardDate}>{formatDayLabel(selected)}</Text>
            <Text style={styles.cardNote}>この日は献立がありません</Text>
          </View>
        )}

        <Text style={styles.legend}>琥珀は、申告した日。</Text>
      </ScrollView>
    </View>
  );
}

function DayNumber({
  day,
  isToday,
  isSelected,
  onPress,
  onLongPress,
}: {
  day: MonthCell;
  isToday: boolean;
  isSelected: boolean;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const marked = day.cell !== null;
  const declared = day.cell?.declared ?? false;
  const markColor = declared ? colors.declared : colors.mark;
  return (
    <View style={styles.cell}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${day.dayOfMonth}日${marked ? 'の献立' : ''}`}
        accessibilityHint="長押しで、この日の買い物リストを開きます"
        accessibilityState={{ selected: isSelected }}
        onPress={onPress}
        onLongPress={onLongPress}
        style={({ pressed }) => [
          styles.pill,
          isToday && styles.pillToday,
          isSelected && !isToday && styles.pillSelected,
          pressed && styles.pressed,
        ]}
      >
        <Text
          style={[
            styles.dayNumber,
            !marked && styles.dayNumberOutside,
            isToday && styles.dayNumberToday,
            isSelected && !isToday && styles.dayNumberSelected,
          ]}
        >
          {day.dayOfMonth}
        </Text>
        {marked && (
          <View style={[styles.mark, { backgroundColor: isToday ? colors.surface : markColor }]} />
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  month: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  arrows: {
    flexDirection: 'row',
    gap: 20,
    paddingHorizontal: 6,
  },
  arrow: {
    fontSize: 20,
    lineHeight: 24,
    color: colors.textMuted,
  },
  captionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  captionLink: {
    fontSize: 11,
    lineHeight: 16,
    color: colors.accent,
  },
  caption: {
    marginTop: 8,
    fontSize: 11,
    lineHeight: 16,
    color: colors.textMuted,
  },
  weekRow: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 6,
  },
  weekday: {
    flex: 1,
    textAlign: 'center',
    fontSize: 10.5,
    lineHeight: 14,
    color: colors.textMuted,
  },
  week: {
    flexDirection: 'row',
    height: 54,
    alignItems: 'center',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
  },
  pill: {
    width: 48,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    // 選んだ日の枠を出す/消すで数字が動かないよう、枠の幅は常に取っておく。
    borderWidth: 2,
    borderColor: 'transparent',
  },
  pillToday: {
    backgroundColor: colors.accent,
  },
  pillSelected: {
    borderColor: colors.accent,
  },
  pressed: {
    opacity: 0.55,
  },
  dayNumber: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  dayNumberOutside: {
    color: colors.quiet,
  },
  dayNumberToday: {
    fontSize: 14,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
  },
  dayNumberSelected: {
    fontWeight: typography.weight.semibold,
    color: colors.accent,
  },
  mark: {
    marginTop: 4,
    width: 16,
    height: 3,
    borderRadius: 1.5,
  },
  card: {
    marginTop: 22,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  cardHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardDate: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  cardOpen: {
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.accent,
  },
  cardNote: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 16,
    color: colors.textMuted,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  chip: {
    maxWidth: 94,
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: colors.accentSoft,
  },
  chipText: {
    fontSize: 9.5,
    lineHeight: 13,
    fontWeight: typography.weight.medium,
    color: colors.accent,
  },
  legend: {
    marginTop: 34,
    fontSize: 9,
    lineHeight: 13,
    color: colors.quiet,
  },
});
