/**
 * 買い物リスト(親 Issue §3.4)。範囲を選び、範囲内の献立の食材を名前で合計して出す。
 *
 * 入るのは献立画面(`/`)の上端の導線から。深いリンクで直接開くこともありうるので、
 * この画面の上端にも献立へ戻る道を置く(`headerShown: false` なので、画面の中に置く)。
 * `planId` を渡されたときはその献立を、渡されなければいちばん新しい献立を開く。
 *
 * 範囲を動かすのは手元の計算(`range.ts`)だけで、DB を読み直すのは献立が変わったとき
 * だけ。日付を1日動かすたびにレシピDBを引き直さない。
 */
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { openDatabases } from '../db';
import type { AppDatabase } from '../db/app/driver';
import { listPlans, loadPlan, type PlanSummary, type StoredPlan } from '../db/app/plans';
import { listProfiles } from '../db/app/profiles';
import { loadEngineRecipes } from '../db/recipes/load';
import type { ShoppingListItem, ShoppingMeal, ShoppingRange } from '../shopping/list';
import { defaultRange, shiftRange, todayIso, weekdayOf, type RangeEdge } from '../shopping/range';
import { shoppingView } from '../shopping/view';
import type { EngineRecipe } from '../solver/types';
import { colors, radius, spacing, typography } from '../theme';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'] as const;

/** 画面が読む献立とレシピ。範囲を動かすたびに読み直さないよう、まとめて1回だけ読む。 */
type ShoppingSource = {
  meals: ShoppingMeal[];
  recipes: EngineRecipe[];
};

/** 画面の読み込みの途中経過。 */
type Load =
  | { status: 'loading' }
  | { status: 'ready'; source: ShoppingSource }
  | { status: 'failed' };

export default function ShoppingScreen() {
  const params = useLocalSearchParams();
  const planId = parsePlanId(params.planId);
  // 1日詳細の「この日の買い物を見る」から来たときは、その日だけの範囲で開く。
  // 渡されなければ今日から日曜まで(この画面の既定)。
  const from = parseIsoDate(params.from);

  const [range, setRange] = useState<ShoppingRange>(() =>
    from === null ? defaultRange(todayIso(new Date())) : { from, to: from },
  );
  const [load, setLoad] = useState<Load>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    readSource(planId).then(
      (next) => {
        if (active) setLoad({ status: 'ready', source: next });
      },
      (error: unknown) => {
        console.error('買い物リストを読めませんでした', error);
        if (active) setLoad({ status: 'failed' });
      },
    );
    return () => {
      active = false;
    };
  }, [planId, attempt]);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="月間の献立に戻る"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Text style={styles.backText}>‹ 献立</Text>
        </Pressable>
        <Text style={styles.title}>買い物リスト</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.lead}>選んだ範囲の食材を、名前ごとにまとめます。</Text>

        <Text style={styles.sectionLabel}>範囲</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setRange(defaultRange(todayIso(new Date())))}
          style={styles.preset}
        >
          <Text style={styles.presetText}>今日〜日曜</Text>
        </Pressable>

        <RangeRow edge="from" range={range} onChange={setRange} />
        <RangeRow edge="to" range={range} onChange={setRange} />

        <Body
          load={load}
          range={range}
          onRetry={() => {
            setLoad({ status: 'loading' });
            setAttempt((count) => count + 1);
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

/**
 * 出せるものがあるかで描き分ける。
 *
 * 一覧は範囲から毎回その場で作る。範囲を動かすたびに必要な計算で、レシピDBを引き直す
 * わけではないため、覚えておく必要がない。
 */
function Body({ load, range, onRetry }: { load: Load; range: ShoppingRange; onRetry: () => void }) {
  if (load.status === 'failed') {
    return (
      <Note title="買い物リストを読み込めませんでした。" detail="少し時間をおいて、もう一度お試しください。">
        <Pressable accessibilityRole="button" onPress={onRetry} style={styles.preset}>
          <Text style={styles.presetText}>読み直す</Text>
        </Pressable>
      </Note>
    );
  }
  if (load.status === 'loading') {
    return <Text style={styles.sectionLabel}>読み込んでいます…</Text>;
  }

  const view = shoppingView({ ...load.source, range });
  if (view.kind === 'items') {
    return <Items items={view.items} />;
  }
  if (view.kind === 'empty') {
    return (
      <Note
        title="この範囲の献立はまだありません。"
        detail="献立が入ると、この範囲の食材がここにまとまります。"
      />
    );
  }
  return (
    <Note
      title="献立のレシピが、いまのレシピデータに見つかりませんでした。"
      detail="この範囲の献立を作り直すと、買い物リストも作り直せます。"
    />
  );
}

function Items({ items }: { items: ShoppingListItem[] }) {
  return (
    <View style={styles.list}>
      <Text style={styles.count}>{items.length}品</Text>
      {items.map((item) => (
        <View key={item.name} style={styles.item}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemGram}>{item.g}g</Text>
        </View>
      ))}
    </View>
  );
}

/** 淡く案内するための枠。叱らないので、色は強調の淡い版だけを使う。 */
function Note({
  title,
  detail,
  children,
}: {
  title: string;
  detail: string;
  children?: ReactNode;
}) {
  return (
    <View style={styles.note}>
      <Text style={styles.noteTitle}>{title}</Text>
      <Text style={styles.noteDetail}>{detail}</Text>
      {children}
    </View>
  );
}

/** 範囲の片端。開始日・終了日を1日ずつ動かす。 */
function RangeRow({
  edge,
  range,
  onChange,
}: {
  edge: RangeEdge;
  range: ShoppingRange;
  onChange: (range: ShoppingRange) => void;
}) {
  const label = edge === 'from' ? '開始' : '終了';
  const date = edge === 'from' ? range.from : range.to;
  return (
    <View style={styles.rangeRow}>
      <Text style={styles.rangeLabel}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}を1日前に`}
        onPress={() => onChange(shiftRange(range, edge, -1))}
        style={styles.step}
      >
        <Text style={styles.stepText}>‹</Text>
      </Pressable>
      <Text style={styles.rangeDate}>{formatDay(date)}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}を1日後に`}
        onPress={() => onChange(shiftRange(range, edge, 1))}
        style={styles.step}
      >
        <Text style={styles.stepText}>›</Text>
      </Pressable>
    </View>
  );
}

