/**
 * 1日詳細(親 Issue §3.2)。月間俯瞰のカードをタップすると開く。
 *
 * 枠ごとにレシピ名・栄養・調理時間・手順を出す。申告した食事(`recipeId` が null)は
 * 申告名(`label`)と「申告」の印を出し、調理時間と手順は無い。
 *
 * 枠をタップすると、その枠の申告(§3.3)とレシピの選び直しを出す。組み直しと保存は
 * `recomputeAndSave` が持ち、この画面は何を渡すかだけを決める。差し替えた献立は手元の
 * 状態に持ち、画面を離れるまでそのまま出す(読み直すと、申告した内容は保存済みの献立と
 * 同じものになる)。
 */
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { openDatabases } from '../../db';
import {
  declarationOptionsFor,
  recomputeAndSave,
  recoveryMessage,
  replaceableRecipes,
  toDeclaration,
  type RecomputedPlan,
} from '../../plan/declare';
import {
  chooseKonbiniCombination,
  deficitForMeal,
  konbiniLabel,
  type KonbiniCombination,
} from '../../plan/konbini/combine';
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
import type {
  FixedExternalMeal,
  FixedRecipeMeal,
  MealType,
  NutritionTargets,
} from '../../solver/types';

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
  /** 申告・選び直しで差し替えた献立。null なら読み込んだ献立のまま。 */
  const [recomputed, setRecomputed] = useState<RecomputedPlan | null>(null);

  if (view.kind === 'no-profile') return <Redirect href="/profile" />;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="月間の献立に戻る"
          onPress={() => router.back()}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Text style={styles.backText}>‹ 月間</Text>
        </Pressable>
        <Text style={styles.title}>{formatDayLabel(date)}</Text>
      </View>

      {view.kind === 'loading' && <ActivityIndicator color={colors.accent} />}
      {view.kind === 'failed' && <Text style={styles.note}>{view.message}</Text>}
      {view.kind === 'ready' && (
        <DayDetail
          data={view.data}
          date={date}
          recomputed={recomputed}
          onRecomputed={setRecomputed}
        />
      )}
    </SafeAreaView>
  );
}

