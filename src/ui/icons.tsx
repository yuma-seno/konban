/**
 * 画面の小さな形。食事の絵、タブの絵、検索と鉛筆。
 *
 * アイコンフォントや画像を足さずに View で組む。デザイン(`designs/130`)の絵は線の
 * 少ない幾何形なので、この程度の形で足りる。追加のネイティブモジュールを入れないのは、
 * 実機ビルドをやり直さずに画面を足せるようにするため。
 */
import { StyleSheet, View } from 'react-native';

import { colors } from '../theme';
import type { MealType } from '../solver/types';

/** 食事の絵。食タイプごとに違う形で、名前の左に置く。 */
export function MealIcon({ mealType }: { mealType: MealType }) {
  return (
    <View style={styles.box}>
      {mealType === 'breakfast' && <Bowl egg />}
      {mealType === 'lunch' && <Onigiri />}
      {mealType === 'dinner' && <Bowl fish />}
      {mealType === 'snack' && <Cup />}
    </View>
  );
}

function Bowl({ egg = false, fish = false }: { egg?: boolean; fish?: boolean }) {
  return (
    <View style={styles.bowlWrap}>
      {egg && <View style={styles.egg} />}
      <View style={styles.bowl} />
      {fish && <View style={styles.fish} />}
    </View>
  );
}

function Onigiri() {
  return (
    <View style={styles.onigiriWrap}>
      <View style={styles.onigiriOuter} />
      <View style={styles.onigiriInner} />
      <View style={styles.nori} />
    </View>
  );
}

function Cup() {
  return (
    <View style={styles.cup}>
      <View style={styles.cupLine} />
      <View style={styles.cupBall} />
    </View>
  );
}

/** タブの絵。 */
export type TabIcon = 'today' | 'plan' | 'shopping' | 'settings';

export function TabBarIcon({ icon, color }: { icon: TabIcon; color: string }) {
  return (
    <View style={styles.box}>
      {icon === 'today' && <HomeIcon color={color} />}
      {icon === 'plan' && <CalendarIcon color={color} />}
      {icon === 'shopping' && <BagIcon color={color} />}
      {icon === 'settings' && <PersonIcon color={color} />}
    </View>
  );
}

function HomeIcon({ color }: { color: string }) {
  return (
    <View style={styles.homeWrap}>
      <View style={[styles.homeRoof, { borderBottomColor: color }]} />
      <View style={[styles.homeBody, { borderColor: color }]} />
    </View>
  );
}

function CalendarIcon({ color }: { color: string }) {
  return (
    <View style={[styles.calendar, { borderColor: color }]}>
      <View style={[styles.calendarBar, { backgroundColor: color }]} />
    </View>
  );
}

function BagIcon({ color }: { color: string }) {
  return (
    <View style={styles.bagWrap}>
      <View style={[styles.bagHandle, { borderColor: color }]} />
      <View style={[styles.bag, { borderColor: color }]} />
    </View>
  );
}

function PersonIcon({ color }: { color: string }) {
  return (
    <View style={styles.personWrap}>
      <View style={[styles.personHead, { borderColor: color }]} />
      <View style={[styles.personBody, { borderColor: color }]} />
    </View>
  );
}

/** 食べたものを記録する鉛筆。 */
export function PencilIcon() {
  return (
    <View style={styles.pencilWrap}>
      <View style={styles.pencilBody} />
      <View style={styles.pencilTip} />
    </View>
  );
}

/** 申告のチェック(丸地に白のレ点)。 */
export function CheckBadge({ size = 16 }: { size?: number }) {
  return (
    <View style={[styles.checkBadge, { width: size, height: size, borderRadius: size / 2 }]}>
      <View
        style={[
          styles.checkMark,
          {
            width: size * 0.42,
            height: size * 0.24,
            borderLeftWidth: size * 0.11,
            borderBottomWidth: size * 0.11,
          },
        ]}
      />
    </View>
  );
}

/** 検索欄の虫めがね。 */
export function SearchIcon({ color = colors.textMuted }: { color?: string }) {
  return (
    <View style={styles.searchWrap}>
      <View style={[styles.searchLens, { borderColor: color }]} />
      <View style={[styles.searchHandle, { backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bowlWrap: {
    width: 32,
    height: 26,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bowl: {
    width: 28,
    height: 14,
    borderWidth: 1.8,
    borderTopWidth: 0,
    borderColor: colors.accent,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    backgroundColor: colors.accentSoft,
  },
  egg: {
    position: 'absolute',
    top: 0,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: colors.declared,
  },
  fish: {
    position: 'absolute',
    bottom: 4,
    width: 12,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.declared,
  },
  onigiriWrap: {
    width: 30,
    height: 26,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  onigiriOuter: {
    position: 'absolute',
    top: 0,
    width: 0,
    height: 0,
    borderLeftWidth: 13,
    borderRightWidth: 13,
    borderBottomWidth: 24,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.accent,
    borderRadius: 3,
  },
  onigiriInner: {
    position: 'absolute',
    top: 4,
    width: 0,
    height: 0,
    borderLeftWidth: 9.5,
    borderRightWidth: 9.5,
    borderBottomWidth: 18,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.surface,
  },
  nori: {
    marginBottom: 2,
    width: 11,
    height: 8,
    borderRadius: 1.5,
    backgroundColor: colors.mark,
  },
  cup: {
    width: 18,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.8,
    borderColor: colors.accent,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cupLine: {
    position: 'absolute',
    top: 5,
    width: 10,
    height: 1.6,
    borderRadius: 1,
    backgroundColor: colors.mark,
  },
  cupBall: {
    marginTop: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.declared,
  },
  homeWrap: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 11,
    borderRightWidth: 11,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  homeBody: {
    width: 15,
    height: 10,
    borderWidth: 1.8,
    borderTopWidth: 0,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  calendar: {
    width: 21,
    height: 18,
    borderRadius: 3,
    borderWidth: 1.7,
  },
  calendarBar: {
    marginTop: 4.5,
    height: 1.7,
  },
  bagWrap: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bagHandle: {
    position: 'absolute',
    top: 2,
    width: 9,
    height: 5,
    borderWidth: 1.7,
    borderBottomWidth: 0,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  bag: {
    width: 18,
    height: 14,
    borderWidth: 1.7,
    borderRadius: 3,
  },
  personWrap: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personHead: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    borderWidth: 1.7,
  },
  personBody: {
    marginTop: 2,
    width: 16,
    height: 8,
    borderWidth: 1.7,
    borderBottomWidth: 0,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  pencilWrap: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pencilBody: {
    width: 18,
    height: 6,
    borderRadius: 1.5,
    borderWidth: 1.7,
    borderColor: colors.accent,
    backgroundColor: colors.surface,
    transform: [{ rotate: '-45deg' }],
  },
  pencilTip: {
    position: 'absolute',
    bottom: 4,
    left: 3,
    width: 4,
    height: 4,
    borderRadius: 1,
    backgroundColor: colors.accent,
  },
  checkBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  checkMark: {
    borderColor: colors.surface,
    borderTopWidth: 0,
    borderRightWidth: 0,
    transform: [{ rotate: '-45deg' }],
  },
  searchWrap: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchLens: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1.8,
  },
  searchHandle: {
    position: 'absolute',
    right: 1,
    bottom: 2,
    width: 6,
    height: 1.8,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
  },
});
