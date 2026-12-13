import { describe, expect, it } from 'vitest';

import { MOTION_IDS, motions } from './motions';
import { poseAt, valueAt, type PosedFaces, type PosedGroup, type PosedNode } from './pose';
import type { Group, MascotNode, Motion, Track } from './types';

/**
 * データの木と評価結果の木を並べて歩く。評価は木の形を変えないので、同じ添字が
 * 同じノードを指す。
 */
function walk(
  data: readonly MascotNode[],
  posed: readonly PosedNode[],
  visit: (node: MascotNode, result: PosedNode) => void,
): void {
  data.forEach((node, index) => {
    const result = posed[index];
    visit(node, result);
    if (node.kind === 'g' && result.kind === 'g') walk(node.children, result.children, visit);
    if (node.kind === 'faces' && result.kind === 'faces') {
      node.layers.forEach((layer, layerIndex) => walk(layer.face, result.layers[layerIndex].face, visit));
    }
  });
}

function posedGroups(motion: Motion, elapsedMs: number): { data: Group[]; posed: PosedGroup[] } {
  const data: Group[] = [];
  const posed: PosedGroup[] = [];
  walk(motion.nodes, poseAt(motion, elapsedMs), (node, result) => {
    if (node.kind === 'g' && result.kind === 'g') {
      data.push(node);
      posed.push(result);
    }
  });
  return { data, posed };
}

