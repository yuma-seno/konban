/**
 * 家にあるもの(画面 07)。値の読み書きだけを持ち、並べ方は
 * `src/screens/pantry/PantryScreen.tsx` が決める。
 *
 * 残量は「買った量 − レシピで使った量」の推定なので、ずれはここで手で直す
 * (調味料は「ある／切れた」、ほかは編集 → − / + と削除)。買ったものは買い物リストのしるしから戻ってくる。
 */
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  addPantryItem,
  listPantry,
  openAppData,
  removePantryItem,
  seedBasicCondiments,
  setPantryQuantity,
  type PantryItem,
} from '../data';
import { ingredientItem, quantityStep, toggledQuantity } from '../pantry/items';
import { pantryGroups } from '../pantry/view';
import { AddItemSheet } from '../screens/pantry/AddItemSheet';
import { PantryScreen } from '../screens/pantry/PantryScreen';
import { todayIso } from '../shopping/range';
import { colors } from '../theme';
import { Notice } from '../ui/Shell';

export default function PantryRoute() {
  const today = todayIso(new Date());
  const [items, setItems] = useState<PantryItem[] | null>(null);
  const [editing, setEditing] = useState(false);
  const [adding, setAdding] = useState(false);
  /** 読み込みに失敗した理由。空の一覧を出すと、消えたように見える。 */
  const [failure, setFailure] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const data = openAppData();
    seedBasicCondiments(data, todayIso(new Date()))
      .then(() => listPantry(data))
      .then((saved) => {
        if (alive) setItems(saved);
      })
      .catch((error: unknown) => {
        console.error('家にあるものを読み込めませんでした', error);
        if (alive) {
          setFailure('家にあるものを読み込めませんでした。もう一度開き直してください。');
          setItems([]);
        }
      });
    return () => {
      alive = false;
    };
  }, []);

  // 「食材を追加」は画面の中の状態。Android の戻るで画面ごと閉じると入力が消えるので、
  // 開いている間は、戻るでシートだけを閉じる。
  useEffect(() => {
    if (!adding) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setAdding(false);
      return true;
    });
    return () => subscription.remove();
  }, [adding]);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="auto" />
      {items === null ? (
        <Notice text="家にあるものを読み込んでいます" busy />
      ) : failure !== null ? (
        <Notice text={failure} />
      ) : adding ? (
        <AddItemSheet
          existing={items.map((item) => item.name)}
          onClose={() => setAdding(false)}
          onAdd={(name, g) => {
            void add(name, g);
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
          onToggleHave={(item) => {
            void toggleHave(item);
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

  async function toggleHave(item: PantryItem) {
    await setPantryQuantity(openAppData(), item.id, toggledQuantity(item));
    await reload();
  }

  async function add(name: string, g: number) {
    await addPantryItem(openAppData(), ingredientItem(name, today, g));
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
});
