/**
 * マスコットの姿を、実装のキーフレームから取り出す。
 *
 * `src/mascot/motions.ts`(実装の正本)を `poseAt` で評価し、SVG の要素に書き戻す。
 * ここで取り出した姿は、アプリのホームカードが描いているものと同じ計算の結果で、
 * 描き起こしたものではない。
 *
 *   bun run frames.ts peek 1200 laugh 900 hop 1500 > frames.json
 */
import { motions, type MotionId } from '/home/runner/work/konban/konban/src/mascot/motions.ts';
import { poseAt, type PosedNode } from '/home/runner/work/konban/konban/src/mascot/pose.ts';

const attrs = (object: Record<string, unknown>): string =>
  Object.entries(object)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(
      ([key, value]) =>
        `${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}="${String(value).replace(/"/g, '&quot;')}"`,
    )
    .join(' ');

function shape(node: PosedNode): string {
  if (node.kind === 'g') {
    const inner = node.children.map(shape).join('');
    return `<g ${attrs({ transform: node.transform, opacity: node.opacity })}>${inner}</g>`;
  }
  if (node.kind === 'faces') {
    const inner = node.layers
      .filter((layer) => layer.opacity > 0)
      .map((layer) => `<g ${attrs({ opacity: layer.opacity })}>${layer.face.map(shape).join('')}</g>`)
      .join('');
    return `<g>${inner}</g>`;
  }
  const { kind, ...rest } = node as unknown as Record<string, unknown> & { kind: string };
  const fields: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(rest)) {
    if (key === 'kind') continue;
    fields[key] = value;
  }
  const tag = kind;
  if (tag === 'text') return '';
  return `<${tag} ${attrs(fields)}/>`;
}

const args = process.argv.slice(2);
const out: { motion: string; elapsedMs: number; svg: string }[] = [];
for (let i = 0; i < args.length; i += 2) {
  const motion = args[i] as MotionId;
  const elapsedMs = Number(args[i + 1]);
  const nodes = poseAt(motions[motion], elapsedMs);
  out.push({ motion, elapsedMs, svg: nodes.map(shape).join('') });
}
console.log(JSON.stringify(out));
