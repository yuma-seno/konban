/**
 * マスコットの動きを表すデータの形。
 *
 * designs/130 の `12-mascot-anim.svg` は SMIL(要素の中に `<animate>` を書く方式)で
 * 書かれている。react-native-svg は SMIL を再生しないので、キーフレームだけをこの形に
 * 写し、`pose.ts` が毎フレーム評価して props に落とす。図形は SVG の要素をそのまま
 * 1 対 1 で持つ(写すときに形を解釈し直すと、designs とのずれがどこで生まれたか
 * 分からなくなる)。
 */

/** cubic-bezier(x1, y1, x2, y2)。SMIL の `keySplines` と同じ意味。 */
export type Easing = readonly [number, number, number, number];

/**
 * SMIL のキーフレーム 1 本分。
 *
 * `values` の各要素は属性ごとの値の組。translate と scale は `[x, y]`、rotate は
 * 中心を持つとき `[角度, cx, cy]`、opacity は `[不透明度]`。
 */
export type Track = {
  /** 0〜1 の時刻。`values` と同じ長さ。 */
  readonly keyTimes: readonly number[];
  readonly values: readonly (readonly number[])[];
  /**
   * 区間ごとの easing。要素が 1 つならすべての区間に同じものを掛ける
   * (designs/130 の `keySplines` は、1 本を除いて全区間が同じ値だった)。
   */
  readonly easing: readonly (Easing | 'linear')[];
  /**
   * このトラックだけの周期。省くと動き全体の長さを使う。
   * designs の 09(てをふる)の手だけが 0.9 秒で別に回っている。
   */
  readonly durationMs?: number;
};

/** 図形。動きの対象にはならない(動くのは親の `g` の変換と不透明度だけ)。 */
export type Shape =
  | {
      readonly kind: 'path';
      readonly d: string;
      readonly fill?: string;
      readonly stroke?: string;
      readonly strokeWidth?: number;
      readonly strokeLinecap?: 'round';
      readonly transform?: string;
    }
  | {
      readonly kind: 'circle';
      readonly cx: number;
      readonly cy: number;
      readonly r: number;
      readonly fill?: string;
      readonly stroke?: string;
      readonly strokeWidth?: number;
      readonly opacity?: number;
      readonly transform?: string;
    }
  | {
      readonly kind: 'ellipse';
      readonly cx: number;
      readonly cy: number;
      readonly rx: number;
      readonly ry: number;
      readonly fill: string;
      readonly transform?: string;
    }
  | {
      readonly kind: 'rect';
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
      readonly rx?: number;
      readonly fill: string;
      readonly transform?: string;
    }
  | {
      readonly kind: 'text';
      readonly x: number;
      readonly y: number;
      readonly text: string;
      readonly fontSize: number;
      readonly fontWeight: '600';
      readonly fill: string;
      readonly transform?: string;
    };

/**
 * 表情の切り替え。designs では表情を何枚か重ねておき、opacity で見せる 1 枚を
 * 選んでいる。その構造をそのまま持つ: `keyTimes` は 1 本で、表情ごとに重みだけが違う。
 */
export type Faces = {
  readonly kind: 'faces';
  readonly keyTimes: readonly number[];
  readonly easing: readonly (Easing | 'linear')[];
  readonly layers: readonly {
    readonly face: readonly MascotNode[];
    /** `keyTimes` に対する不透明度。0 のところは画面に出ていない。 */
    readonly weights: readonly number[];
  }[];
};

/** 変換と不透明度をまとめて持つ入れ物。SMIL の `<g>` に対応する。 */
export type Group = {
  readonly kind: 'g';
  /** 静的な変換。同じ種類のトラックがあれば、そちらが上書きする(SMIL と同じ)。 */
  readonly transform?: string;
  readonly tracks?: {
    readonly translate?: Track;
    readonly rotate?: Track;
    readonly scale?: Track;
    readonly fade?: Track;
  };
  readonly children: readonly MascotNode[];
};

export type MascotNode = Shape | Group | Faces;

export type Motion = {
  /** 画面に出す名前(designs/130 の見出しと同じ)。 */
  readonly label: string;
  readonly durationMs: number;
  readonly nodes: readonly MascotNode[];
};
