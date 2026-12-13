/**
 * マスコット「つきのこ」の 10 の動き。
 *
 * business-docs ブランチ `designs/130/12-mascot-anim.svg` の SMIL を、キーフレームも
 * easing も変えずに写したもの。このファイルが動きの正本で、値を変えるときはここを直す
 * (designs は絵の正本、こちらは再生の正本)。座標は designs の各パネルの内側と同じ
 * 320x220 で、カードへの置き方は `MascotCard` が持っている。
 *
 * 写すときに解釈を足したのは 1 か所だけ。designs は表情 4 種を 4 枚重ねて opacity で
 * 入れ替えるが、ここではそれを `faces` ノード(1 本の keyTimes + 表情ごとの重み)に
 * している。opacity の列を表情の数だけ並べるより、どの表情がいつ出るかが読める。
 */
import type { MascotNode, Motion } from './types';

/** designs の keySplines。1 本(09 の手)を除いて全部この値。 */
const EASE = [0.42, 0, 0.58, 1] as const;

/** お椀。10 の動きで形は同じで、置き場所と傾きだけが違う。 */
const BOWL =
  'M144 433H879C876 505 870 560 849 620C832 665 807 700 772 740C748 765 700 790 650 799H372C322 790 274 765 251 740C216 700 191 665 174 620C152 560 146 505 144 433Z';

/**
 * 表情。腕の位置 × 目 × 口(+ 頬)で名前を付けた。同じ組み合わせが動きをまたいで
 * 使い回されているので、1 か所に置いて名前で参照する。
 */
