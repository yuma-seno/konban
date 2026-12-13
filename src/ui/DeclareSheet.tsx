/**
 * 申告シート(designs/130/04-day-declare の ⑦)。
 *
 * 経路は2つ。どちらも下の検索1本で食べものを選ぶ。欄の下には、選ぶものに迷わない
 * ように「近いもので大丈夫。だいたいで足ります。」を常時置く。状態は持たず、値と
 * 操作は呼び出し側から受ける(画面が何を記録するかを決め、この部品は並べるだけ)。
 */
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import type { DeclarePath } from '../plan/declare';
import { DECLARE_HELP } from '../plan/declare';
import type { Food } from '../plan/foods';
import { colors, typography } from '../theme';
import { CheckBadge, SearchIcon } from './icons';

export function DeclareSheet({
  dateLabel,
  mealLabel,
  path,
  query,
  selected,
  results,
  busy,
  onChangeQuery,
  onSelectPath,
  onSelectFood,
  onSubmit,
  onCancel,
}: {
  /** 「12月12日(金)」。 */
  dateLabel: string;
  /** 開いた枠の名前。「夕食」。 */
  mealLabel: string;
  path: DeclarePath;
  query: string;
  selected: Food | null;
  results: readonly Food[];
  busy: boolean;
  onChangeQuery: (query: string) => void;
  onSelectPath: (path: DeclarePath) => void;
  onSelectFood: (food: Food) => void;
  onSubmit: () => void;
  onCancel: () => void;
}) {
  const target = path === 'add' ? '間食' : mealLabel;
  return (
    <View style={styles.overlay}>
      <View style={styles.sheet}>
        <View style={styles.grabber} />
        <View style={styles.titleRow}>
          <Text style={styles.title}>食べたものを記録</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onCancel}
            hitSlop={12}
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Text style={styles.cancel}>やめる</Text>
          </Pressable>
        </View>
        <Text style={styles.context}>{`${dateLabel} ・ ${target}`}</Text>

        <PathOption
          selected={path === 'replace'}
          title="献立と違うものを食べた"
          note={`${mealLabel}の代わりに`}
          onPress={() => onSelectPath('replace')}
        />
        <PathOption
          selected={path === 'add'}
          title="献立にないものを追加で食べた"
          note="間食と置き換わります"
          onPress={() => onSelectPath('add')}
        />

        <View style={styles.field}>
          <SearchIcon />
          <TextInput
            accessibilityLabel="食べたものを検索する"
            value={query}
            onChangeText={onChangeQuery}
            placeholder="食べたもの"
            placeholderTextColor={colors.textMuted}
            style={styles.fieldText}
          />
          {query !== '' && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="入力を消す"
              onPress={() => onChangeQuery('')}
              hitSlop={12}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={styles.clear}>×</Text>
            </Pressable>
          )}
        </View>

        <Text style={styles.help}>{DECLARE_HELP}</Text>

        {results.length > 0 && (
          <View style={styles.results}>
            {results.map((food, index) => (
              <View key={food.name}>
                {index > 0 && <View style={styles.separator} />}
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: food.name === selected?.name }}
                  onPress={() => onSelectFood(food)}
                  style={[styles.result, food.name === selected?.name && styles.resultSelected]}
                >
                  <Text
                    numberOfLines={1}
                    style={[styles.resultName, food.name === selected?.name && styles.resultNameSelected]}
                  >
                    {food.name}
                  </Text>
                  <Text style={styles.resultKcal}>{`${Math.round(food.nutrition.kcal)} kcal`}</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: selected === null || busy }}
          disabled={selected === null || busy}
          onPress={onSubmit}
          style={({ pressed }) => [
            styles.submit,
            (selected === null || busy) && styles.submitDisabled,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.submitText}>この内容で記録</Text>
        </Pressable>

        <ScrollView style={styles.footer} contentContainerStyle={styles.footerContent}>
          <Text style={styles.footerLine}>買い物が済んだ分は、そのまま使います。</Text>
          <Text style={styles.footerLine}>足りない分だけ、自動で組み直します。</Text>
        </ScrollView>
      </View>
    </View>
  );
}

function PathOption({
  selected,
  title,
  note,
  onPress,
}: {
  selected: boolean;
  title: string;
  note: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [styles.path, selected && styles.pathSelected, pressed && styles.pressed]}
    >
      <View style={styles.pathText}>
        <Text style={[styles.pathTitle, selected && styles.pathTitleSelected]}>{title}</Text>
        <Text style={styles.pathNote}>{note}</Text>
      </View>
      {selected && <CheckBadge size={16} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(31, 42, 38, 0.38)',
  },
  sheet: {
    height: 608,
    paddingTop: 14,
    paddingHorizontal: 32,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.surface,
  },
  grabber: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.border,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 34,
  },
  title: {
    fontSize: 19,
    lineHeight: 26,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  cancel: {
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.textMuted,
  },
  context: {
    marginTop: 4,
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.textMuted,
  },
  path: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pathSelected: {
    borderWidth: 1.5,
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  pathText: {
    flex: 1,
  },
  pathTitle: {
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  pathTitleSelected: {
    color: colors.number,
  },
  pathNote: {
    marginTop: 4,
    fontSize: 9.5,
    lineHeight: 13,
    color: colors.textMuted,
  },
  field: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    marginTop: 20,
    borderRadius: 14,
    borderWidth: 1.4,
    borderColor: colors.accent,
    backgroundColor: colors.surface,
  },
  fieldText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text,
  },
  clear: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.quiet,
  },
  help: {
    marginTop: 6,
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.textMuted,
  },
  results: {
    marginTop: 2,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  result: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  resultSelected: {
    margin: 2,
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: colors.accentSoft,
  },
  resultName: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.text,
  },
  resultNameSelected: {
    fontWeight: typography.weight.semibold,
    color: colors.number,
  },
  resultKcal: {
    marginLeft: 12,
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.textMuted,
  },
  separator: {
    height: 1,
    marginHorizontal: 14,
    backgroundColor: colors.separator,
  },
  submit: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    borderRadius: 16,
    backgroundColor: colors.accent,
  },
  submitDisabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.6,
  },
  submitText: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
  },
  footer: {
    marginTop: 16,
  },
  footerContent: {
    gap: 4,
  },
  footerLine: {
    fontSize: 9,
    lineHeight: 13,
    color: colors.quiet,
  },
});
