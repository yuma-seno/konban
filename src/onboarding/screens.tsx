/**
 * ようこそ画面と、はじめの設定の2段(#135、デザイン designs/130/02-start)。
 *
 * 画面の部品だけをここに置き、DB と expo-router は `src/app/start.tsx` が持つ。
 * 栄養の画面(`src/nutrition/screens.tsx`)と同じ作りで、スクリーンショットの
 * 比較(`scripts/screenshots.mjs`)がナビゲータを通さずに同じ部品を描ける。
 */
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import type { Activity, Goal, Sex } from '../profile/estimate';
import type { NutritionTargets } from '../solver/types';
import { colors, radius, spacing, typography } from '../theme';
import {
  GOALS,
  LIMITS,
  goalDelta,
  goalLabel,
  weightFromX,
  weightRatio,
  type BodyMode,
  type BodyValues,
} from './body';

const SEXES: readonly { value: Sex; label: string }[] = [
  { value: 'female', label: '女性' },
  { value: 'male', label: '男性' },
];

const ACTIVITIES: readonly { value: Activity; label: string }[] = [
  { value: 'low', label: '低い' },
  { value: 'normal', label: 'ふつう' },
  { value: 'high', label: '高い' },
];

/** アプリのアイコン。デザインの食器の代わりに、実際に入っている資産を使う。 */
const ICON = require('../../assets/icon.png');
/** Google の「G」。gstatic から取った公式のもの(`assets/googleg.png`)。 */
const GOOGLE_MARK = require('../../assets/googleg.png');

/**
 * 1. ようこそ。Google でサインインするのが主の道で、アカウントを作らない道は
 * 下の小さなリンク。
 *
 * App Store の審査では、アカウントが無いと使えないアプリは弾かれる。データ層は
 * サインインしなくても端末の中だけで動き、サインインしたときに手元のデータを
 * 引き継ぐ(`src/data/store.ts`)ので、アカウントなしでも始められるようにしておく。
 */
export function WelcomeScreen({
  onContinue,
  onStart,
  busy = false,
}: {
  /** Google でサインインして始める。 */
  onContinue: () => void;
  /** アカウントを作らず、端末の中だけに保存して始める。 */
  onStart: () => void;
  busy?: boolean;
}) {
  return (
    <View style={styles.centered}>
      <Image source={ICON} style={styles.appIcon} accessibilityIgnoresInvertColors />
      <Text style={styles.appName}>コンバン</Text>
      <Text style={styles.tagline}>献立も、買い物も、栄養から。</Text>
      <View style={styles.lead}>
        <Text style={styles.leadLine}>作って、食べるだけ。</Text>
        <Text style={styles.leadLine}>毎日の記録も、カロリー計算もいりません。</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Googleでつづける"
        onPress={onContinue}
        disabled={busy}
        style={({ pressed }) => [styles.googleButton, pressed && styles.pressed]}
      >
        <Image source={GOOGLE_MARK} style={styles.googleIcon} accessibilityIgnoresInvertColors />
        <Text style={styles.googleLabel}>{busy ? 'サインインしています' : 'Googleでつづける'}</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="アカウントを作らずに始める"
        onPress={onStart}
        disabled={busy}
        style={({ pressed }) => [styles.guestLink, pressed && styles.pressed]}
      >
        <Text style={styles.guestLinkLabel}>アカウントを作らずに始める</Text>
      </Pressable>
      <Text style={styles.caption}>データはこの端末に保存されます。</Text>
    </View>
  );
}

