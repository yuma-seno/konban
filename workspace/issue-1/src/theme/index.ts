/**
 * 画面の見た目のトークン。色・余白・角丸・タイポはすべてここを通す。
 *
 * ## いまの値は仮
 *
 * 色は淡い緑系(sage 相当)の**仮トークン**で、designer の案(#34)はまだ届いていない。
 * 画面側はトークンの名前だけを参照し、値はこのファイルにしかないので、案が届いたら
 * ここの値を差し替えるだけで全画面に効く(画面のコードは触らない)。
 */

/**
 * 色。
 *
 * 乖離や未達を赤で脅かさない方針なので、警告色は置かない。強い表現は `accent`、
 * 淡い表現は `accentSoft` で足りる。
 */
export const colors = {
  /** 画面の地。 */
  background: '#f4f8f4',
  /** カード・シートなど、地の上に載る面。 */
  surface: '#ffffff',
  /** 本文の文字。 */
  text: '#1a1f1a',
  /** 補助の文字(説明・単位・前後の日)。 */
  textMuted: '#5c6b5e',
  /** 枠線と区切り。 */
  border: '#dde6dd',
  /** 強調。選択中の枠、主ボタンの地。 */
  accent: '#7fa88a',
  /** 強調の淡い版。申告の背景、日次の乖離の淡い表現。 */
  accentSoft: '#e3eee5',
} as const;

/** 余白。画面の外側から要素の間まで、この刻みだけを使う。 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

/** 角丸。 */
export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  /** 丸いボタン・タグ。 */
  full: 999,
} as const;

/**
 * タイポ。サイズと行間は組で使う(`typography.size.body` と
 * `typography.lineHeight.body`)。
 */
export const typography = {
  size: {
    caption: 12,
    body: 15,
    subtitle: 17,
    title: 20,
    heading: 28,
    display: 32,
  },
  lineHeight: {
    caption: 16,
    body: 22,
    subtitle: 24,
    title: 28,
    heading: 34,
    display: 40,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;
