/**
 * 画面を、デザインと同じ大きさで描くための入口(`npm run screenshots:shopping` から使う)。
 *
 * 実装した画面は値を受け取って描くだけの部品なので(`src/screens/`)、ここにデザインと
 * 同じ内容の値を置けば、ネイティブのビルド無しで見た目を確認できる。react-native-web が
 * `react-native` の部品を HTML にし、chromium がそれを撮る。iPhone の実機とは字の形も
 * 行の高さも同じではないので、確かめられるのは構成・階層・余白まで。
 *
 * 値は `designs/130` の 06・07 と同じ並びにしてある。デザインと見比べるためのものなので、
 * 実際の DB から読まない。
 */
import { createRoot } from 'react-dom/client';
import { View } from 'react-native';

import { AddItemSheet } from '../../src/screens/pantry/AddItemSheet';
import { PantryScreen } from '../../src/screens/pantry/PantryScreen';
import { ProfileListScreen } from '../../src/screens/profile/ProfileListScreen';
import { RangePicker } from '../../src/screens/shopping/RangePicker';
import { ShoppingScreen } from '../../src/screens/shopping/ShoppingScreen';
import type { PantryItem } from '../../src/data';
import { pantryGroups } from '../../src/pantry/view';
import { colors } from '../../src/theme';
import { TabBarView } from '../../src/ui/TabBar';

const TODAY = '2025-12-12';

const SHOPPING = {
  rangeLabel: '12月12日 〜 12月14日',
  summary: '3日分 ・ 18品 ・ 調味料を除く',
  low: { name: 'しょうゆ', percent: 18 },
  usePantry: true,
  onTogglePantry: () => undefined,
  onChangeRange: () => undefined,
  onOpenPantry: () => undefined,
  notice: null,
  checked: new Set<string>(),
  onCheck: () => undefined,
  groups: [
    {
      aisle: '野菜' as const,
      items: [
        { name: '玉ねぎ', g: 320 },
        { name: 'にんじん', g: 180 },
        { name: 'キャベツ', g: 400 },
        { name: 'ほうれん草', g: 200 },
      ],
    },
    {
      aisle: '肉・魚' as const,
      items: [
        { name: '鶏むね肉', g: 400 },
        { name: '鮭', g: 240 },
      ],
    },
    {
      aisle: '乳製品・卵' as const,
      items: [
        { name: '卵', g: 240 },
        { name: '牛乳', g: 200 },
      ],
    },
  ],
  condiments: [
    { name: 'しょうゆ', g: 18 },
    { name: '塩', g: 4 },
    { name: 'サラダ油', g: 8 },
    { name: 'みりん', g: 12 },
    { name: '砂糖', g: 6 },
    { name: '味噌', g: 20 },
  ],
};

const RANGE = {
  range: { from: '2025-12-12', to: '2025-12-14' },
  summary: {
    rangeLabel: '12月12日 〜 12月14日',
    summary: '3日分 ・ 18品 ・ 調味料を除く',
    preview: ['玉ねぎ 320 g ・ にんじん 180 g', '鶏むね肉 400 g ・ 鮭 240 g'],
    more: 'ほか 14品 ・ 調味料 6品は省略',
  },
  onCommit: () => undefined,
  onCancel: () => undefined,
};

const PANTRY: PantryItem[] = [
  { id: 'pantry-1', name: 'キャベツ', quantity: 500, purchased: 1000, unit: 'g', expiresAt: '2025-12-14' },
  { id: 'pantry-2', name: 'にんじん', quantity: 200, purchased: 400, unit: 'g', expiresAt: '2025-12-17' },
  { id: 'pantry-3', name: '玉ねぎ', quantity: 300, purchased: 600, unit: 'g', expiresAt: '2025-12-18' },
  { id: 'pantry-4', name: '鶏むね肉', quantity: 200, purchased: 400, unit: 'g', expiresAt: '2025-12-14' },
  { id: 'pantry-5', name: '鮭', quantity: 120, purchased: 240, unit: 'g', expiresAt: '2025-12-15' },
  { id: 'pantry-6', name: '牛乳', quantity: 200, purchased: 1000, unit: 'g', expiresAt: '2025-12-13' },
  { id: 'pantry-7', name: '卵', quantity: 200, purchased: 400, unit: 'g', expiresAt: '2025-12-19' },
  { id: 'pantry-8', name: 'しょうゆ', quantity: 90, purchased: 500, unit: 'g', expiresAt: '2026-03-31' },
  { id: 'pantry-9', name: 'みりん', quantity: 300, purchased: 500, unit: 'g', expiresAt: '2026-05-31' },
  { id: 'pantry-10', name: '塩', quantity: 200, purchased: 500, unit: 'g', expiresAt: '2027-01-31' },
];

const PROFILES = [
  {
    id: 'member-1',
    name: 'せの',
    kcal: 1900,
    proteinG: 110,
    fatG: 58,
    carbsG: 240,
    avoidTags: ['乳製品', '辛いもの'],
    active: true,
  },
  { id: 'member-2', name: 'ゆう', kcal: 2400, proteinG: 130, fatG: 70, carbsG: 300, avoidTags: [], active: false },
];

function Screen({ name }: { name: string }) {
  const noop = () => undefined;

  switch (name) {
    case 'range':
      return <RangePicker {...RANGE} />;
    case 'pantry':
      return (
        <PantryScreen
          groups={pantryGroups(PANTRY, TODAY)}
          editing={false}
          onToggleEdit={noop}
          onStep={noop}
          onToggleHave={noop}
          onRemove={noop}
          onAdd={noop}
          onBack={noop}
        />
      );
    case 'pantry-edit':
      return (
        <PantryScreen
          groups={pantryGroups(PANTRY, TODAY)}
          editing
          onToggleEdit={noop}
          onStep={noop}
          onToggleHave={noop}
          onRemove={noop}
          onAdd={noop}
          onBack={noop}
        />
      );
    case 'pantry-add':
      return <AddItemSheet existing={['しょうゆ', 'みりん']} onAdd={noop} onClose={noop} />;
    case 'profiles':
      return (
        <ProfileListScreen
          profiles={PROFILES}
          onSelect={noop}
          onAdd={noop}
          onEdit={noop}
          onRebuild={noop}
          onBack={noop}
        />
      );
    case 'shopping-checked':
      // 買ったしるしを付けた行は、消えずにその場に残る(もう一度押すと取り消せる)。
      return <ShoppingScreen {...SHOPPING} checked={new Set(['玉ねぎ', '鶏むね肉'])} />;
    case 'shopping-tabs':
      // 買い物タブの画面。ルート(`src/app/(tabs)/shopping.tsx`)が組むのと同じ並び
      // (リストの下に共通の TabBar)を、画面の部品だけで再現する。
      return (
        <View style={{ flex: 1 }}>
          <ShoppingScreen {...SHOPPING} />
          <TabBarView active="shopping" bottom={0} onSelect={noop} />
        </View>
      );
    default:
      return <ShoppingScreen {...SHOPPING} />;
  }
}

const name = new URLSearchParams(window.location.search).get('screen') ?? 'shopping';

createRoot(document.getElementById('root')!).render(
  <View style={{ width: 390, height: 844, backgroundColor: colors.background }}>
    <Screen name={name} />
  </View>,
);
