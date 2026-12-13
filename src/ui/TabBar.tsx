/**
 * 画面下のタブ。今日 / 献立 / 買い物 / 設定。
 *
 * どのタブが選ばれているかはナビゲータ(`expo-router` の `Tabs`)が持ち、押されたらその
 * タブへ移る。この部品は並びと見た目だけを持つ。下端は `bottom` のぶんを空ける
 * (Android のナビゲーションバー、iPhone のホームバーに地を敷いて覆う)。
 */
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '../theme';
import { TabBarIcon, type TabIcon } from './icons';

/** タブ1つ。並べた順が、そのままタブバーの順になる。 */
const TABS = [
  { route: 'index', label: '今日', icon: 'today' },
  { route: 'month', label: '献立', icon: 'plan' },
  { route: 'shopping', label: '買い物', icon: 'shopping' },
  { route: 'settings', label: '設定', icon: 'settings' },
] as const satisfies readonly { route: string; label: string; icon: TabIcon }[];

/** タブの画面のルート名。`(tabs)/` に置いたファイルの名前と1対1。 */
export type TabRoute = (typeof TABS)[number]['route'];

/** タブバーの高さ。下端の余白はこの外側に足す。 */
const BAR_HEIGHT = 76;

/**
 * ナビゲータの `tabBar` に渡す形。
 *
 * `expo-router/tabs` の `BottomTabBarProps` は画面の記述子まで持つが、この部品が読むのは
 * この3つだけなので、その3つだけを受け取る。
 */
export function TabBar({
  state,
  navigateToTab,
  insets,
}: {
  state: { index: number; routes: readonly { key: string; name: string }[] };
  navigateToTab: (routeKey: string) => void;
  insets: { bottom: number };
}) {
  return (
    <TabBarView
      active={state.routes[state.index].name}
      bottom={insets.bottom}
      onSelect={(route) => {
        const tab = state.routes.find((candidate) => candidate.name === route);
        if (tab !== undefined) navigateToTab(tab.key);
      }}
    />
  );
}

/**
 * 見た目だけのタブバー。
 *
 * ナビゲータの外(画面の撮影、`scripts/`)でも、アプリと同じものを並べられるようにする。
 */
export function TabBarView({
  active,
  bottom,
  onSelect,
}: {
  /** 選ばれているタブのルート名。 */
  active: string;
  /** 画面の下端が空ける余白。 */
  bottom: number;
  onSelect: (route: TabRoute) => void;
}) {
  return (
    <View style={[styles.bar, { height: BAR_HEIGHT + bottom, paddingBottom: bottom }]}>
      {TABS.map((tab) => {
        const selected = tab.route === active;
        const color = selected ? colors.accent : colors.quiet;
        return (
          <Pressable
            key={tab.route}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab.label}
            onPress={() => onSelect(tab.route)}
            style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
          >
            <TabBarIcon icon={tab.icon} color={color} />
            <Text style={[styles.label, { color }, selected && styles.labelActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  pressed: {
    opacity: 0.55,
  },
  label: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: typography.weight.medium,
  },
  labelActive: {
    fontWeight: typography.weight.semibold,
  },
});
