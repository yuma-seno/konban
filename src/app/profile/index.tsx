import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { openDatabases } from '../../db';
import { listProfiles, openAppData, saveProfile, updateProfile } from '../../data';
import { loadTags } from '../../db/recipes/load';
import { carriedBody } from '../../onboarding/body';
import { estimateTargets, type Activity, type Goal, type Sex } from '../../profile/estimate';
import type { NutritionTargets } from '../../solver/types';
import { colors, radius, spacing, typography } from '../../theme';
import { useRebuild } from '../../plan/useRebuild';
import { RebuildingScreen } from '../../ui/RebuildingScreen';
import { Notice } from '../../ui/Shell';

/** 入力のしかた。初心者は身体情報から目安を出し、玄人は数値を直接入れる。 */
type Mode = 'beginner' | 'expert';

const MODES: readonly { value: Mode; label: string }[] = [
  { value: 'beginner', label: '初心者' },
  { value: 'expert', label: '玄人' },
];

const SEXES: readonly { value: Sex; label: string }[] = [
  { value: 'male', label: '男性' },
  { value: 'female', label: '女性' },
];

const ACTIVITIES: readonly { value: Activity; label: string }[] = [
  { value: 'low', label: '低い' },
  { value: 'normal', label: 'ふつう' },
  { value: 'high', label: '高い' },
];

/**
 * プロフィールの初期設定と編集(親 Issue §3.1)。
 *
 * 保存は名前・目標 PFC・年齢と性別・避けたいタグ・調理時間の上限。はじめの1回は
 * `saveProfile` で行を作り、2回目以降は `updateProfile` で同じ行を書き換える
 * (編集で行を増やさないと決めてある)。
 *
 * 家族ぶん複数あるときは、`id` で指定された1人を編集する。指定が無ければ、いま
 * 献立を組んでいる1人(まだ誰も選んでいなければ先頭)。
 */
