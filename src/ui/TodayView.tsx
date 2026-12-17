/**
 * 今日のホーム(designs/130/03-today-calendar の ④)。
 *
 * 数字を出さない画面。主役はマスコットのカードで、その下に今日の3食が行で並ぶ。
 * 目標も残り kcal も出さない——決めるのはアプリで、利用者が読む数字ではない
 * (親 Issue #130)。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { MealType } from '../solver/types';
import { colors, typography } from '../theme';
import { MascotCard } from '../mascot';
import { MealSummaryRow, RecordCard } from './rows';

/** ホームに出す1食。3食ぶんを食の順で渡す。 */
export interface TodayMeal {
  mealType: MealType;
  name: string;
  /** レシピ詳細の行き先。申告した食事はレシピを持たないので null。 */
  recipeId: string | null;
}

export function TodayView({
  dateLabel,
  greeting,
  initial,
  notice,
  meals,
  onOpenMeal,
  onRecord,
  onOpenPlan,
}: {
  /** 「12月12日 金曜日」。 */
  dateLabel: string;
  /** 「こんばんは」。 */
  greeting: string;
  /** プロフィール名の1文字目。丸に入れる。 */
  initial: string;
  /** 一時的な知らせ(プロフィールを保存しました)。無いときは帯を出さない。 */
  notice?: string;
  meals: readonly TodayMeal[];
  onOpenMeal: (meal: TodayMeal) => void;
  onRecord: () => void;
  onOpenPlan: () => void;
}) {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        {notice !== undefined && (
          <View style={styles.notice}>
            <Text style={styles.noticeText}>{notice}</Text>
          </View>
        )}

        <View style={styles.header}>
          <View style={styles.greeting}>
            <Text style={styles.date}>{dateLabel}</Text>
            <Text style={styles.hello}>{greeting}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
        </View>

        <MascotCard />

        <View style={styles.sectionRow}>
          <Text style={styles.section}>今日の3食</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onOpenPlan}
            hitSlop={10}
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Text style={styles.link}>献立を見る ›</Text>
          </Pressable>
        </View>

        <View style={styles.meals}>
          {meals.map((meal) => (
            <MealSummaryRow
              key={meal.mealType}
              mealType={meal.mealType}
              name={meal.name}
              onPress={() => onOpenMeal(meal)}
            />
          ))}
        </View>

        <View style={styles.record}>
          <RecordCard onPress={onRecord} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.55,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 24,
  },
  notice: {
    marginBottom: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.accentSoft,
  },
  noticeText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accent,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 22,
  },
  greeting: {
    flex: 1,
  },
  date: {
    fontSize: 11,
    lineHeight: 16,
    color: colors.textMuted,
  },
  hello: {
    marginTop: 8,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
  },
  avatarText: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: typography.weight.semibold,
    color: colors.accent,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
    marginBottom: 12,
  },
  section: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: typography.weight.semibold,
    color: colors.textMuted,
  },
  link: {
    fontSize: 11,
    lineHeight: 16,
    color: colors.accent,
  },
  meals: {
    gap: 8,
  },
  record: {
    marginTop: 18,
  },
});
