/**
 * タブの4画面(今日 / 献立 / 買い物 / 設定)。
 *
 * タブを `Tabs` のナビゲータにするのが、押しても画面が作り直されない理由。開いた画面は
 * そのまま残るので、スクロール位置も選んだ日も消えない。タブの外の画面(1日詳細、栄養、
 * ようこそ画面など)は根の `Stack` が持つ(`src/app/_layout.tsx`)。
 *
 * Expo Router SDK 58 以降、`Tabs` はレイアウトに `<Tabs.Screen>` として明示した
 * 画面だけを表示する(`useVisibleTabsWithRedirect`)。子を渡さないと表示対象が 0 件に
 * なり、初回ルートもリダイレクトも動かず真っ白な画面で止まる(#197)。
 */
import { Tabs } from 'expo-router';

import { TabBar } from '../../ui/TabBar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      // 見出しは各画面が自分で置く(タブの画面は上端から中身を描く)。
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="month" />
      <Tabs.Screen name="shopping" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