function facesAt(motion: Motion, elapsedMs: number): PosedFaces[] {
  const found: PosedFaces[] = [];
  walk(motion.nodes, poseAt(motion, elapsedMs), (_node, result) => {
    if (result.kind === 'faces') found.push(result);
  });
  return found;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/**
 * 動きが元の姿に戻るまでの時間。トラックはそれぞれ自分の尺で回る(SMIL の
 * `repeatCount="indefinite"` はアニメーションごとの時計)ので、全部がそろうのは
 * 動き全体の長さとトラックの尺の最小公倍数。09 は 3400 と 900 で 30600ms。
 */
function periodOf(motion: Motion): number {
  let period = motion.durationMs;
  walk(motion.nodes, poseAt(motion, 0), (node) => {
    if (node.kind !== 'g') return;
    const tracks: (Track | undefined)[] = [
      node.tracks?.translate,
      node.tracks?.rotate,
      node.tracks?.scale,
      node.tracks?.fade,
    ];
    for (const track of tracks) {
      const span = track?.durationMs;
      if (span !== undefined) period = (period / gcd(period, span)) * span;
    }
  });
  return period;
}

describe('動きのデータ', () => {
  it('10 種がそろい、長さは designs の dur と同じ', () => {
    expect(MOTION_IDS).toHaveLength(10);
    expect(MOTION_IDS.map((id) => [id, motions[id].durationMs, motions[id].label])).toEqual([
      ['peek', 4200, 'のぞく'],
      ['laugh', 2600, 'わらう'],
      ['tip', 7000, 'おわんを たおす'],
      ['letter', 5000, 'てがみを わたす'],
      ['blink', 5500, 'まばたき'],
      ['yawn', 5000, 'あくび'],
      ['hop', 4000, 'はねる'],
      ['spin', 4000, 'くるっと まわる'],
      ['wave', 3400, 'てを ふる'],
      ['rest', 6000, 'やすむ'],
    ]);
  });

  it('椀はどの動きでも生成り(#F3F1E9)で描かれている', () => {
    for (const id of MOTION_IDS) {
      const fills: (string | undefined)[] = [];
      walk(motions[id].nodes, poseAt(motions[id], 0), (node) => {
        if (node.kind === 'path') fills.push(node.fill);
      });
      expect(fills, id).toContain('#F3F1E9');
    }
  });
});

describe('キーフレームの評価', () => {
  it('区間の外は端の値で止まる', () => {
    const track = motions.peek.nodes[0].kind === 'g' ? motions.peek.nodes[0].tracks?.translate : undefined;
    expect(track).toBeDefined();
    expect(valueAt(track!, -1)).toEqual([160, 162]);
    expect(valueAt(track!, 2)).toEqual([160, 162]);
  });

  it('キーフレームの時刻では designs の値そのものになる', () => {
    const { data, posed } = posedGroups(motions.peek, 0);
    const index = data.findIndex((node) => node.tracks?.translate !== undefined);
    const track = data[index].tracks!.translate!;
    track.keyTimes.forEach((keyTime, i) => {
      const sampled = posedGroups(motions.peek, keyTime * motions.peek.durationMs);
      const [x, y] = track.values[i];
      expect(sampled.posed[index].transform).toBe(`translate(${x} ${y})`);
    });
    expect(posed[index].transform).toBe('translate(160 162)');
  });

  it('区間の半分は easing の中点(0.42 0 0.58 1 は対称)', () => {
    // のぞく: 0.22 で (160,116)、0.3 で (160,96)。その中点は (160,106)。
    const { data, posed } = posedGroups(motions.peek, 0.26 * motions.peek.durationMs);
    const index = data.findIndex((node) => node.tracks?.translate !== undefined);
    expect(posed[index].transform).toBe('translate(160 106)');
  });

  it('周期で折り返す(尺の違うトラックがそろうまで)', () => {
    for (const id of MOTION_IDS) {
      const motion = motions[id];
      const period = periodOf(motion);
      expect(poseAt(motion, period), id).toEqual(poseAt(motion, 0));
      expect(poseAt(motion, -100), id).toEqual(poseAt(motion, period - 100));
    }
  });

  it('てをふるの手だけは 0.9 秒で別に回る', () => {
    const { data, posed } = posedGroups(motions.wave, 225);
    const index = data.findIndex((node) => node.tracks?.rotate?.durationMs === 900);
    expect(index).toBeGreaterThanOrEqual(0);
    // 0.9 秒の 0.25 は designs のキーフレームで 18 度。
    expect(posed[index].transform).toBe('rotate(18)');
  });

  it('てをふるの手は、本体が折り返しても 0.9 秒の時計で続く', () => {
    // 手の位相を本体の 3.4 秒で折り返すと、3400ms とその次の間で 23 度飛ぶ。手の時計は
    // 本体とは別(SMIL の dur はアニメーションごと)なので、位相は経過時刻から取る。
    const handAt = (ms: number) => {
      const { data, posed } = posedGroups(motions.wave, ms);
      const index = data.findIndex((node) => node.tracks?.rotate?.durationMs === 900);
      return posed[index].transform;
    };
    // 3400ms は手の 3 周と 700ms。折り返し地点でも手は 0.78 周の途中にいる。
    expect(handAt(motions.wave.durationMs)).not.toBe(handAt(0));
    expect(handAt(motions.wave.durationMs)).toBe(handAt(700));
  });
});

describe('再生できる形になっている', () => {
  const TRANSFORM = /^(?:translate\(-?[\d.]+ -?[\d.]+\)|rotate\(-?[\d.]+(?: -?[\d.]+ -?[\d.]+)?\)|scale\(-?[\d.]+ -?[\d.]+\))(?: (?:translate|rotate|scale)\([^)]*\))*$/;

  it('どの時刻でも変換は SVG の文字列として読める', () => {
    for (const id of MOTION_IDS) {
      const motion = motions[id];
      for (let step = 0; step <= 24; step += 1) {
        const { posed } = posedGroups(motion, (step / 24) * motion.durationMs);
        for (const group of posed) {
          if (group.transform === undefined) continue;
          expect(group.transform, `${id} @ ${step}/24`).toMatch(TRANSFORM);
        }
      }
    }
  });

  it('どの時刻でも表情が 1 つは出ている', () => {
    for (const id of MOTION_IDS) {
      const motion = motions[id];
      for (let step = 0; step <= 40; step += 1) {
        const [faces] = facesAt(motion, (step / 40) * motion.durationMs);
        const shown = faces.layers.reduce((total, layer) => total + layer.opacity, 0);
        expect(shown, `${id} @ ${step}/40`).toBeGreaterThanOrEqual(1);
      }
    }
  });
});
