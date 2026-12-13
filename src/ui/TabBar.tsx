/**
 * 画面下のタブ。今日 / 献立 / 買い物 / 設定。
 *
 * 4タブは画面の根で、タブを押すとその画面へ移る。押されたあとの移動は画面側が持ち、
 * この部品は「いまどれが選ばれているか」を色と太さで示すだけにする。
 */
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '../theme';
import { TabBarIcon, type TabIcon } from './icons';

export type TabKey = 'today' | 'plan' | 'shopping' | 'settings';

const TABS: readonly { key: TabKey; label: string; icon: TabIcon }[] = [
  { key: 'today', label: '今日', icon: 'today' },
  { key: 'plan', label: '献立', icon: 'plan' },
  { key: 'shopping', label: '買い物', icon: 'shopping' },
  { key: 'settings', label: '設定', icon: 'settings' },
];

export function TabBar({
  active,
  onSelect,
}: {
  active: TabKey;
  onSelect: (tab: TabKey) => void;
}) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const selected = tab.key === active;
        const color = selected ? colors.accent : colors.quiet;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab.label}
            onPress={() => onSelect(tab.key)}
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
    height: 76,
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
