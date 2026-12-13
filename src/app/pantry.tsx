/**
 * 家にあるもの(画面 07)。値の読み書きだけを持ち、並べ方は
 * `src/screens/pantry/PantryScreen.tsx` が決める。
 *
 * 残量は「買った量 − レシピで使った量」の推定なので、ずれはここで手で直す
 * (編集 → − / + と削除)。買ったものは買い物リストのしるしから戻ってくる。
 */
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  addPantryItem,
  listPantry,
  openAppData,
  removePantryItem,
  setPantryQuantity,
  type PantryItem,
} from '../data';
import { quantityStep, stapleItem } from '../pantry/items';
import { pantryGroups } from '../pantry/view';
import { AddItemSheet } from '../screens/pantry/AddItemSheet';
import { PantryScreen } from '../screens/pantry/PantryScreen';
import { todayIso } from '../shopping/range';
import { colors, spacing } from '../theme';

export default function PantryRoute() {
  const today = todayIso(new Date());
  const [items, setItems] = useState<PantryItem[] | null>(null);
  const [editing, setEditing] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    let alive = true;
    listPantry(openAppData())
      .then((saved) => {
        if (alive) setItems(saved);
      })
      .catch((error: unknown) => {
        console.error('家にあるものを読み込めませんでした', error);
        if (alive) setItems([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      {items === null ? (
        <ActivityIndicator style={styles.loading} color={colors.accent} />
      ) : adding ? (
        <AddItemSheet
          existing={items.map((item) => item.name)}
          onClose={() => setAdding(false)}
          onAdd={(name) => {
            void add(name);
          }}
        />
      ) : (
        <PantryScreen
          groups={pantryGroups(items, today)}
          editing={editing}
          onToggleEdit={() => setEditing((current) => !current)}
          onStep={(item, direction) => {
            void step(item, direction);
          }}
          onRemove={(item) => {
            void remove(item);
          }}
          onAdd={() => setAdding(true)}
          onBack={back}
        />
      )}
    </SafeAreaView>
  );

  async function step(item: PantryItem, direction: 1 | -1) {
    await setPantryQuantity(openAppData(), item.id, item.quantity + direction * quantityStep(item));
    await reload();
  }

  async function remove(item: PantryItem) {
    await removePantryItem(openAppData(), item.id);
    await reload();
  }

  async function add(name: string) {
    const item = stapleItem(name, today);
    if (!item) return;
    await addPantryItem(openAppData(), item);
    setAdding(false);
    await reload();
  }

  async function reload() {
    setItems(await listPantry(openAppData()));
  }
}

/** 買い物リストへ戻る。開いた元が無ければホームへ。 */
function back() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    marginTop: spacing.xxl,
  },
});
