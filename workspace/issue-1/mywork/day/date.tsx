/**
 * 1日詳細(親 Issue §3.2)。月間俯瞰のカードをタップすると開く。
 *
 * 枠ごとにレシピ名・栄養・調理時間・手順を出す。申告した食事(`recipeId` が null)は
 * 申告名(`label`)と「申告」の印を出し、調理時間と手順は無い。申告・選び直し・
 * 買い物リストへの導線は別の子 Issue がこの画面に載せる。
 */
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { usePlanView, type PlanScreenData } from '../../plan/usePlanView';
import {
  dayCells,
  dayMeals,
  formatDayLabel,
  formatGap,
  formatGrams,
  formatKcal,
  type DayMeal,
} from '../../plan/view';
import { colors, radius, spacing, typography } from '../../theme';
import type { MealType } from '../../solver/types';

/** 食タイプの表示名。 */
const MEAL_TYPE_LABELS: Record<MealType, string> = {
  breakfast: '朝食',
  lunch: '昼食',
  dinner: '夕食',
  snack: '間食',
};

export default function DayScreen() {
  const params = useLocalSearchParams<{ date: string }>();
  const date = typeof params.date === 'string' ? params.date : '';
  const view = usePlanView();

  if (view.kind === 'no-profile') return <Redirect href="/profile" />;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="月間の献立に戻る"
          onPress={() => router.back()}
          style={({ pressed }) => [styles.back, pressed && styles.backPressed]}
        >
          <Text style={styles.backText}>‹ 月間</Text>
        </Pressable>
        <Text style={styles.title}>{formatDayLabel(date)}</Text>
      </View>

      {view.kind === 'loading' && <ActivityIndicator color={colors.accent} />}
      {view.kind === 'failed' && <Text style={styles.note}>{view.message}</Text>}
      {view.kind === 'ready' && <DayDetail data={view.data} date={date} />}
    </SafeAreaView>
  );
}

function DayDetail({ data, date }: { data: PlanScreenData; date: string }) {
  const cell = dayCells(data.plan, data.profile.targets).find((day) => day.date === date);
  const meals = dayMeals(data.plan, date, data.recipes, data.steps);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {cell && (
        <Text style={styles.total}>
          {`合計 ${formatKcal(cell.actual.kcal)} kcal(目標 ${formatKcal(data.profile.targets.kcal)} / 差 ${formatGap(cell.gap.kcal)})`}
        </Text>
      )}

      {meals.length === 0 && <Text style={styles.note}>この日の献立はありません。</Text>}

      {meals.map((meal) => (
        <MealCard key={meal.slot.mealType} meal={meal} />
      ))}
    </ScrollView>
  );
}

function MealCard({ meal }: { meal: DayMeal }) {
  const { slot } = meal;
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.mealType}>{MEAL_TYPE_LABELS[slot.mealType]}</Text>
        {meal.prepMin !== null && <Text style={styles.meta}>調理 {meal.prepMin}分</Text>}
        {slot.label !== null && <Text style={styles.declared}>申告</Text>}
      </View>

      <Text style={styles.name}>{meal.name}</Text>

      <Text style={styles.nutrition}>
        {`${formatKcal(slot.nutrition.kcal)} kcal / P ${formatGrams(slot.nutrition.proteinG)} / F ${formatGrams(slot.nutrition.fatG)} / C ${formatGrams(slot.nutrition.carbsG)}`}
      </Text>

      {meal.steps.map((step, index) => (
        <Text key={index} style={styles.step}>
          {`${index + 1}. ${step}`}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  back: {
    paddingVertical: spacing.xs,
    paddingRight: spacing.xs,
  },
  backPressed: {
    opacity: 0.5,
  },
  backText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  title: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  total: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  card: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    gap: spacing.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  mealType: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: typography.weight.semibold,
    color: colors.textMuted,
  },
  meta: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  declared: {
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  name: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  nutrition: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  step: {
    marginTop: spacing.xs,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  note: {
    padding: spacing.lg,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