export default function ProfileScreen() {
  const params = useLocalSearchParams();
  const editId = parseId(params.id);
  // `new=1` は「家族を追加」。既存の1人を読み込むと、保存が追加ではなく書き換えになる。
  const adding = params.new === '1';
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { progress, rebuild } = useRebuild();
  const [notice, setNotice] = useState<string | null>(null);

  const [profileId, setProfileId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [mode, setMode] = useState<Mode>('beginner');
  // 未選択は null のまま保存する。既定を male にすると、選んでいない性別が
  // 事実として保存され、栄養の基準値がその人のものでなくなる(#135)。
  const [sex, setSex] = useState<Sex | null>(null);
  const [age, setAge] = useState('');
  // 目的(#135)。この画面では変えないが、保存で消えないよう読み戻して書き戻す。
  const [goal, setGoal] = useState<Goal | null>(null);
  /**
   * この画面が聞かない「からだのこと」(#135)。からだのこと画面が保存するので、
   * ここで保存し直すときに消さないよう読み戻して書き戻す。
   *
   * `updateProfile` は渡さなかった列を null にするので、引き継がないと
   * 初期設定で入れた身長・体重・活動量が /profile の保存で消える。
   */
  const [body, setBody] = useState<{
    heightCm: number | null;
    weightKg: number | null;
    activity: Activity | null;
  }>({ heightCm: null, weightKg: null, activity: null });
  const [weight, setWeight] = useState('60');
  const [activity, setActivity] = useState<Activity>('normal');
  const [typed, setTyped] = useState({ kcal: '', proteinG: '', fatG: '', carbsG: '' });
  const [tagOptions, setTagOptions] = useState<string[]>([]);
  const [avoidTags, setAvoidTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [maxPrepMin, setMaxPrepMin] = useState('');

  useEffect(() => {
    let alive = true;

    (async () => {
      const [{ recipes }, profiles] = await Promise.all([
        openDatabases(),
        listProfiles(openAppData()),
      ]);
      const tags = await loadTags(recipes);
      if (!alive) return;

      setTagOptions(tags);

      const existing = adding
        ? undefined
        : (profiles.find((profile) => profile.id === editId) ??
          profiles.find((profile) => profile.active) ??
          profiles[0]);
      if (existing) {
        setProfileId(existing.id);
        setName(existing.name);
        // 保存済みのプロフィールには目標の数値があるので、玄人の入力から始める。
        setMode('expert');
        setTyped({
          kcal: String(existing.targets.kcal),
          proteinG: String(existing.targets.proteinG),
          fatG: String(existing.targets.fatG),
          carbsG: String(existing.targets.carbsG),
        });
        setSex(existing.sex);
        setGoal(existing.goal);
        setBody({
          heightCm: existing.heightCm,
          weightKg: existing.weightKg,
          activity: existing.activity,
        });
        // かんたんモードに切り替えたときに、既定の 60kg で計算し直さないよう読み戻す。
        if (existing.weightKg !== null) setWeight(String(existing.weightKg));
        if (existing.activity !== null) setActivity(existing.activity);
        setAge(existing.age === null ? '' : String(existing.age));
        setAvoidTags(existing.avoidTags);
        setMaxPrepMin(existing.maxPrepMin === null ? '' : String(existing.maxPrepMin));
      }

      setLoading(false);
    })().catch((error: unknown) => {
      console.error('プロフィールを読み込めませんでした', error);
      if (!alive) return;
      setNotice('プロフィールを読み込めませんでした。');
      setLoading(false);
    });

    return () => {
      alive = false;
    };
  }, [adding, editId]);

  const weightKg = parsePositive(weight);
  const estimated =
    mode === 'beginner' && sex !== null && weightKg !== null
      ? estimateTargets({ sex, weightKg, activity, ...(goal === null ? {} : { goal }) })
      : null;
  // レシピDBのタグに、自分で足したタグを足して並べる(選択中のものは全部出す)。
  const shownTags = [...tagOptions, ...avoidTags.filter((tag) => !tagOptions.includes(tag))];

  async function onSave() {
    const trimmedName = name.trim();
    if (trimmedName === '') {
      setNotice('名前を入れてください。');
      return;
    }

    if (mode === 'beginner' && sex === null) {
      setNotice('性別を選ぶと、目安を計算できます。');
      return;
    }

    const targets = mode === 'beginner' ? estimated : typedTargets();
    if (targets === null) {
      setNotice(
        mode === 'beginner'
          ? '体重を数値で入れてください。'
          : 'kcal と P / F / C を数値で入れてください。',
      );
      return;
    }

    // 年齢は任意入力。空なら null で保存し、栄養画面が入力を促す。
    const ageText = age.trim();
    const ageYears = ageText === '' ? undefined : parseAge(ageText);
    if (ageText !== '' && ageYears === undefined) {
      setNotice('年齢は 15〜120 の整数で入れてください。');
      return;
    }

    const prepText = maxPrepMin.trim();
    const limited = prepText === '' ? undefined : (parsePositive(prepText) ?? undefined);
    if (prepText !== '' && limited === undefined) {
      setNotice('調理時間の上限は分を数値で入れてください。');
      return;
    }

    setSaving(true);
    setNotice(null);
    try {
      const data = openAppData();
      const input = {
        name: trimmedName,
        targets,
        avoidTags,
        ...(sex === null ? {} : { sex }),
        ...(goal === null ? {} : { goal }),
        // からだのこと(#135)。かんたんモードで入れた値があればそれ、無ければ
        // 読み込んだ値をそのまま書き戻す(この画面は身長を聞かない)。
        ...carriedBody(body, mode, weightKg, activity),
        ...(ageYears === undefined ? {} : { age: ageYears }),
        ...(limited === undefined ? {} : { maxPrepMin: limited }),
      };

      let savedId: string;
      if (profileId === null) {
        savedId = await saveProfile(data, input);
        setProfileId(savedId);
      } else {
        await updateProfile(data, profileId, input);
        savedId = profileId;
      }

      // 目標や体の情報が変わったので、この人の献立を組み直す。保存はもう済んでいる。
      try {
        await rebuild(savedId);
      } catch (error) {
        console.error('献立を組み直せませんでした', error);
        setNotice('保存しました。献立を組み直せませんでした。もう一度保存してください。');
        return;
      }

      if (adding) {
        // 追加した人は一覧に出る。どの人の献立を組むかは一覧で選ぶ。
        router.replace('/profiles');
      } else {
        // 保存できたら献立画面へ戻る。`/` は保存済みのプロフィールを見て月間の献立を出す。
        // 保存できたことは移動先でも分かるよう、`saved` を渡して `/` に知らせを出させる。
        // タブの画面はスタックに残っているので、置き換えずに戻る(作り直さない)。
        router.dismissTo({ pathname: '/', params: { saved: '1' } });
      }
    } catch (error) {
      console.error('プロフィールを保存できませんでした', error);
      setNotice('保存できませんでした。もう一度試してください。');
    } finally {
      setSaving(false);
    }
  }

  function toggleTag(tag: string) {
    setAvoidTags((current) =>
      current.includes(tag) ? current.filter((other) => other !== tag) : [...current, tag],
    );
  }

  function addCustomTag() {
    const tag = customTag.trim();
    if (tag === '') return;
    setAvoidTags((current) => (current.includes(tag) ? current : [...current, tag]));
    setCustomTag('');
  }

  /** ルートの `id`。空なら「指定なし」として扱う。 */
function parseId(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === undefined || raw === '' ? null : raw;
}

/** 玄人モードの4つの入力。DB の目標値は整数なので、四捨五入して返す。 */
  function typedTargets(): NutritionTargets | null {
    const kcal = parsePositive(typed.kcal);
    const proteinG = parsePositive(typed.proteinG);
    const fatG = parsePositive(typed.fatG);
    const carbsG = parsePositive(typed.carbsG);
    if (kcal === null || proteinG === null || fatG === null || carbsG === null) return null;
    return {
      kcal: Math.round(kcal),
      proteinG: Math.round(proteinG),
      fatG: Math.round(fatG),
      carbsG: Math.round(carbsG),
    };
  }

  // 設定・プロフィール一覧・栄養画面から開く。深いリンクで直接開くと戻り先が無いので、
  // 押しても何も起きない状態にせず、ホームへ移る。
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const insets = useSafeAreaInsets();

  if (progress !== null) return <RebuildingScreen done={progress.done} total={progress.total} />;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: spacing.lg + insets.top, paddingBottom: spacing.xxl + insets.bottom },
      ]}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="戻る"
          onPress={back}
          hitSlop={12}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.heading}>{adding ? '家族を追加' : 'プロフィール'}</Text>
      </View>
      <Text style={styles.lead}>1日の目標を決めます。あとから何度でも変えられます。</Text>

      {loading ? (
        <Notice text="プロフィールを読み込んでいます" busy />
      ) : (
        <>
          <Section title="名前">
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="例: ゆうま"
              placeholderTextColor={colors.textMuted}
            />
          </Section>

          <Section
            title="年齢と性別"
            note="ビタミン・ミネラルの基準値(日本人の食事摂取基準 2025)を引くのに使います。"
          >
            <NumberField label="年齢" unit="歳" value={age} onChangeText={setAge} />
            <Choice label="性別" options={SEXES} value={sex} onChange={setSex} />
          </Section>

          <Section title="目標の決め方" note="身体情報から目安を出すか、数値を直接入れるかを選べます。">
            <Choice label="入力のしかた" options={MODES} value={mode} onChange={setMode} />

            {mode === 'beginner' ? (
              <>
                <NumberField label="体重" unit="kg" value={weight} onChangeText={setWeight} />
                <Choice label="運動量" options={ACTIVITIES} value={activity} onChange={setActivity} />
                <Text style={styles.note}>低い=座り中心 / ふつう=週2〜3回 / 高い=週4回以上</Text>
                <Text style={styles.estimate}>
                  {estimated
                    ? `目安: ${estimated.kcal} kcal / P ${estimated.proteinG}g / F ${estimated.fatG}g / C ${estimated.carbsG}g`
                    : '体重を入れると目安が出ます。'}
                </Text>
              </>
            ) : (
              <View style={styles.numberGrid}>
                <NumberField
                  label="kcal"
                  value={typed.kcal}
                  onChangeText={(kcal) => setTyped((current) => ({ ...current, kcal }))}
                />
                <NumberField
                  label="P (g)"
                  value={typed.proteinG}
                  onChangeText={(proteinG) => setTyped((current) => ({ ...current, proteinG }))}
                />
                <NumberField
                  label="F (g)"
                  value={typed.fatG}
                  onChangeText={(fatG) => setTyped((current) => ({ ...current, fatG }))}
                />
                <NumberField
                  label="C (g)"
                  value={typed.carbsG}
                  onChangeText={(carbsG) => setTyped((current) => ({ ...current, carbsG }))}
                />
              </View>
            )}
          </Section>

          <Section title="避けたいタグ" note="このタグを持つレシピは献立に入りません。">
            <View style={styles.tagRow}>
              {shownTags.map((tag) => (
                <Tag key={tag} label={tag} selected={avoidTags.includes(tag)} onPress={() => toggleTag(tag)} />
              ))}
            </View>
            <View style={styles.customTagRow}>
              <TextInput
                style={[styles.input, styles.customTagInput]}
                value={customTag}
                onChangeText={setCustomTag}
                placeholder="一覧に無いもの(例: えび)"
                placeholderTextColor={colors.textMuted}
                onSubmitEditing={addCustomTag}
                returnKeyType="done"
              />
              <Pressable
                accessibilityRole="button"
                onPress={addCustomTag}
                style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
              >
                <Text style={styles.addButtonLabel}>追加</Text>
              </Pressable>
            </View>
          </Section>

          <Section title="調理時間の上限" note="1食あたり。空のままなら制限しません。">
            <NumberField label="上限" unit="分" value={maxPrepMin} onChangeText={setMaxPrepMin} />
          </Section>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: saving }}
            disabled={saving}
            onPress={onSave}
            style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
          >
            <Text style={styles.saveButtonLabel}>{saving ? '保存しています…' : '保存する'}</Text>
          </Pressable>

          {notice === null ? null : <Text style={styles.notice}>{notice}</Text>}
        </>
      )}
    </ScrollView>
  );
}

