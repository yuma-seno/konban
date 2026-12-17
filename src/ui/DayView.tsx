/**
 * 1日詳細(designs/130/04-day-declare の ⑥)。
 *
 * その日の食事を、食タイプ・名前・栄養の3段で並べる。行を押すと申告シートが開く。
 * 記録した直後は、上に帯を出して「何をしたか」と「買い物の済んだ分はそのまま」の
 * 2行だけを伝える。目標も残りも出さない。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { MealType } from '../solver/types';
import { colors, typography } from '../theme';
import { CheckBadge } from './icons';
import { MealDetailRow } from './rows';

/** 1日詳細に出す1食。 */
export interface DayMealView {
  mealType: MealType;
  name: string;
  /** 「900 kcal ・ P 42 ・ F 16 ・ C 72」。申告した枠はここに「申告済み」が入る。 */
  meta: string;
  declared: boolean;
  /** レシピ詳細の行き先。申告した食事は null。 */
  recipeId: string | null;
  /** いま記録した枠。 */
  highlighted: boolean;
}

/** 記録した直後に出す帯。1行目がしたこと、2行目以降が補足。 */
export interface DayBanner {
  title: string;
  lines: readonly string[];
}

export function DayView({
  dateLabel,
  meals,
  banner,
  failure,
  onBack,
  onOpenMeal,
  onRecord,
  onOpenShopping,
}: {
  dateLabel: string;
  meals: readonly DayMealView[];
  banner: DayBanner | null;
  /** 組み直しに失敗した理由。献立は前のまま残っていることを伝える。 */
  failure: string | null;
  onBack: () => void;
  onOpenMeal: (meal: DayMealView) => void;
  onRecord: () => void;
  onOpenShopping: () => void;
}) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="戻る"
          onPress={onBack}
          hitSlop={12}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.date}>{dateLabel}</Text>
      </View>

      {banner && (
        <View style={styles.banner}>
          <CheckBadge size={22} />
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>{banner.title}</Text>
            {banner.lines.map((line, index) => (
              <Text key={line} style={index === 0 ? styles.bannerLine : styles.bannerNote}>
                {line}
              </Text>
            ))}
          </View>
        </View>
      )}

      {failure !== null && <Text style={styles.failure}>{failure}</Text>}

      <View style={styles.meals}>
        {meals.map((meal) => (
          <MealDetailRow
            key={meal.mealType}
            mealType={meal.mealType}
            name={meal.name}
            meta={meal.meta}
            declared={meal.declared}
            highlighted={meal.highlighted}
            onPress={() => onOpenMeal(meal)}
          />
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="食べたものを記録する"
        onPress={onRecord}
        hitSlop={8}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.record}>食べたものを記録する ›</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="この日の買い物を見る"
        onPress={onOpenShopping}
        hitSlop={8}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.shopping}>この日の買い物を見る ›</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.55,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  back: {
    fontSize: 24,
    lineHeight: 26,
    color: colors.textMuted,
  },
  date: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  banner: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: colors.accentSoft,
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: typography.weight.semibold,
    color: colors.number,
  },
  bannerLine: {
    marginTop: 6,
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.text,
  },
  bannerNote: {
    marginTop: 2,
    fontSize: 9.5,
    lineHeight: 14,
    color: colors.textMuted,
  },
  failure: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.noticeSoft,
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.notice,
  },
  meals: {
    gap: 8,
  },
  record: {
    marginTop: 32,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    color: colors.accent,
  },
  shopping: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    color: colors.accent,
  },
});
