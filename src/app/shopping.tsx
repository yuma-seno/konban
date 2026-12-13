/**
 * 買い物リスト(画面 06)。範囲を選び、範囲内の献立の食材を、売り場ごとの買い物リストにする。
 *
 * このファイルが持つのは、DB から読むもの・範囲・家にあるものを省くかどうか・買った
 * しるしの4つだけ。並べ方と文言は `src/screens/shopping/` が決める。
 *
 * 入るのは献立画面(`/`)の上端の導線から。深いリンクで直接開くこともありうるので、
 * この画面の上端にも献立へ戻る道を置く(`headerShown: false` なので、画面の中に置く)。
 * `planId` を渡されたときはその献立を、渡されなければ表示中のプロフィールのいちばん
 * 新しい献立を開く。1日詳細の「この日の買い物を見る」からは `from` でその日が渡ってくる。
 */
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { openDatabases } from '../db';
import type { AppDatabase } from '../db/app/driver';
import { addPantryItem, listPantry, removePantryItem, type StoredPantryItem } from '../db/app/pantry';
import { loadLatestPlan, loadPlan, type StoredPlan } from '../db/app/plans';
import { loadActiveProfile } from '../db/app/profiles';
import { loadEngineRecipes } from '../db/recipes/load';
import { fromPurchase } from '../pantry/items';
import { RangePicker } from '../screens/shopping/RangePicker';
import { ShoppingScreen } from '../screens/shopping/ShoppingScreen';
import type { ShoppingMeal, ShoppingRange } from '../shopping/list';
import { defaultRange, todayIso } from '../shopping/range';
import { shoppingSummary } from '../shopping/summary';
import { shoppingView } from '../shopping/view';
import type { EngineRecipe } from '../solver/types';
import { colors, spacing } from '../theme';
import { TabBar, type TabKey } from '../ui/TabBar';
import { tabRoute } from '../ui/tabs';

/** 画面が読む献立とレシピ。範囲を動かすたびに読み直さないよう、まとめて1回だけ読む。 */
type Source = {
  meals: ShoppingMeal[];
  recipes: EngineRecipe[];
  pantry: StoredPantryItem[];
};

type Load = { status: 'loading' } | { status: 'ready'; source: Source } | { status: 'failed' };

export default function ShoppingRoute() {
  const params = useLocalSearchParams();
  const planId = parsePlanId(params.planId);
  // 1日詳細から来たときは、その日だけの範囲で開く。渡されなければ今日から。
  const from = parseIsoDate(params.from);
  const today = todayIso(new Date());

  const [range, setRange] = useState<ShoppingRange>(() =>
    from === null ? defaultRange(today) : { from, to: from },
  );
  const [usePantry, setUsePantry] = useState(true);
  const [picking, setPicking] = useState(false);
  const [load, setLoad] = useState<Load>({ status: 'loading' });
  /** 買ったしるし。名前 → パントリーの行の id(しるしを外したら行も消す)。 */
  const [bought, setBought] = useState<Record<string, number>>({});

  // タブは切り替えなので、積まずに置き換える(献立・今日の画面と同じ)。
  const selectTab = (tab: TabKey) => router.replace(tabRoute(tab));

  useEffect(() => {
    let active = true;
    readSource(planId).then(
      (source) => {
        if (active) setLoad({ status: 'ready', source });
      },
      (error: unknown) => {
        console.error('買い物リストを読めませんでした', error);
        if (active) setLoad({ status: 'failed' });
      },
    );
    return () => {
      active = false;
    };
  }, [planId]);

  if (load.status !== 'ready') {
    return (
      <Shell>
        <View style={styles.fill}>
          <Text style={styles.loading}>
            {load.status === 'failed'
              ? '買い物リストを読み込めませんでした。少し時間をおいて、もう一度お試しください。'
              : '読み込んでいます…'}
          </Text>
          <TabBar active="shopping" onSelect={selectTab} />
        </View>
      </Shell>
    );
  }

  const { source } = load;
  // この画面でしるしを付けたものは、まだ家にあるものに数えない。数えると、しるしを
  // 付けた瞬間にその行がリストから消えて、取り消せなくなる。
  const boughtIds = new Set(Object.values(bought));
  const pantry = source.pantry.filter((item) => !boughtIds.has(item.id));
  const view = shoppingView({ ...source, pantry, range, usePantry });
  const summary = shoppingSummary(range, view);

  async function onCheck(name: string) {
    const { app } = await openDatabases();
    const existing = bought[name];
    if (existing !== undefined) {
      await removePantryItem(app, existing);
      setBought((current) => {
        const rest = { ...current };
        delete rest[name];
        return rest;
      });
      setLoad((current) =>
        current.status === 'ready'
          ? { ...current, source: { ...current.source, pantry: without(current.source.pantry, existing) } }
          : current,
      );
      return;
    }

    // 買ったものは家に戻る。買った量がそのまま購入量で、期限は食材ごとの日数から。
    const purchase = findPurchase(view, name);
    if (!purchase) return;
    const item = fromPurchase(purchase, today);
    const id = await addPantryItem(app, item);
    setBought((current) => ({ ...current, [name]: id }));
    setLoad((current) =>
      current.status === 'ready'
        ? {
            ...current,
            source: { ...current.source, pantry: [...current.source.pantry, { ...item, id }] },
          }
        : current,
    );
  }

  if (picking) {
    return (
      <Shell>
        <RangePicker
          range={range}
          summary={summary}
          onCancel={() => setPicking(false)}
          onCommit={(next) => {
            // 範囲を引き直すとリストも引き直す。しるしは付け直し(買ったものはもう家にある)。
            setRange(next);
            setBought({});
            setPicking(false);
          }}
        />
      </Shell>
    );
  }

  return (
    <Shell>
      <View style={styles.fill}>
        <ShoppingScreen
          rangeLabel={summary.rangeLabel}
          summary={summary.summary}
          low={view.kind === 'items' ? view.low : null}
          usePantry={usePantry}
          onTogglePantry={() => setUsePantry((current) => !current)}
          onChangeRange={() => setPicking(true)}
          notice={noticeOf(view)}
          onOpenPantry={() => router.push('/pantry')}
          groups={view.kind === 'items' ? view.groups : []}
          condiments={view.kind === 'items' ? view.condiments : []}
          checked={new Set(Object.keys(bought))}
          onCheck={(name) => {
            void onCheck(name);
          }}
        />
        <TabBar active="shopping" onSelect={selectTab} />
      </View>
    </Shell>
  );
}

