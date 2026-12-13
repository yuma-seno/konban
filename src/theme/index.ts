/**
 * 画面の見た目のトークン。色・余白・角丸・タイポはすべてここを通す。
 *
 * 色は #63 で選ばれた A「宵の食卓」。画面側はトークンの名前だけを参照するので、
 * 色を変えるときはこのファイルの値だけでよい。
 */

/**
 * 色。
 *
 * 未達や乖離を赤で脅かさない方針なので、警告色は置かない。強い表現は `accent`、
 * 読ませたい数値は `number`、知る必要のある注意は `notice` と `noticeSoft` で表す。
 */
export const colors = {
  /** 画面の地。 */
  background: '#f3f1e9',
  /** カード・シートなど、地の上に載る面。 */
  surface: '#fbfaf4',
  /** 本文の文字。 */
  text: '#1f2a26',
  /** 補助の文字(説明・単位・前後の日)。 */
  textMuted: '#55625b',
  /** 枠線と区切り。 */
  border: '#d8d5c7',
  /** 強調。選択中の枠、主ボタンの地。 */
  accent: '#2e6b5c',
  /** 強調の淡い版。申告の背景、選択中の面、押下。 */
  accentSoft: '#d9e4db',
  /** 数値の強調。kcal・PFC・合計グラム。乖離の差には使わない。 */
  number: '#16453c',
  /** 注意の文字。失敗ではない情報だけに使い、赤は使わない。 */
  notice: '#835422',
  /** 注意の地。notice と組で帯にする。 */
  noticeSoft: '#f5ead7',
  /** 月間カレンダーの印。献立がある日。 */
  mark: '#b9cfc4',
  /** 申告した日の印。調整が入ったことを琥珀で示す(赤は使わない)。 */
  declared: '#e2a35c',
  /** 補助の文字よりさらに弱い文字。凡例・シートの足元。 */
  quiet: '#646f68',
  /** 一覧の行の区切り。枠線より淡い。 */
  separator: '#e7e3d7',
  /** マスコットの地色。 */
  mascot: '#e2b271',
  /** マスコットの目と口。 */
  mascotInk: '#1f4d42',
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
