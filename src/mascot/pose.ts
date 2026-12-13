/**
 * 動きのデータを、その時刻の props に落とす。
 *
 * SMIL の意味をそのまま実装してある: `keyTimes` の区間を `easing`(keySplines)で
 * 補間し、区間の外は端の値で止める。`repeatCount="indefinite"` は呼ぶ側が
 * `elapsedMs` を周期で折り返すことで表す。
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

function trackProgress(track: Track, cycleMs: number, motionMs: number): number {
  const span = track.durationMs ?? motionMs;
  return (cycleMs % span) / span;
}

function transformOf(node: MascotNode & { kind: 'g' }, cycleMs: number, motionMs: number): string | undefined {
  const parts: string[] = [];
  const translate = node.tracks?.translate;
  if (translate) {
    const [x, y] = valueAt(translate, trackProgress(translate, cycleMs, motionMs));
    parts.push(`translate(${round(x)} ${round(y)})`);
  }
  const rotate = node.tracks?.rotate;
  if (rotate) {
    const value = valueAt(rotate, trackProgress(rotate, cycleMs, motionMs));
    parts.push(
      value.length === 3
        ? `rotate(${round(value[0])} ${round(value[1])} ${round(value[2])})`
        : `rotate(${round(value[0])})`,
    );
  }
  const scale = node.tracks?.scale;
  if (scale) {
    const [x, y] = valueAt(scale, trackProgress(scale, cycleMs, motionMs));
    parts.push(`scale(${round(x)} ${round(y)})`);
  }
  if (parts.length > 0) return parts.join(' ');
  return node.transform;
}

function fadeOf(node: MascotNode & { kind: 'g' }, cycleMs: number, motionMs: number): number | undefined {
  const fade = node.tracks?.fade;
  if (!fade) return undefined;
  return valueAt(fade, trackProgress(fade, cycleMs, motionMs))[0];
}

function poseFaces(node: Faces, cycleMs: number, motionMs: number): PosedFaces {
  const progress = (cycleMs % motionMs) / motionMs;
  return {
    kind: 'faces',
    layers: node.layers.map((layer) => ({
      face: layer.face.map((child) => poseNode(child, cycleMs, motionMs)),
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

function poseNode(node: MascotNode, cycleMs: number, motionMs: number): PosedNode {
  if (node.kind === 'faces') return poseFaces(node, cycleMs, motionMs);
  if (node.kind === 'g') {
    return {
      kind: 'g',
      transform: transformOf(node, cycleMs, motionMs),
      opacity: fadeOf(node, cycleMs, motionMs),
      children: node.children.map((child) => poseNode(child, cycleMs, motionMs)),
    };
  }
  return node;
}

/** 動きの `elapsedMs` 時点の姿。周期で折り返す。 */
export function poseAt(motion: Motion, elapsedMs: number): readonly PosedNode[] {
  const { durationMs } = motion;
  const cycle = ((elapsedMs % durationMs) + durationMs) % durationMs;
  return motion.nodes.map((node) => poseNode(node, cycle, durationMs));
}