/** 画面の外枠。`headerShown: false` なので、上端の余白だけここで作る。 */
function Shell({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      {children}
    </SafeAreaView>
  );
}

function noticeOf(view: ReturnType<typeof shoppingView>) {
  if (view.kind === 'empty') {
    return {
      title: 'この範囲で買うものはありません。',
      detail: '献立が入るか、家にあるものが減ると、ここに並びます。',
    };
  }
  if (view.kind === 'mismatch') {
    return {
      title: '献立のレシピが、いまのレシピデータに見つかりませんでした。',
      detail: 'この範囲の献立を作り直すと、買い物リストも作り直せます。',
    };
  }
  return null;
}

/** 買ったしるしの取り消しで、パントリーの行を落とす。 */
function without(pantry: StoredPantryItem[], id: number): StoredPantryItem[] {
  return pantry.filter((item) => item.id !== id);
}

/** 買うものの中から1品を引く。調味料は畳んだ側にしかない。 */
function findPurchase(
  view: ReturnType<typeof shoppingView>,
  name: string,
): { name: string; g: number } | null {
  if (view.kind !== 'items') return null;
  for (const group of view.groups) {
    const found = group.items.find((item) => item.name === name);
    if (found) return found;
  }
  return view.condiments.find((item) => item.name === name) ?? null;
}

/**
 * 画面が読む献立とレシピ。
 *
 * 献立は、`planId` があればそれを、無ければ表示中のプロフィールのいちばん新しい期間の
 * ものを開く。家族ぶんの献立から選ぶと、`/profiles` で切り替えた相手ではなく、先頭の
 * 人の献立でリストを作ってしまう(献立画面は表示中の1人を見ている)。
 */
async function readSource(planId: number | null): Promise<Source> {
  const { app, recipes } = await openDatabases();
  const plan =
    planId === null ? await loadLatestPlanForActive(app) : await loadPlan(app, planId);
  return {
    // `loadPlan` は日付順・食タイプ順に返す。集計が見るのは date と recipeId だけ。
    meals: plan?.slots ?? [],
    recipes: await loadEngineRecipes(recipes),
    pantry: await listPantry(app),
  };
}

/** 表示中のプロフィールの、いちばん新しい献立。まだ誰もいなければ null。 */
async function loadLatestPlanForActive(db: AppDatabase): Promise<StoredPlan | null> {
  const profile = await loadActiveProfile(db);
  return profile === null ? null : loadLatestPlan(db, profile.id);
}

/** `YYYY-MM-DD` のときだけ日付として返す。URL から来る値なので、形を確かめてから使う。 */
function parseIsoDate(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : null;
}

/** ルートの `planId`。数にならない値は「指定なし」として扱う。 */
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
  fill: {
    flex: 1,
  },
  loading: {
    padding: spacing.xl,
    color: colors.textMuted,
  },
});
