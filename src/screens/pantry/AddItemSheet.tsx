/**
 * 「食材を追加」のシート(画面 07)。
 *
 * マスタ全体を名前で検索して選ぶ。調味料は「ある」で入り、それ以外は量(g)を数字で
 * 入力してから入れる。調味料はすでに入っていれば選べない(切れたときは、家にあるものの
 * 画面で「ある」に戻す)。検索語が空のときは、基本の調味料を候補に出す。
 */
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { PANTRY_STAPLES, ingredientInfo, searchIngredients } from '../../pantry/master';
import { colors, radius, spacing, typography } from '../../theme';

export interface AddItemSheetProps {
  /** すでに家にあるもの。 */
  existing: readonly string[];
  /** 調味料の `g` は使われない。 */
  onAdd: (name: string, g: number) => void;
  onClose: () => void;
}

/** 入力された量(g)。正の数でなければ null。 */
function parseAmount(text: string): number | null {
  const value = Number(text.trim());
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function AddItemSheet({ existing, onAdd, onClose }: AddItemSheetProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [amount, setAmount] = useState('');

  const names =
    query.trim() === '' ? PANTRY_STAPLES.map((staple) => staple.name) : searchIngredients(query);

  function choose(name: string) {
    if (ingredientInfo(name).condiment) {
      onAdd(name, 1);
    } else {
      setSelected(name);
      setAmount('');
    }
  }

  const parsed = parseAmount(amount);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>食材を追加</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.close}>閉じる</Text>
        </Pressable>
      </View>

      <Text style={styles.lead}>買ったものは、買い物リストのしるしから戻ります。</Text>

      <TextInput
        accessibilityLabel="食材を検索"
        placeholder="食材を検索"
        placeholderTextColor={colors.textMuted}
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />

      {selected !== null ? (
        <View style={styles.amountRow}>
          <Text style={styles.amountName}>{selected}</Text>
          <TextInput
            accessibilityLabel={`${selected}の量(g)`}
            placeholder="量"
            placeholderTextColor={colors.textMuted}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            style={[styles.input, styles.amountInput]}
          />
          <Text style={styles.unit}>g</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: parsed === null }}
            disabled={parsed === null}
            onPress={() => parsed !== null && onAdd(selected, parsed)}
            style={({ pressed }) => [
              styles.chip,
              parsed === null && styles.chipAdded,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.chipText}>追加</Text>
          </Pressable>
        </View>
      ) : null}

      <ScrollView contentContainerStyle={styles.chips} keyboardShouldPersistTaps="handled">
        {names.map((name) => {
          const added = ingredientInfo(name).condiment && existing.includes(name);
          return (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityState={{ disabled: added }}
              disabled={added}
              onPress={() => choose(name)}
              style={({ pressed }) => [
                styles.chip,
                added && styles.chipAdded,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.chipText, added && styles.chipTextAdded]}>{name}</Text>
            </Pressable>
          );
        })}
        {query.trim() !== '' && names.length === 0 ? (
          <Text style={styles.lead}>見つかりません。</Text>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  close: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  lead: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingTop: spacing.lg,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipAdded: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accentSoft,
  },
  chipText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  chipTextAdded: {
    color: colors.accent,
  },
  input: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: typography.size.body,
    color: colors.text,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  amountName: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  amountInput: {
    flex: 1,
  },
  unit: {
    fontSize: typography.size.body,
    color: colors.textMuted,
  },
  pressed: {
    opacity: 0.6,
  },
});