/** 2. 何を目指すか。3択だけ。 */
export function GoalScreen({
  goal,
  onChangeGoal,
  onNext,
  onBack,
  notice = null,
}: {
  goal: Goal;
  onChangeGoal: (goal: Goal) => void;
  onNext: () => void;
  onBack: () => void;
  /** ようこそ画面でのサインインの結果など、続ける前に伝えたいこと。 */
  notice?: string | null;
}) {
  return (
    <View style={styles.screen}>
      <View style={styles.topRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="もどる"
          onPress={onBack}
          hitSlop={12}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.backMark}>‹</Text>
        </Pressable>
        <Text style={styles.step}>はじめに ・ 1/2</Text>
      </View>

      <Text style={styles.heading}>何を目指しますか</Text>
      <Text style={styles.note}>あとから変えられます。</Text>
      {notice !== null && <Text style={styles.notice}>{notice}</Text>}

      <View style={styles.goalList}>
        {GOALS.map((option) => {
          const selected = option.value === goal;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChangeGoal(option.value)}
              style={({ pressed }) => [
                styles.goalCard,
                selected && styles.goalCardSelected,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.goalText}>
                <Text style={styles.goalLabel}>{option.label}</Text>
                <Text style={styles.goalDetail}>{option.detail}</Text>
                <Text style={styles.goalValue}>{goalDelta(option.value)}</Text>
              </View>
              <View style={[styles.radio, selected && styles.radioSelected]}>
                {selected && <Text style={styles.radioCheck}>✓</Text>}
              </View>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onNext}
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.primaryLabel}>次へ</Text>
      </Pressable>
      <Text style={styles.caption}>つづきは、からだのこと。{'\n'}5つだけ聞きます。</Text>
    </View>
  );
}

/** 3. からだのこと(2/2)。設定から開いたときも同じ画面を使う。 */
export function BodyScreen({
  values,
  goal,
  mode,
  typed,
  targets,
  onChangeValues,
  onChangeGoal,
  onChangeMode,
  onChangeTyped,
  onSave,
  onBack,
  busy = false,
  notice = null,
}: {
  values: BodyValues;
  goal: Goal;
  mode: BodyMode;
  /** 数値で入力のときの4つ。 */
  typed: NutritionTargets;
  /** 表示する1日の目安。保存する値でもある(決め方は `targetsToSave`)。 */
  targets: NutritionTargets;
  onChangeValues: (values: BodyValues) => void;
  onChangeGoal: (goal: Goal) => void;
  onChangeMode: (mode: BodyMode) => void;
  onChangeTyped: (targets: NutritionTargets) => void;
  onSave: () => void;
  onBack: () => void;
  busy?: boolean;
  notice?: string | null;
}) {
  const set = <K extends keyof BodyValues>(key: K, value: BodyValues[K]) =>
    onChangeValues({ ...values, [key]: value });

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.screen}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.topRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="もどる"
          onPress={onBack}
          hitSlop={12}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.backMark}>‹</Text>
        </Pressable>
        <Text style={styles.headingSmall}>からだのこと</Text>
      </View>

      <View style={styles.modeRow}>
        {(
          [
            { value: 'easy', label: 'かんたん' },
            { value: 'numbers', label: '数値で入力' },
          ] as const
        ).map((option) => (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected: option.value === mode }}
            onPress={() => onChangeMode(option.value)}
            style={({ pressed }) => [styles.mode, option.value === mode && styles.modeSelected, pressed && styles.pressed]}
          >
            <Text style={[styles.modeLabel, option.value === mode && styles.modeLabelSelected]}>
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {mode === 'numbers' && (
        <View style={styles.card}>
          <Text style={styles.cardLabel}>1日の目標を直接入れる</Text>
          <NumberRow
            label="エネルギー"
            unit="kcal"
            value={typed.kcal}
            maxLength={5}
            onChange={(kcal) => onChangeTyped({ ...typed, kcal })}
          />
          <NumberRow
            label="たんぱく質"
            unit="g"
            value={typed.proteinG}
            onChange={(proteinG) => onChangeTyped({ ...typed, proteinG })}
          />
          <NumberRow
            label="脂質"
            unit="g"
            value={typed.fatG}
            onChange={(fatG) => onChangeTyped({ ...typed, fatG })}
          />
          <NumberRow
            label="炭水化物"
            unit="g"
            value={typed.carbsG}
            onChange={(carbsG) => onChangeTyped({ ...typed, carbsG })}
          />
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.cardLabel}>目標</Text>
        <View style={styles.chipRow}>
          {GOALS.map((option) => (
            <Chip
              key={option.value}
              label={option.label}
              selected={option.value === goal}
              onPress={() => onChangeGoal(option.value)}
            />
          ))}
        </View>
        <Text style={styles.cardNote}>
          「{goalLabel(goal)}」は、
          {goal === 'maintain' ? 'いまの体重をたもつ' : goal === 'lose' ? '減らす' : '増やす'}
          目安で計算します。
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>からだのこと</Text>
        <NumberRow label="年齢" unit="歳" value={values.age} onChange={(age) => set('age', age)} />
        <View style={styles.sexRow}>
          <Text style={styles.rowLabel}>性別</Text>
          <View style={styles.segmented}>
            {SEXES.map((option) => (
              <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityState={{ selected: option.value === values.sex }}
                onPress={() => set('sex', option.value)}
                style={({ pressed }) => [
                  styles.segment,
                  option.value === values.sex && styles.segmentSelected,
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.segmentLabel,
                    option.value === values.sex && styles.segmentLabelSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
        <NumberRow
          label="身長"
          unit="cm"
          value={values.heightCm}
          onChange={(heightCm) => set('heightCm', heightCm)}
        />
        <WeightSlider value={values.weightKg} onChange={(weightKg) => set('weightKg', weightKg)} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>活動量</Text>
        <View style={styles.chipRow}>
          {ACTIVITIES.map((option) => (
            <Chip
              key={option.value}
              label={option.label}
              selected={option.value === values.activity}
              onPress={() => set('activity', option.value)}
            />
          ))}
        </View>
      </View>

      <View style={styles.targetCard}>
        <Text style={styles.cardLabel}>1日の目安</Text>
        <Text style={styles.targetKcal}>{targets.kcal.toLocaleString('ja-JP')} kcal</Text>
        <Text style={styles.targetPfc}>{targetsLine(targets)}</Text>
        <Text style={styles.cardNote}>
          {mode === 'easy' ? `「${goalLabel(goal)}」から計算しています。` : '入力した数値です。'}
        </Text>
      </View>

      {notice !== null && <Text style={styles.notice}>{notice}</Text>}

      <Pressable
        accessibilityRole="button"
        onPress={onSave}
        disabled={busy}
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.primaryLabel}>{busy ? '保存しています' : 'この内容で保存'}</Text>
      </Pressable>
      <Text style={styles.caption}>保存すると、この人の献立を組み直します。</Text>
    </ScrollView>
  );
}

/** 数値1行。右側が入力欄。 */
function NumberRow({
  label,
  unit,
  value,
  onChange,
  maxLength = 3,
}: {
  label: string;
  unit: string;
  value: number;
  onChange: (value: number) => void;
  /** 桁数。エネルギーは 4桁(1,940 kcal)が入る必要があるので5。 */
  maxLength?: number;
}) {
  return (
    <View style={styles.numberRow}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={styles.numberValue}>
        <TextInput
          accessibilityLabel={`${label}(${unit})`}
          value={String(value)}
          onChangeText={(text) => {
            const next = Number(text.replace(/[^0-9]/g, ''));
            if (Number.isFinite(next) && text.trim() !== '') onChange(next);
          }}
          keyboardType="number-pad"
          maxLength={maxLength}
          style={styles.numberInput}
        />
        <Text style={styles.unit}>{unit}</Text>
      </View>
    </View>
  );
}

/**
 * 体重のスライダー。ドラッグではなく、トラックを押した位置に動く
 * (ジェスチャのライブラリを足さないため)。読み上げでは増減の操作として出す。
 */
function WeightSlider({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const [width, setWidth] = useState(0);
  const ratio = weightRatio(value);

  return (
    <View style={styles.sliderBlock}>
      <View style={styles.numberRow}>
        <Text style={styles.rowLabel}>体重</Text>
        <View style={styles.numberValue}>
          <Text style={styles.weightValue}>{value}</Text>
          <Text style={styles.unit}>kg</Text>
        </View>
      </View>
      <Pressable
        accessibilityRole="adjustable"
        accessibilityLabel="体重"
        accessibilityValue={{ min: LIMITS.weightKg.min, max: LIMITS.weightKg.max, now: value }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(event) =>
          onChange(
            Math.min(
              LIMITS.weightKg.max,
              Math.max(
                LIMITS.weightKg.min,
                value + (event.nativeEvent.actionName === 'increment' ? 0.5 : -0.5),
              ),
            ),
          )
        }
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        onPress={(event) => onChange(weightFromX(event.nativeEvent.locationX, width))}
        style={styles.sliderTrack}
      >
        <View style={[styles.sliderFill, { width: `${ratio * 100}%` }]} />
        <View style={[styles.sliderKnob, { left: `${ratio * 100}%` }]} />
      </Pressable>
    </View>
  );
}

/** 選択肢の丸いチップ。 */
function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}
    >
      <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{label}</Text>
    </Pressable>
  );
}

/** 目安の1行。デザインの「P 93 g ・ F 42 g ・ C 254 g」。 */
export function targetsLine(targets: NutritionTargets): string {
  return `P ${targets.proteinG} g ・ F ${targets.fatG} g ・ C ${targets.carbsG} g`;
}

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  scroll: { flex: 1, backgroundColor: colors.background },
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  appIcon: { width: 108, height: 108, borderRadius: 24 },
  appName: {
    marginTop: spacing.xl,
    fontSize: typography.size.heading,
    lineHeight: typography.lineHeight.heading,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: 2,
  },
  tagline: {
    marginTop: spacing.sm,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  lead: { marginTop: spacing.xxl, alignItems: 'center' },
  leadLine: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle + 4,
    fontWeight: '600',
    color: colors.text,
  },
  // ようこそ画面の主ボタン。この画面の鉛直の間隔はここが持つ。
  googleButton: {
    marginTop: spacing.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
    height: 52,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  googleIcon: { width: 20, height: 20, marginRight: spacing.sm },
  googleLabel: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: '600',
    color: colors.text,
  },
  // アカウントなしで始める道。審査のために用意する道で、主ではないので小さく出す。
  guestLink: { marginTop: spacing.lg, paddingVertical: spacing.sm },
  guestLinkLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption + 4,
    color: colors.textMuted,
    textDecorationLine: 'underline',
  },
  caption: {
    marginTop: spacing.lg,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption + 4,
    color: colors.textMuted,
    textAlign: 'center',
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 32 },
  backMark: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    color: colors.text,
  },
  step: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  heading: {
    marginTop: spacing.xl,
    fontSize: typography.size.heading,
    lineHeight: typography.lineHeight.heading,
    fontWeight: '600',
    color: colors.text,
  },
  headingSmall: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: '600',
    color: colors.text,
  },
  note: {
    marginTop: spacing.sm,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  modeRow: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.full,
    padding: 2,
  },
  mode: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.full, alignItems: 'center' },
  modeSelected: { backgroundColor: colors.accentSoft },
  modeLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  modeLabelSelected: { color: colors.text, fontWeight: '600' },
  goalList: { marginTop: spacing.lg, gap: spacing.md },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  goalCardSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  goalText: { gap: spacing.xs },
  goalLabel: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: '600',
    color: colors.text,
  },
  goalDetail: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  goalValue: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { backgroundColor: colors.accent, borderColor: colors.accent },
  radioCheck: { color: colors.surface, fontSize: typography.size.caption, fontWeight: '700' },
  primaryButton: {
    marginTop: spacing.lg,
    height: 52,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryLabel: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: '600',
    color: colors.surface,
  },
  pressed: { opacity: 0.85 },
  card: {
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    gap: spacing.sm,
  },
  cardLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: '600',
    color: colors.textMuted,
  },
  cardNote: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  chipRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.background,
  },
  chipSelected: { backgroundColor: colors.accent },
  chipLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.text,
  },
  chipLabelSelected: { color: colors.surface, fontWeight: '600' },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 32,
  },
  rowLabel: {
    // 横並びの行で、文字が1字ずつ縦に折り返されるのを防ぐ。
    flexShrink: 0,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  numberValue: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs },
  numberInput: {
    width: 64,
    height: 26,
    padding: 0,
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: '600',
    color: colors.number,
    textAlign: 'right',
  },
  weightValue: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: '600',
    color: colors.number,
  },
  unit: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  sexRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  segmented: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: radius.full,
    padding: 2,
  },
  segment: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  segmentSelected: { backgroundColor: colors.surface },
  segmentLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  segmentLabelSelected: { color: colors.text, fontWeight: '600' },
  sliderBlock: { gap: spacing.sm },
  sliderTrack: {
    height: 24,
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  sliderFill: {
    position: 'absolute',
    left: 0,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  sliderKnob: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.accent,
    backgroundColor: colors.surface,
    marginLeft: -10,
  },
  targetCard: {
    marginTop: spacing.md,
    padding: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSoft,
    gap: spacing.xs,
  },
  targetKcal: {
    fontSize: typography.size.heading,
    lineHeight: typography.lineHeight.heading,
    fontWeight: '700',
    color: colors.number,
  },
  targetPfc: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  notice: {
    marginTop: spacing.md,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.notice,
  },
});
