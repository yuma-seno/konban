import { describe, expect, it } from 'vitest';

import { MOTION_IDS, motions } from './motions';
import { poseAt, valueAt, type PosedFaces, type PosedGroup, type PosedNode } from './pose';
import type { Group, MascotNode, Motion } from './types';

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

  it('周期で折り返す', () => {
    for (const id of MOTION_IDS) {
      const motion = motions[id];
      expect(poseAt(motion, motion.durationMs)).toEqual(poseAt(motion, 0));
      expect(poseAt(motion, -100)).toEqual(poseAt(motion, motion.durationMs - 100));
    }
  });

  it('てをふるの手だけは 0.9 秒で別に回る', () => {
    const { data, posed } = posedGroups(motions.wave, 225);
    const index = data.findIndex((node) => node.tracks?.rotate?.durationMs === 900);
    expect(index).toBeGreaterThanOrEqual(0);
    // 0.9 秒の 0.25 は designs のキーフレームで 18 度。
    expect(posed[index].transform).toBe('rotate(18)');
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
