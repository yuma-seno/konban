/**
 * 動きのデータを、その時刻の props に落とす。
 *
 * SMIL の意味をそのまま実装してある: `keyTimes` の区間を `easing`(keySplines)で
 * 補間し、区間の外は端の値で止める。`repeatCount="indefinite"` はトラックごとに自分の
 * 尺(`durationMs`、無ければ動き全体の長さ)で経過時刻を折り返して表す。
 */
import type { Easing, Faces, Motion, MascotNode, Shape, Track } from './types';

/** 変換と不透明度が確定した入れ物。 */
export type PosedGroup = {
  readonly kind: 'g';
  readonly transform?: string;
  readonly opacity?: number;
  readonly children: readonly PosedNode[];
};

/** 表示する表情だけを、その時点の不透明度とともに持つ。 */
export type PosedFaces = {
  readonly kind: 'faces';
  readonly layers: readonly { readonly face: readonly PosedNode[]; readonly opacity: number }[];
};

export type PosedNode = PosedGroup | PosedFaces | Shape;

/** cubic-bezier の x(u) と y(u)。x は単調なので、x(u) = t を Newton で解ける。 */
function bezierAt(a: number, b: number, u: number): number {
  const rest = 1 - u;
  return 3 * rest * rest * u * a + 3 * rest * u * u * b + u * u * u;
}

function bezierSlope(a: number, b: number, u: number): number {
  return 3 * a * (1 - u) * (1 - 3 * u) + 3 * b * (2 * u - 3 * u * u) + 3 * u * u;
}

function ease(easing: Easing | 'linear', t: number): number {
  if (easing === 'linear') return t;
  const [x1, y1, x2, y2] = easing;
  let u = t;
  for (let i = 0; i < 8; i += 1) {
    const gap = bezierAt(x1, x2, u) - t;
    if (Math.abs(gap) < 1e-6) break;
    const slope = bezierSlope(x1, x2, u);
    if (Math.abs(slope) < 1e-6) break;
    u = Math.min(1, Math.max(0, u - gap / slope));
  }
  return bezierAt(y1, y2, u);
}

/** キーフレーム列の、進み具合 `progress`(0〜1)での値。 */
export function valueAt(track: Track, progress: number): readonly number[] {
  const { keyTimes, values } = track;
  const last = keyTimes.length - 1;
  const t = progress <= 0 ? 0 : progress >= 1 ? 1 : progress;
  if (t <= keyTimes[0]) return values[0];
  if (t >= keyTimes[last]) return values[last];
  let i = 0;
  while (i < last - 1 && t >= keyTimes[i + 1]) i += 1;
  const span = keyTimes[i + 1] - keyTimes[i];
  // 同じ keyTimes が 2 つ並ぶ列(designs に 0.99;0.99 がある)は、そこで切り替わる。
  const local = span <= 0 ? 1 : (t - keyTimes[i]) / span;
  const easing = track.easing.length === 1 ? track.easing[0] : track.easing[i];
  const e = ease(easing, local);
  const from = values[i];
  const to = values[i + 1];
  return from.map((value, j) => value + (to[j] - value) * e);
}

/** 数値を SVG に書ける形にする。丸めないと props が毎フレームわずかに変わる。 */
function round(value: number): number {
  return Math.round(value * 1000) / 1000;
}

/**
 * トラックの進み具合(0〜1)。SMIL の各アニメーションは `dur` ごとに自分の時計で回るので、
 * 位相は経過時刻そのものから取る。折り返した周期から取ると、尺の違うトラック(09 の手)
 * が周期の変わり目で飛ぶ——3400ms とその次の 0ms で位相が 0.778 と 0 になる。
 */
function phase(ms: number, span: number): number {
  return (((ms % span) + span) % span) / span;
}

function trackPhase(track: Track, elapsedMs: number, motionMs: number): number {
  return phase(elapsedMs, track.durationMs ?? motionMs);
}

function transformOf(node: MascotNode & { kind: 'g' }, elapsedMs: number, motionMs: number): string | undefined {
  const parts: string[] = [];
  const translate = node.tracks?.translate;
  if (translate) {
    const [x, y] = valueAt(translate, trackPhase(translate, elapsedMs, motionMs));
    parts.push(`translate(${round(x)} ${round(y)})`);
  }
  const rotate = node.tracks?.rotate;
  if (rotate) {
    const value = valueAt(rotate, trackPhase(rotate, elapsedMs, motionMs));
    parts.push(
      value.length === 3
        ? `rotate(${round(value[0])} ${round(value[1])} ${round(value[2])})`
        : `rotate(${round(value[0])})`,
    );
  }
  const scale = node.tracks?.scale;
  if (scale) {
    const [x, y] = valueAt(scale, trackPhase(scale, elapsedMs, motionMs));
    parts.push(`scale(${round(x)} ${round(y)})`);
  }
  if (parts.length > 0) return parts.join(' ');
  return node.transform;
}

function fadeOf(node: MascotNode & { kind: 'g' }, elapsedMs: number, motionMs: number): number | undefined {
  const fade = node.tracks?.fade;
  if (!fade) return undefined;
  return valueAt(fade, trackPhase(fade, elapsedMs, motionMs))[0];
}

function poseFaces(node: Faces, elapsedMs: number, motionMs: number): PosedFaces {
  const progress = phase(elapsedMs, motionMs);
  return {
    kind: 'faces',
    layers: node.layers.map((layer) => ({
      face: layer.face.map((child) => poseNode(child, elapsedMs, motionMs)),
      opacity: round(
        valueAt(
          {
            keyTimes: node.keyTimes,
            values: layer.weights.map((weight) => [weight]),
            easing: node.easing,
          },
          progress,
        )[0],
      ),
    })),
  };
}

function poseNode(node: MascotNode, elapsedMs: number, motionMs: number): PosedNode {
  if (node.kind === 'faces') return poseFaces(node, elapsedMs, motionMs);
  if (node.kind === 'g') {
    return {
      kind: 'g',
      transform: transformOf(node, elapsedMs, motionMs),
      opacity: fadeOf(node, elapsedMs, motionMs),
      children: node.children.map((child) => poseNode(child, elapsedMs, motionMs)),
    };
  }
  return node;
}

/**
 * 動きの `elapsedMs` 時点の姿。折り返しはトラックごとの `phase` が行うので、ここでは
 * 経過時刻をそのまま渡す。09 の手は 0.9 秒、本体は 3.4 秒で、互いに素な別の時計を持つ。
 */
export function poseAt(motion: Motion, elapsedMs: number): readonly PosedNode[] {
  return motion.nodes.map((node) => poseNode(node, elapsedMs, motion.durationMs));
}