/** `YYYY-MM-DD` を「1月5日(月)」にする。 */
function formatDay(date: string): string {
  const month = Number(date.slice(5, 7));
  const day = Number(date.slice(8, 10));
  return `${month}月${day}日(${WEEKDAYS[weekdayOf(date)]})`;
}

/**
 * 画面が読む献立とレシピ。
 *
 * 献立は、`planId` があればそれを、無ければいちばん新しい期間のものを開く。プロフィール
 * は家族ぶん複数ありうるので、どのプロフィールの献立でも開始日がいちばん新しいものを選ぶ。
 */
async function readSource(planId: number | null): Promise<ShoppingSource> {
  const { app, recipes } = await openDatabases();
  const plan = planId === null ? await loadLatestPlan(app) : await loadPlan(app, planId);
  return {
    // `loadPlan` は日付順・食タイプ順に返す。集計が見るのは date と recipeId だけ。
    meals: plan?.slots ?? [],
    recipes: await loadEngineRecipes(recipes),
  };
}

async function loadLatestPlan(db: AppDatabase): Promise<StoredPlan | null> {
  const plans = (
    await Promise.all((await listProfiles(db)).map((profile) => listPlans(db, profile.id)))
  ).flat();
  const latest = plans.reduce<PlanSummary | null>(
    (best, plan) => (best === null || plan.startDate > best.startDate ? plan : best),
    null,
  );
  return latest === null ? null : loadPlan(db, latest.id);
}

/** ルートの `planId`。数にならない値は「指定なし」として扱う。 */
/** `YYYY-MM-DD` のときだけ日付として返す。URL から来る値なので、形を確かめてから使う。 */
function parseIsoDate(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : null;
}

function parsePlanId(value: string | string[] | undefined): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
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
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  lead: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  sectionLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  preset: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
  },
  presetText: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  rangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rangeLabel: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  rangeDate: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.size.subtitle,
    lineHeight: typography.lineHeight.subtitle,
    color: colors.text,
  },
  step: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  stepText: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    color: colors.accent,
  },
  list: {
    gap: spacing.sm,
  },
  count: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  itemName: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  itemGram: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.textMuted,
  },
  note: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  noteTitle: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.text,
  },
  noteDetail: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.textMuted,
  },
});