/** 見出しと説明を持つまとまり。 */
function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {note === undefined ? null : <Text style={styles.note}>{note}</Text>}
      {children}
    </View>
  );
}

/** 横に並べた選択肢のうち、1つを選ぶ。 */
function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  /** 未選択を許すため null も受ける(選ばれていない選択肢はどれも強調しない)。 */
  value: T | null;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.choiceRow}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChange(option.value)}
              style={({ pressed }) => [
                styles.choice,
                selected && styles.choiceSelected,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.choiceLabel, selected && styles.choiceLabelSelected]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** 数値を入れる欄。`unit` があれば右に添える。 */
function NumberField({
  label,
  value,
  onChangeText,
  unit,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  unit?: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.numberInputRow}>
        <TextInput
          style={[styles.input, styles.numberInput]}
          value={value}
          onChangeText={onChangeText}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor={colors.textMuted}
        />
        {unit === undefined ? null : <Text style={styles.unit}>{unit}</Text>}
      </View>
    </View>
  );
}

/** 押して選ぶタグ。 */
function Tag({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.tag, selected && styles.tagSelected, pressed && styles.pressed]}
    >
      <Text style={[styles.tagLabel, selected && styles.tagLabelSelected]}>{label}</Text>
    </Pressable>
  );
}

/** 入力欄の文字を数値にする。空・数字でない・0 以下は null。 */
function parsePositive(text: string): number | null {
  const value = Number(text.trim());
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** 年齢(歳)。整数のみ。食事摂取基準の区分(18〜75歳以上)に載る範囲だけ受ける。 */
function parseAge(text: string): number | undefined {
  const value = Number(text.trim());
  if (!Number.isInteger(value) || value < 15 || value > 120) return undefined;
  return value;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  heading: {
    fontSize: typography.size.heading,
    lineHeight: typography.lineHeight.heading,
    fontWeight: typography.weight.bold,
    color: colors.text,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  back: {
    fontSize: typography.size.heading,
    lineHeight: typography.lineHeight.heading,
    color: colors.textMuted,
  },
  pressed: {
    opacity: 0.55,
  },
  lead: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  note: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  choiceRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  choice: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  choiceSelected: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
  },
  choiceLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  choiceLabelSelected: {
    color: colors.text,
    fontWeight: typography.weight.semibold,
  },
  numberGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  numberInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  numberInput: {
    flex: 1,
  },
  unit: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  estimate: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  tagSelected: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
  },
  tagLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  tagLabelSelected: {
    color: colors.text,
    fontWeight: typography.weight.medium,
  },
  customTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  customTagInput: {
    flex: 1,
  },
  addButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  addButtonLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  saveButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
  },
  saveButtonLabel: {
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
  },
  notice: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
});