const faces = {
  downHappySmile: [
    { kind: 'path', d: 'M-34.96 1.52l-12.92 9.88M34.96 1.52l12.92 9.88', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'path', d: 'M-15.96 -3.42q3.42 4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M9.12 -3.42q3.42 4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M-7.6 6.08Q0 12.92 7.6 6.08', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
  ],
  downOpenOpen: [
    { kind: 'path', d: 'M-34.96 1.52l-12.92 9.88M34.96 1.52l12.92 9.88', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'path', d: 'M-7.6 4.56Q0 1.9 7.6 4.56Q6.46 15.2 0 15.2Q-6.46 15.2 -7.6 4.56Z', fill: '#1F4D42' },
  ],
  downShutSmile: [
    { kind: 'path', d: 'M-34.96 1.52l-12.92 9.88M34.96 1.52l12.92 9.88', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'path', d: 'M-15.58 -2.28h6.08', stroke: '#1F4D42', strokeWidth: 3.42, strokeLinecap: 'round' },
    { kind: 'path', d: 'M9.5 -2.28h6.08', stroke: '#1F4D42', strokeWidth: 3.42, strokeLinecap: 'round' },
    { kind: 'path', d: 'M-7.6 6.08Q0 12.92 7.6 6.08', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
  ],
  downOpenSmile: [
    { kind: 'path', d: 'M-34.96 1.52l-12.92 9.88M34.96 1.52l12.92 9.88', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'path', d: 'M-7.6 6.08Q0 12.92 7.6 6.08', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
  ],
  upOpenOpen: [
    { kind: 'path', d: 'M-34.96 0l-13.68 -11.4M34.96 0l13.68 -11.4', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'path', d: 'M-7.6 4.56Q0 1.9 7.6 4.56Q6.46 15.2 0 15.2Q-6.46 15.2 -7.6 4.56Z', fill: '#1F4D42' },
  ],
  upSqueezedWideBlush: [
    { kind: 'path', d: 'M-34.96 0l-13.68 -11.4M34.96 0l13.68 -11.4', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -20.9, cy: 6.84, r: 4.94, fill: '#D08A3E', opacity: 0.4 },
    { kind: 'circle', cx: 20.9, cy: 6.84, r: 4.94, fill: '#D08A3E', opacity: 0.4 },
    { kind: 'path', d: 'M-15.96 -1.14q3.42 -4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M9.12 -1.14q3.42 -4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M-9.5 3.8Q0 0.38 9.5 3.8Q7.98 19 0 19Q-7.98 19 -9.5 3.8Z', fill: '#1F4D42' },
  ],
  upWideDot: [
    { kind: 'path', d: 'M-34.96 0l-13.68 -11.4M34.96 0l13.68 -11.4', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -12.54, cy: -2.28, r: 5.13, fill: '#1F4D42' },
    { kind: 'circle', cx: 12.54, cy: -2.28, r: 5.13, fill: '#1F4D42' },
    { kind: 'circle', cx: 0, cy: 9.88, r: 2.85, fill: '#1F4D42' },
  ],
  lowOpenRing: [
    { kind: 'path', d: 'M-32.68 3.8l-15.96 -4.56M32.68 3.8l15.96 -4.56', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 0, cy: 9.88, r: 4.18, fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23 },
  ],
  lowShutLine: [
    { kind: 'path', d: 'M-32.68 3.8l-15.96 -4.56M32.68 3.8l15.96 -4.56', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'path', d: 'M-15.58 -2.28h6.08', stroke: '#1F4D42', strokeWidth: 3.42, strokeLinecap: 'round' },
    { kind: 'path', d: 'M9.5 -2.28h6.08', stroke: '#1F4D42', strokeWidth: 3.42, strokeLinecap: 'round' },
    { kind: 'path', d: 'M-5.7 7.6h11.4', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
  ],
  forwardHappyOpenBlush: [
    { kind: 'path', d: 'M-35.72 0.76l-15.96 1.52M35.72 0.76l15.96 1.52', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -20.9, cy: 6.84, r: 4.94, fill: '#D08A3E', opacity: 0.4 },
    { kind: 'circle', cx: 20.9, cy: 6.84, r: 4.94, fill: '#D08A3E', opacity: 0.4 },
    { kind: 'path', d: 'M-15.96 -3.42q3.42 4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M9.12 -3.42q3.42 4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M-7.6 4.56Q0 1.9 7.6 4.56Q6.46 15.2 0 15.2Q-6.46 15.2 -7.6 4.56Z', fill: '#1F4D42' },
  ],
  downOpenLine: [
    { kind: 'path', d: 'M-34.96 1.52l-12.92 9.88M34.96 1.52l12.92 9.88', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'path', d: 'M-5.7 7.6h11.4', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
  ],
  upOpenRing: [
    { kind: 'path', d: 'M-34.96 0l-13.68 -11.4M34.96 0l13.68 -11.4', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'circle', cx: -12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 12.54, cy: -2.28, r: 3.99, fill: '#1F4D42' },
    { kind: 'circle', cx: 0, cy: 9.88, r: 4.18, fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23 },
  ],
  upHappySmile: [
    { kind: 'path', d: 'M-34.96 0l-13.68 -11.4M34.96 0l13.68 -11.4', fill: 'none', stroke: '#E2B271', strokeWidth: 6.46, strokeLinecap: 'round' },
    { kind: 'ellipse', cx: 0, cy: 0, rx: 38, ry: 36.48, fill: '#E2B271' },
    { kind: 'path', d: 'M-15.96 -3.42q3.42 4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M9.12 -3.42q3.42 4.56 6.84 0', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
    { kind: 'path', d: 'M-7.6 6.08Q0 12.92 7.6 6.08', fill: 'none', stroke: '#1F4D42', strokeWidth: 3.23, strokeLinecap: 'round' },
  ],
} as const satisfies Record<string, readonly MascotNode[]>;

export const motions = {
  peek: {
    label: 'のぞく',
    durationMs: 4200,
    nodes: [
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.08, 0.22, 0.3, 0.44, 0.54, 0.62, 0.72, 0.8, 0.9, 1],
            values: [
              [160, 162],
              [160, 162],
              [160, 116],
              [160, 96],
              [160, 92],
              [160, 92],
              [160, 92],
              [176, 94],
              [144, 94],
              [160, 100],
              [160, 162],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              scale: {
                keyTimes: [0, 0.08, 0.22, 0.3, 0.44, 0.54, 0.62, 0.72, 0.8, 0.9, 1],
                values: [
                  [1.06, 0.94],
                  [1.06, 0.94],
                  [0.94, 1.08],
                  [1, 1],
                  [1, 1],
                  [1, 1],
                  [1, 1],
                  [1.03, 0.97],
                  [1, 1],
                  [1, 1],
                  [1.06, 0.94],
                ],
                easing: [EASE],
              },
            },
            children: [
              {
                kind: 'faces',
                keyTimes: [0, 0.28, 0.32, 0.53, 0.56, 0.61, 0.64, 0.89, 0.92, 1],
                easing: ['linear'],
                layers: [
                  { face: faces.downHappySmile, weights: [1, 1, 0, 0, 0, 0, 0, 0, 1, 1] },
                  { face: faces.downOpenOpen, weights: [0, 0, 1, 1, 0, 0, 0, 0, 0, 0] },
                  { face: faces.downShutSmile, weights: [0, 0, 0, 0, 1, 1, 0, 0, 0, 0] },
                  { face: faces.downOpenSmile, weights: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0] },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 160 104.4)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(23.6 -11.07) scale(0.2667)' },
            ],
          },
        ],
      },
    ],
  },
  laugh: {
    label: 'わらう',
    durationMs: 2600,
    nodes: [
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 84 131.31)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(-20.39 42.94) scale(0.2041)' },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.1, 0.22, 0.34, 0.46, 0.6, 0.74, 0.86, 1],
            values: [
              [210, 152],
              [210, 138],
              [210, 154],
              [210, 134],
              [210, 154],
              [194, 150],
              [226, 150],
              [210, 152],
              [210, 152],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: { keyTimes: [0, 0.1, 0.22, 0.34, 0.46, 0.6, 0.74, 0.86, 1], values: [[0], [0], [0], [0], [0], [-7], [7], [0], [0]], easing: [EASE], },
            },
            children: [
              {
                kind: 'g',
                tracks: {
                  scale: {
                    keyTimes: [0, 0.1, 0.22, 0.34, 0.46, 0.6, 0.74, 0.86, 1],
                    values: [
                      [1, 1],
                      [0.9, 1.12],
                      [1.16, 0.86],
                      [0.92, 1.1],
                      [1.16, 0.86],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                    ],
                    easing: [EASE],
                  },
                },
                children: [
                  {
                    kind: 'faces',
                    keyTimes: [0, 0.09, 0.12, 0.21, 0.24, 0.33, 0.36, 0.45, 0.48, 0.85, 0.88, 1],
                    easing: ['linear'],
                    layers: [
                      { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1] },
                      { face: faces.upOpenOpen, weights: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0] },
                      { face: faces.upSqueezedWideBlush, weights: [0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0] },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  tip: {
    label: 'おわんを たおす',
    durationMs: 7000,
    nodes: [
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.3, 0.34, 0.4, 0.46, 0.5, 0.56, 0.72, 0.8, 0.86, 0.91, 0.95, 1],
            values: [
              [0, 0],
              [0, 0],
              [-6, -6],
              [18, -32],
              [48, -4],
              [54, 0],
              [54, 0],
              [54, 0],
              [44, -26],
              [22, -30],
              [4, -4],
              [0, 0],
              [0, 0],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: {
                keyTimes: [0, 0.3, 0.34, 0.4, 0.46, 0.5, 0.56, 0.72, 0.8, 0.86, 0.91, 0.95, 1],
                values: [
                  [0, 150, 164.15],
                  [0, 150, 164.15],
                  [-14, 150, 164.15],
                  [84, 150, 164.15],
                  [176, 150, 164.15],
                  [189, 150, 164.15],
                  [182, 150, 164.15],
                  [182, 150, 164.15],
                  [150, 150, 164.15],
                  [62, 150, 164.15],
                  [4, 150, 164.15],
                  [-7, 150, 164.15],
                  [0, 150, 164.15],
                ],
                easing: [EASE],
              },
            },
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(44.22 36.76) scale(0.2068)' },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.14, 0.26, 0.34, 0.44, 0.52, 0.6, 0.7, 0.82, 0.92, 0.97, 1],
            values: [
              [96, 66],
              [96, 58],
              [98, 70],
              [104, 58],
              [112, 78],
              [84, 104],
              [84, 96],
              [76, 112],
              [80, 108],
              [96, 88],
              [108, 74],
              [96, 66],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: { keyTimes: [0, 0.14, 0.26, 0.34, 0.44, 0.52, 0.6, 0.7, 0.82, 0.92, 0.97, 1], values: [[0], [0], [0], [0], [12], [0], [0], [0], [8], [-4], [0], [0]], easing: [EASE], },
            },
            children: [
              {
                kind: 'g',
                tracks: {
                  scale: {
                    keyTimes: [0, 0.14, 0.26, 0.34, 0.44, 0.52, 0.6, 0.7, 0.82, 0.92, 0.97, 1],
                    values: [
                      [1, 1],
                      [0.94, 1.08],
                      [1.08, 0.94],
                      [1, 1],
                      [1, 1],
                      [1.08, 0.92],
                      [0.96, 1.06],
                      [1.06, 0.94],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                    ],
                    easing: [EASE],
                  },
                },
                children: [
                  {
                    kind: 'faces',
                    keyTimes: [
                      0,
                      0.13,
                      0.16,
                      0.25,
                      0.28,
                      0.51,
                      0.54,
                      0.69,
                      0.72,
                      0.81,
                      0.84,
                      0.91,
                      0.94,
                      0.96,
                      0.99,
                      0.99,
                      1,
                      1,
                    ],
                    easing: ['linear'],
                    layers: [
                      { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1] },
                      { face: faces.upOpenOpen, weights: [0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0] },
                      { face: faces.upSqueezedWideBlush, weights: [0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0] },
                      { face: faces.upWideDot, weights: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
                      { face: faces.lowOpenRing, weights: [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0] },
                      { face: faces.lowShutLine, weights: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0] },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  letter: {
    label: 'てがみを わたす',
    durationMs: 5000,
    nodes: [
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 250 138.27)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(158.14 60.51) scale(0.1796)' },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          translate: { keyTimes: [0, 0.16, 0.3, 0.42, 0.72, 0.82, 1], values: [[96, 152], [96, 148], [96, 146], [100, 142], [100, 142], [96, 148], [96, 152]], easing: [EASE], },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: { keyTimes: [0, 0.16, 0.3, 0.42, 0.72, 0.82, 1], values: [[0], [0], [-6], [-9], [-9], [0], [0]], easing: [EASE], },
            },
            children: [
              {
                kind: 'g',
                tracks: {
                  scale: { keyTimes: [0, 0.16, 0.3, 0.42, 0.72, 0.82, 1], values: [[1, 1], [0.96, 1.04], [1, 1], [0.98, 1.02], [1, 1], [1, 1], [1, 1]], easing: [EASE], },
                },
                children: [
                  {
                    kind: 'faces',
                    keyTimes: [0, 0.15, 0.18, 0.41, 0.44, 0.81, 0.84, 1],
                    easing: ['linear'],
                    layers: [
                      { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 0, 0, 1, 1] },
                      { face: faces.downHappySmile, weights: [0, 0, 1, 1, 0, 0, 0, 0] },
                      { face: faces.forwardHappyOpenBlush, weights: [0, 0, 0, 0, 1, 1, 0, 0] },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          fade: { keyTimes: [0, 0.26, 0.32, 0.8, 0.86, 1], values: [[0], [0], [1], [1], [0], [0]], easing: ['linear'], },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              translate: { keyTimes: [0, 0.24, 0.34, 0.8, 0.9, 1], values: [[160, 178], [160, 178], [152, 156], [152, 156], [160, 178], [160, 178]], easing: [EASE], },
            },
            children: [
              {
                kind: 'g',
                transform: 'rotate(-8)',
                children: [
                  { kind: 'rect', x: -26, y: -18, width: 52, height: 36, rx: 4, fill: '#F3F1E9' },
                  { kind: 'path', d: 'M-26 -18h52', stroke: '#D8D2BF', strokeWidth: 1 },
                  { kind: 'path', d: 'M0 8C-9 -1 -13 -6 -9 -10C-6 -13 -2 -11 0 -8C2 -11 6 -13 9 -10C13 -6 9 -1 0 8Z', fill: '#D2705C' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  blink: {
    label: 'まばたき',
    durationMs: 5500,
    nodes: [
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.2, 0.34, 0.42, 0.55, 0.62, 0.72, 0.84, 0.94, 1],
            values: [
              [160, 96],
              [160, 92],
              [160, 92],
              [160, 93],
              [160, 92],
              [160, 93],
              [148, 94],
              [172, 94],
              [160, 96],
              [160, 96],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: { keyTimes: [0, 0.2, 0.34, 0.42, 0.55, 0.62, 0.72, 0.84, 0.94, 1], values: [[0], [0], [0], [0], [0], [0], [-3], [3], [0], [0]], easing: [EASE], },
            },
            children: [
              {
                kind: 'g',
                tracks: {
                  scale: {
                    keyTimes: [0, 0.2, 0.34, 0.42, 0.55, 0.62, 0.72, 0.84, 0.94, 1],
                    values: [
                      [1, 1],
                      [1.02, 1.03],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                      [1, 1],
                      [1.02, 0.99],
                      [1, 1],
                    ],
                    easing: [EASE],
                  },
                },
                children: [
                  {
                    kind: 'faces',
                    keyTimes: [0, 0.33, 0.36, 0.41, 0.44, 0.54, 0.57, 0.61, 0.64, 1],
                    easing: ['linear'],
                    layers: [
                      { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 1, 1, 0, 0, 1, 1] },
                      { face: faces.downShutSmile, weights: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0] },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 160 104.4)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(23.6 -11.07) scale(0.2667)' },
            ],
          },
        ],
      },
    ],
  },
  yawn: {
    label: 'あくび',
    durationMs: 5000,
    nodes: [
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.85, 1],
            values: [
              [160, 96],
              [160, 96],
              [160, 84],
              [160, 80],
              [160, 92],
              [160, 96],
              [160, 94],
              [160, 96],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              scale: {
                keyTimes: [0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.85, 1],
                values: [
                  [1, 1],
                  [1, 1],
                  [0.94, 1.16],
                  [0.92, 1.2],
                  [1.05, 0.95],
                  [1, 1],
                  [1, 1],
                  [1, 1],
                ],
                easing: [EASE],
              },
            },
            children: [
              {
                kind: 'faces',
                keyTimes: [0, 0.13, 0.16, 0.27, 0.3, 0.55, 0.58, 0.69, 0.72, 1],
                easing: ['linear'],
                layers: [
                  { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 0, 0, 0, 0, 1, 1] },
                  { face: faces.downOpenLine, weights: [0, 0, 1, 1, 0, 0, 0, 0, 0, 0] },
                  { face: faces.upOpenRing, weights: [0, 0, 0, 0, 1, 1, 0, 0, 0, 0] },
                  { face: faces.upHappySmile, weights: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0] },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 160 104.4)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(23.6 -11.07) scale(0.2667)' },
            ],
          },
        ],
      },
    ],
  },
  hop: {
    label: 'はねる',
    durationMs: 4000,
    nodes: [
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 62 150.23)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(-15.94 84.25) scale(0.1524)' },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.08, 0.2, 0.3, 0.38, 0.5, 0.6, 0.68, 0.8, 0.9, 1],
            values: [
              [142, 154],
              [158, 118],
              [202, 74],
              [244, 152],
              [246, 118],
              [206, 72],
              [156, 152],
              [150, 120],
              [112, 88],
              [96, 146],
              [142, 154],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              scale: {
                keyTimes: [0, 0.08, 0.2, 0.3, 0.38, 0.5, 0.6, 0.68, 0.8, 0.9, 1],
                values: [
                  [1.12, 0.88],
                  [0.9, 1.12],
                  [1, 1],
                  [1.16, 0.84],
                  [0.9, 1.12],
                  [1, 1],
                  [1.16, 0.84],
                  [0.9, 1.12],
                  [1, 1],
                  [1.1, 0.9],
                  [1.12, 0.88],
                ],
                easing: [EASE],
              },
            },
            children: [
              {
                kind: 'faces',
                keyTimes: [0, 0.07, 0.1, 0.28, 0.32, 0.37, 0.4, 0.59, 0.62, 0.67, 0.7, 0.89, 0.92, 1],
                easing: ['linear'],
                layers: [
                  { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1] },
                  { face: faces.upOpenOpen, weights: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0] },
                  { face: faces.upSqueezedWideBlush, weights: [0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  spin: {
    label: 'くるっと まわる',
    durationMs: 4000,
    nodes: [
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 262 147.24)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(179.88 77.73) scale(0.1605)' },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          translate: {
            keyTimes: [0, 0.1, 0.26, 0.42, 0.5, 0.6, 0.76, 0.9, 1],
            values: [
              [150, 152],
              [150, 116],
              [150, 86],
              [150, 110],
              [150, 152],
              [150, 118],
              [150, 86],
              [150, 152],
              [150, 152],
            ],
            easing: [EASE],
          },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: { keyTimes: [0, 0.1, 0.26, 0.42, 0.5, 0.6, 0.76, 0.9, 1], values: [[0], [0], [180], [360], [360], [360], [540], [720], [720]], easing: [EASE], },
            },
            children: [
              {
                kind: 'g',
                tracks: {
                  scale: {
                    keyTimes: [0, 0.1, 0.26, 0.42, 0.5, 0.6, 0.76, 0.9, 1],
                    values: [
                      [1.12, 0.88],
                      [0.9, 1.12],
                      [1, 1],
                      [1, 1],
                      [1.16, 0.84],
                      [0.9, 1.12],
                      [1, 1],
                      [1.16, 0.84],
                      [1.12, 0.88],
                    ],
                    easing: [EASE],
                  },
                },
                children: [
                  {
                    kind: 'faces',
                    keyTimes: [0, 0.09, 0.12, 0.49, 0.52, 0.59, 0.62, 0.89, 0.92, 0.99, 1, 1],
                    easing: ['linear'],
                    layers: [
                      { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1] },
                      { face: faces.upOpenOpen, weights: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0] },
                      { face: faces.upSqueezedWideBlush, weights: [0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0] },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  wave: {
    label: 'てを ふる',
    durationMs: 3400,
    nodes: [
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 248 138.27)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(156.14 60.51) scale(0.1796)' },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          translate: { keyTimes: [0, 0.2, 0.5, 0.8, 1], values: [[96, 150], [96, 146], [96, 146], [96, 146], [96, 150]], easing: [EASE], },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: { keyTimes: [0, 0.2, 0.5, 0.8, 1], values: [[0], [0], [-3], [2], [0]], easing: [EASE], },
            },
            children: [
              {
                kind: 'g',
                tracks: {
                  scale: { keyTimes: [0, 0.2, 0.5, 0.8, 1], values: [[1, 1], [0.97, 1.03], [1, 1], [1, 1], [1, 1]], easing: [EASE], },
                },
                children: [
                  {
                    kind: 'faces',
                    keyTimes: [0, 0.19, 0.22, 0.99, 1, 1],
                    easing: ['linear'],
                    layers: [
                      { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 1, 1] },
                      { face: faces.downOpenOpen, weights: [0, 0, 1, 1, 0, 0] },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'g',
        transform: 'translate(126 154)',
        children: [
          {
            kind: 'g',
            tracks: {
              rotate: {
                keyTimes: [0, 0.25, 0.5, 0.75, 1],
                values: [[-6], [18], [-6], [18], [-6]],
                easing: [[0.4, 0, 0.6, 1]],
                durationMs: 900,
              },
            },
            children: [
              { kind: 'path', d: 'M0 0l26 -26', fill: 'none', stroke: '#E2B271', strokeWidth: 6, strokeLinecap: 'round' },
            ],
          },
        ],
      },
    ],
  },
  rest: {
    label: 'やすむ',
    durationMs: 6000,
    nodes: [
      {
        kind: 'g',
        tracks: {
          translate: { keyTimes: [0, 0.12, 0.3, 0.5, 0.7, 0.85, 1], values: [[160, 92], [160, 94], [160, 100], [160, 99], [160, 100], [160, 96], [160, 92]], easing: [EASE], },
        },
        children: [
          {
            kind: 'g',
            tracks: {
              scale: {
                keyTimes: [0, 0.12, 0.3, 0.5, 0.7, 0.85, 1],
                values: [[1, 1], [1.04, 0.97], [1.06, 0.96], [1.02, 0.99], [1.06, 0.96], [1, 1], [1, 1]],
                easing: [EASE],
              },
            },
            children: [
              {
                kind: 'faces',
                keyTimes: [0, 0.11, 0.14, 0.99, 1, 1],
                easing: ['linear'],
                layers: [
                  { face: faces.downOpenSmile, weights: [1, 1, 0, 0, 1, 1] },
                  { face: faces.downHappySmile, weights: [0, 0, 1, 1, 0, 0] },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'g',
        transform: 'translate(0 0)',
        children: [
          {
            kind: 'g',
            transform: 'rotate(0 160 104.4)',
            children: [
              { kind: 'path', d: BOWL, fill: '#F3F1E9', transform: 'translate(23.6 -11.07) scale(0.2667)' },
            ],
          },
        ],
      },
      {
        kind: 'g',
        tracks: {
          fade: { keyTimes: [0, 0.3, 0.45, 0.8, 1], values: [[0], [0], [0.8], [0], [0]], easing: ['linear'], },
        },
        children: [
          {
            kind: 'g',
            tracks: { translate: { keyTimes: [0, 1], values: [[200, 84], [216, 46]], easing: ['linear'], }, },
            children: [
              { kind: 'text', x: 0, y: 0, text: 'z', fontSize: 16, fontWeight: '600', fill: '#F3F1E9' },
            ],
          },
        ],
      },
    ],
  },
} as const satisfies Record<string, Motion>;

export type MotionId = keyof typeof motions;

/** 割り当て表(`schedule.ts`)が見る、動きの並び。 */
export const MOTION_IDS = [
  'peek',
  'laugh',
  'tip',
  'letter',
  'blink',
  'yawn',
  'hop',
  'spin',
  'wave',
  'rest',
] as const satisfies readonly MotionId[];
