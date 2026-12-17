/**
 * レシピ詳細。名前・調理時間・栄養・材料(g)・手順を1画面に縦に並べる。
 * 材料のグラムは1食ぶん(レシピDBの `ingredients.g`)。
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { EngineRecipe } from '../solver/types';
import { colors, typography } from '../theme';
import { formatMealMeta } from '../plan/view';

export function RecipeView({
  recipe,
  steps,
  onBack,
}: {
  recipe: EngineRecipe;
  steps: readonly string[];
  onBack: () => void;
}) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="戻る"
        onPress={onBack}
        hitSlop={12}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.back}>‹</Text>
      </Pressable>

      <Text style={styles.name}>{recipe.name}</Text>
      <Text style={styles.prep}>調理時間 {recipe.prepMin} 分</Text>
      <Text style={styles.meta}>{formatMealMeta(recipe)}</Text>

      <Text style={styles.heading}>材料(1食分)</Text>
      <View style={styles.list}>
        {recipe.ingredients.map((ingredient) => (
          <View key={ingredient.name} style={styles.ingredient}>
            <Text style={styles.text}>{ingredient.name}</Text>
            <Text style={styles.text}>{ingredient.g} g</Text>
          </View>
        ))}
      </View>

      <Text style={styles.heading}>手順</Text>
      <View style={styles.list}>
        {steps.map((step, index) => (
          <View key={`${index}-${step}`} style={styles.step}>
            <Text style={styles.stepNumber}>{index + 1}</Text>
            <Text style={[styles.text, styles.stepText]}>{step}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.55 },
  content: { paddingHorizontal: 24, paddingTop: 22, paddingBottom: 32 },
  back: { fontSize: 24, lineHeight: 26, color: colors.textMuted },
  name: {
    marginTop: 14,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  prep: { marginTop: 8, fontSize: 13, lineHeight: 18, color: colors.textMuted },
  meta: { marginTop: 4, fontSize: 13, lineHeight: 18, color: colors.number },
  heading: {
    marginTop: 28,
    marginBottom: 10,
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  list: { gap: 10 },
  ingredient: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  step: { flexDirection: 'row', gap: 12 },
  stepNumber: {
    width: 20,
    fontSize: 13,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.semibold,
    color: colors.accent,
  },
  stepText: { flex: 1 },
  text: {
    fontSize: 13.5,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
});