function DayDetail({
  data,
  date,
  recomputed,
  onRecomputed,
}: {
  data: PlanScreenData;
  date: string;
  recomputed: RecomputedPlan | null;
  onRecomputed: (recomputed: RecomputedPlan) => void;
}) {
  const plan = recomputed?.plan ?? data.plan;
  /** 組み直しの注意書き。叱らないので、淡い枠にそのまま置く。 */
  const warnings = recomputed?.warnings ?? data.warnings;
  const cell = dayCells(plan, data.profile.targets).find((day) => day.date === date);
  const meals = dayMeals(plan, date, data.recipes, data.steps);
  const pool = useMemo(() => [...data.recipes.values()], [data.recipes]);

  /** 開いている枠。「レシピを選び直す」を押した枠だけ候補を出す。 */
  const [openMeal, setOpenMeal] = useState<MealType | null>(null);
  const [listing, setListing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const recompute = async (input: {
    declarations?: FixedExternalMeal[];
    selections?: FixedRecipeMeal[];
  }) => {
    setBusy(true);
    setFailure(null);
    try {
      // 開いた DB は読み込みと同じものが返る(`openDatabases` は2回目以降を覚えている)。
      const { app } = await openDatabases();
      const result = await recomputeAndSave({
        app,
        recipes: pool,
        profile: data.profile,
        plan,
        ...input,
      });
      onRecomputed(result);
      setOpenMeal(null);
      setListing(false);
    } catch (error: unknown) {
      // 献立は前のまま残っている。同じ枠から選び直せる。
      setFailure(recoveryMessage(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {cell && (
        <Text style={styles.total}>
          {`合計 ${formatKcal(cell.actual.kcal)} kcal(目標 ${formatKcal(data.profile.targets.kcal)} / 差 ${formatGap(cell.gap.kcal)})`}
        </Text>
      )}

      {failure !== null && <Note lines={[failure]} />}
      {warnings.length > 0 && <Note lines={warnings} />}

      {meals.length === 0 && <Text style={styles.note}>この日の献立はありません。</Text>}

      {meals.map((meal) => {
        const { mealType } = meal.slot;
        const open = openMeal === mealType;
        return (
          <View key={mealType} style={styles.card}>
            <MealCard
              meal={meal}
              open={open}
              onPress={() => {
                setOpenMeal(open ? null : mealType);
                setListing(false);
                setFailure(null);
              }}
            />

            {open && (
              <View style={styles.panel}>
                <Text style={styles.panelTitle}>
                  {`${MEAL_TYPE_LABELS[mealType]}をどうする`}
                </Text>

                {declarationOptionsFor(mealType).map((option) => (
                  <Pressable
                    key={option.label}
                    accessibilityRole="button"
                    accessibilityLabel={`${MEAL_TYPE_LABELS[mealType]}で「${option.label}」と申告する`}
                    disabled={busy}
                    onPress={() =>
                      recompute({ declarations: [toDeclaration(option, date, mealType)] })
                    }
                    style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
                  >
                    <Text style={styles.chipText}>{option.label}</Text>
                  </Pressable>
                ))}

                {cell && (
                  <KonbiniPicker
                    deficit={deficitForMeal(meal.slot.nutrition, cell.gap)}
                    busy={busy}
                    onAdopt={(combination) =>
                      recompute({
                        declarations: [
                          toDeclaration(
                            { label: konbiniLabel(combination), nutrition: combination.total },
                            date,
                            mealType,
                          ),
                        ],
                      })
                    }
                  />
                )}

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${MEAL_TYPE_LABELS[mealType]}のレシピを選び直す`}
                  disabled={busy}
                  onPress={() => setListing(!listing)}
                  style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
                >
                  <Text style={styles.chipText}>
                    {listing ? '候補を閉じる' : 'レシピを選び直す'}
                  </Text>
                </Pressable>

                {listing &&
                  replaceableRecipes(pool, mealType).map((recipe) => (
                    <Pressable
                      key={recipe.id}
                      accessibilityRole="button"
                      accessibilityLabel={`${recipe.name}に選び直す`}
                      disabled={busy}
                      onPress={() =>
                        recompute({ selections: [{ date, mealType, recipeId: recipe.id }] })
                      }
                      style={({ pressed }) => [styles.candidate, pressed && styles.pressed]}
                    >
                      <Text style={styles.candidateName}>{recipe.name}</Text>
                      <Text style={styles.candidateMeta}>
                        {`${formatKcal(recipe.kcal)} kcal / 調理 ${recipe.prepMin}分`}
                      </Text>
                    </Pressable>
                  ))}

                {busy && <ActivityIndicator color={colors.accent} />}
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

/**
 * コンビニで済ませる枠(§3.3 の逃げ道)。押すと、その枠に足りない栄養から組み合わせを
 * 選んで出し、採用すると申告として組み直す。
 *
 * 組み合わせは押したときに1回だけ選ぶ。出しっぱなしにすると、組み直しのあとに前の
 * 不足量の組み合わせが残り、画面の合計と申告の中身が食い違う。
 */
function KonbiniPicker({
  deficit,
  busy,
  onAdopt,
}: {
  deficit: NutritionTargets;
  busy: boolean;
  onAdopt: (combination: KonbiniCombination) => void;
}) {
  const [combination, setCombination] = useState<KonbiniCombination | null>(null);

  if (combination === null) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="コンビニで組み合わせる"
        disabled={busy}
        onPress={() => setCombination(chooseKonbiniCombination({ deficit }))}
        style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
      >
        <Text style={styles.chipText}>コンビニで組み合わせる</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.konbini}>
      {combination.picks.map((pick) => (
        <Text key={pick.product.id} style={styles.candidateMeta}>
          {`${pick.product.name}×${pick.count} / ${pick.product.store} / ${formatKcal(pick.product.kcal * pick.count)} kcal / ¥${pick.product.priceYen * pick.count}`}
        </Text>
      ))}
      <Text style={styles.candidateMeta}>
        {`合計 ${formatKcal(combination.total.kcal)} kcal / P ${formatGrams(combination.total.proteinG)} / F ${formatGrams(combination.total.fatG)} / C ${formatGrams(combination.total.carbsG)} / 目安 ¥${combination.priceYen}`}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${konbiniLabel(combination)}で申告する`}
        disabled={busy}
        onPress={() => onAdopt(combination)}
        style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
      >
        <Text style={styles.chipText}>これで申告する</Text>
      </Pressable>
    </View>
  );
}

/** 1食ぶんの表示。タップで申告と選び直しの枠を開く。 */
function MealCard({
  meal,
  open,
  onPress,
}: {
  meal: DayMeal;
  open: boolean;
  onPress: () => void;
}) {
  const { slot } = meal;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${MEAL_TYPE_LABELS[slot.mealType]}を申告する、または選び直す`}
      accessibilityState={{ expanded: open }}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.mealType}>{MEAL_TYPE_LABELS[slot.mealType]}</Text>
        {meal.prepMin !== null && <Text style={styles.meta}>調理 {meal.prepMin}分</Text>}
        {slot.label !== null && <Text style={styles.declared}>申告</Text>}
        <Text style={styles.toggle}>{open ? '閉じる' : '申告・選び直し'}</Text>
      </View>

      <Text style={styles.name}>{meal.name}</Text>

      <Text style={styles.nutrition}>
        {`${formatKcal(slot.nutrition.kcal)} kcal / P ${formatGrams(slot.nutrition.proteinG)} / F ${formatGrams(slot.nutrition.fatG)} / C ${formatGrams(slot.nutrition.carbsG)}`}
      </Text>

      {meal.missing && (
        <Text style={styles.missing}>
          このレシピは最新のレシピ集に見つかりません。選び直せます。
        </Text>
      )}

      {meal.steps.map((step, index) => (
        <Text key={index} style={styles.step}>
          {`${index + 1}. ${step}`}
        </Text>
      ))}
    </Pressable>
  );
}

/** 淡く案内するための枠。叱らないので、色は強調の淡い版だけを使う。 */
function Note({ lines }: { lines: readonly string[] }) {
  return (
    <View style={styles.notice}>
      {lines.map((line) => (
        <Text key={line} style={styles.noticeText}>
          {line}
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
  pressed: {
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
  notice: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  noticeText: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.text,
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
  toggle: {
    flex: 1,
    textAlign: 'right',
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.accent,
  },
  name: {
    marginTop: spacing.xs,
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
  missing: {
    marginTop: spacing.xs,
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
  panel: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  panelTitle: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  chip: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
  },
  chipText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  candidate: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  konbini: {
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  candidateName: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  candidateMeta: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  note: {
    padding: spacing.lg,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
