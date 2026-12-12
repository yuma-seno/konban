// マスコット「つきのこ」の動きを、キーフレームのモデルから描く。
// 同じモデルから (a) ブラウザで動く SMIL の SVG と (b) 任意の時刻の静止画を作る。
import { ICON } from './kit.mjs';

export const INK = ICON.bg;      // #1F4D42
export const CREAM = ICON.cream; // #F3F1E9
export const AMBER = ICON.amber; // #E2B271
export const CARD = '#2E6B5C';

const r2 = (n) => Math.round(n * 100) / 100;

/* ---------------- 部品 ---------------- */

const FACE = {
  smile: { eyes: 'dot', mouth: 'smile' },
  open: { eyes: 'dot', mouth: 'open' },
  laugh: { eyes: 'arcUp', mouth: 'laugh', blush: true },
  closed: { eyes: 'arcDown', mouth: 'smile' },
  blink: { eyes: 'line', mouth: 'smile' },
  flat: { eyes: 'dot', mouth: 'flat' },
  o: { eyes: 'dot', mouth: 'o' },
  wide: { eyes: 'bigdot', mouth: 'smallo' },
  grump: { eyes: 'line', mouth: 'flat' },
  happy: { eyes: 'arcDown', mouth: 'open', blush: true },
};

function eyes(R, kind) {
  const y = -R * 0.06, dx = R * 0.33;
  const dot = (x, rad) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(rad)}" fill="${INK}"/>`;
  const line = (x) =>
    `<path d="M${r2(x - R * 0.08)} ${r2(y)}h${r2(R * 0.16)}" stroke="${INK}" stroke-width="${r2(R * 0.09)}" stroke-linecap="round"/>`;
  const arc = (x, up) =>
    `<path d="M${r2(x - R * 0.09)} ${r2(y + (up ? R * 0.03 : -R * 0.03))}q${r2(R * 0.09)} ${r2(up ? -R * 0.12 : R * 0.12)} ${r2(R * 0.18)} 0" stroke="${INK}" stroke-width="${r2(R * 0.085)}" fill="none" stroke-linecap="round"/>`;
  switch (kind) {
    case 'line': return line(-dx) + line(dx);
    case 'arcUp': return arc(-dx, true) + arc(dx, true);
    case 'arcDown': return arc(-dx, false) + arc(dx, false);
    case 'bigdot': return dot(-dx, R * 0.135) + dot(dx, R * 0.135);
    default: return dot(-dx, R * 0.105) + dot(dx, R * 0.105);
  }
}

function mouth(R, kind) {
  const st = `stroke="${INK}" stroke-width="${r2(R * 0.085)}" fill="none" stroke-linecap="round"`;
  switch (kind) {
    case 'open':
      return `<path d="M${r2(-R * 0.2)} ${r2(R * 0.12)}Q0 ${r2(R * 0.05)} ${r2(R * 0.2)} ${r2(R * 0.12)}Q${r2(R * 0.17)} ${r2(R * 0.4)} 0 ${r2(R * 0.4)}Q${r2(-R * 0.17)} ${r2(R * 0.4)} ${r2(-R * 0.2)} ${r2(R * 0.12)}Z" fill="${INK}"/>`;
    case 'laugh':
      return `<path d="M${r2(-R * 0.25)} ${r2(R * 0.1)}Q0 ${r2(R * 0.01)} ${r2(R * 0.25)} ${r2(R * 0.1)}Q${r2(R * 0.21)} ${r2(R * 0.5)} 0 ${r2(R * 0.5)}Q${r2(-R * 0.21)} ${r2(R * 0.5)} ${r2(-R * 0.25)} ${r2(R * 0.1)}Z" fill="${INK}"/>`;
    case 'flat':
      return `<path d="M${r2(-R * 0.15)} ${r2(R * 0.2)}h${r2(R * 0.3)}" ${st}/>`;
    case 'o':
      return `<circle cx="0" cy="${r2(R * 0.26)}" r="${r2(R * 0.11)}" ${st}/>`;
    case 'smallo':
      return `<circle cx="0" cy="${r2(R * 0.26)}" r="${r2(R * 0.075)}" fill="${INK}"/>`;
    default:
      return `<path d="M${r2(-R * 0.2)} ${r2(R * 0.16)}Q0 ${r2(R * 0.34)} ${r2(R * 0.2)} ${r2(R * 0.16)}" ${st}/>`;
  }
}

function arms(R, kind) {
  const st = `stroke="${AMBER}" stroke-width="${r2(R * 0.17)}" fill="none" stroke-linecap="round"`;
  const seg = (x1, y1, x2, y2) => `M${r2(x1)} ${r2(y1)}l${r2(x2)} ${r2(y2)}`;
  switch (kind) {
    case 'up': return `<path d="${seg(-R * 0.92, 0, -R * 0.36, -R * 0.3)}${seg(R * 0.92, 0, R * 0.36, -R * 0.3)}" ${st}/>`;
    case 'out': return `<path d="${seg(-R * 0.94, R * 0.02, -R * 0.42, R * 0.04)}${seg(R * 0.94, R * 0.02, R * 0.42, R * 0.04)}" ${st}/>`;
    case 'push': return `<path d="${seg(-R * 0.86, R * 0.1, -R * 0.42, -R * 0.12)}${seg(R * 0.86, R * 0.1, R * 0.42, -R * 0.12)}" ${st}/>`;
    case 'left': return `<path d="${seg(-R * 0.92, R * 0.04, -R * 0.34, R * 0.26)}" ${st}/>`;
    case 'none': return '';
    default: return `<path d="${seg(-R * 0.92, R * 0.04, -R * 0.34, R * 0.26)}${seg(R * 0.92, R * 0.04, R * 0.34, R * 0.26)}" ${st}/>`;
  }
}

/** 原点中心のキャラクター1体（表情・腕つき） */
export function charSvg(R, face = 'smile', armKind = 'down') {
  const f = FACE[face] ?? FACE.smile;
  const blush = f.blush
    ? `<circle cx="${r2(-R * 0.55)}" cy="${r2(R * 0.18)}" r="${r2(R * 0.13)}" fill="#D08A3E" opacity="0.4"/><circle cx="${r2(R * 0.55)}" cy="${r2(R * 0.18)}" r="${r2(R * 0.13)}" fill="#D08A3E" opacity="0.4"/>`
    : '';
  return `${arms(R, armKind)}<ellipse cx="0" cy="0" rx="${r2(R)}" ry="${r2(R * 0.96)}" fill="${AMBER}"/>${blush}${eyes(R, f.eyes)}${mouth(R, f.mouth)}`;
}

/* ---------------- 椀 ---------------- */

const BOWL_D = 'M144 433H879C876 505 870 560 849 620C832 665 807 700 772 740C748 765 700 790 650 799H372C322 790 274 765 251 740C216 700 191 665 174 620C152 560 146 505 144 433Z';

export function bowlPath(cx, bottom, width) {
  const s = width / 735;
  return `<path d="${BOWL_D}" fill="${CREAM}" transform="translate(${r2(cx - 511.5 * s)} ${r2(bottom - 799 * s)}) scale(${Math.round(s * 10000) / 10000})"/>`;
}

/* ---------------- キーフレーム ---------------- */

const DEFAULTS = { x: 160, y: 110, sx: 1, sy: 1, rot: 0 };

function normalize(keys) {
  let face = 'smile', arms = 'down';
  return keys.map((k) => {
    face = k.face ?? face;
    arms = k.arms ?? arms;
    return { ...DEFAULTS, ...k, face, arms };
  });
}

function sample(keys, t) {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t >= a.t && t <= b.t) {
      const u = b.t === a.t ? 0 : (t - a.t) / (b.t - a.t);
      const e = 0.5 - Math.cos(Math.PI * u) / 2; // なめらかに
      const out = {};
      for (const key of Object.keys(DEFAULTS)) out[key] = a[key] + (b[key] - a[key]) * e;
      return { ...a, ...out, t };
    }
  }
  return keys[keys.length - 1];
}

/* ---------------- 静止画 ---------------- */

export function pivotOf(scene) {
  const { cx, bottom, width } = scene.bowl;
  return scene.pivot ?? { x: cx, y: bottom - width * (366 / 735) };
}

export function frame(scene, t = scene.poster ?? 0.45, { ground = 'none' } = {}) {
  const c = sample(scene.char, t);
  const b = sample(scene.bowlKeys, t);
  const pv = pivotOf(scene);
  const groundRect = ground === 'none' ? '' : `<rect width="320" height="220" rx="26" fill="${ground === true ? CARD : ground}"/>`;
  const bowlG = `<g transform="translate(${r2(b.dx)} ${r2(b.dy)})"><g transform="rotate(${r2(b.rot)} ${r2(pv.x)} ${r2(pv.y)})">${bowlPath(scene.bowl.cx, scene.bowl.bottom, scene.bowl.width)}</g></g>`;
  const charG = `<g transform="translate(${r2(c.x)} ${r2(c.y)}) rotate(${r2(c.rot)}) scale(${r2(c.sx)} ${r2(c.sy)})">${charSvg(scene.R, c.face, c.arms)}</g>`;
  const main = scene.behind ? `${charG}${bowlG}` : `${bowlG}${charG}`;
  return `${groundRect}${deco()}${main}${scene.extraStatic ? scene.extraStatic(t) : ''}`;
}

/* ---------------- 動く SVG ---------------- */

const spl = (n, v = '0.42 0 0.58 1') => Array(n).fill(v).join(';');

function tracks(keys, field, fmt, { type = 'translate', extraAttr = '' } = {}) {
  const values = keys.map((k) => fmt(k));
  if (values.every((v) => v === values[0])) return '';
  return `<animateTransform attributeName="transform" type="${type}" values="${values.join(';')}" keyTimes="${keys.map((k) => k.t).join(';')}" dur="${keys.dur}" repeatCount="indefinite" calcMode="spline" keySplines="${spl(values.length - 1)}"${extraAttr}/>`;
}

function opacityTrack(keys, face) {
  const times = [], vals = [];
  let prev = keys[0].face === face ? 1 : 0;
  times.push(0); vals.push(prev);
  for (let i = 1; i < keys.length; i++) {
    if (keys[i].face !== keys[i - 1].face) {
      const t = keys[i].t;
      times.push(Math.max(0, t - 0.015)); vals.push(prev);
      prev = keys[i].face === face ? 1 : 0;
      times.push(Math.min(1, t + 0.015)); vals.push(prev);
    }
  }
  times.push(1); vals.push(prev);
  let v = vals[0];
  for (let i = 0; i < vals.length; i++) { if (times[i] > 1) times[i] = 1; }
  if (times.length === 2 && vals[0] === vals[1]) return '';
  return `<animate attributeName="opacity" values="${vals.join(';')}" keyTimes="${times.map((x) => r2(x)).join(';')}" dur="${keys.dur}" repeatCount="indefinite"/>`;
}

function animChar(scene, base) {
  const keys = scene.char;
  const dur = `${scene.dur}s`.replace('ss', 's');
  // 面子ごとのレイヤー
  const faces = [...new Set(keys.map((k) => k.face))];
  const layers = faces
    .map((face, i) => {
      const withFace = keys.find((k) => k.face === face);
      const op = opacityTrack(keys, face);
      const shown = op ? '' : (base.face === face ? ' opacity="1"' : ' opacity="0"');
      return `<g${shown}>${op}${charSvg(scene.R, face, withFace.arms)}</g>`;
    })
    .join('');
  const translate = `<animateTransform attributeName="transform" type="translate" values="${keys.map((k) => `${r2(k.x)} ${r2(k.y)}`).join(';')}" keyTimes="${keys.map((k) => k.t).join(';')}" dur="${scene.dur}s" repeatCount="indefinite" calcMode="spline" keySplines="${spl(keys.length - 1)}"/>`;
  const scale = `<animateTransform attributeName="transform" type="scale" values="${keys.map((k) => `${r2(k.sx)} ${r2(k.sy)}`).join(';')}" keyTimes="${keys.map((k) => k.t).join(';')}" dur="${scene.dur}s" repeatCount="indefinite" calcMode="spline" keySplines="${spl(keys.length - 1)}"/>`;
  const rotKeys = keys.map((k) => k.rot);
  const rotate = rotKeys.every((v) => v === rotKeys[0])
    ? ''
    : `<animateTransform attributeName="transform" type="rotate" values="${rotKeys.map(r2).join(';')}" keyTimes="${keys.map((k) => k.t).join(';')}" dur="${scene.dur}s" repeatCount="indefinite" calcMode="spline" keySplines="${spl(keys.length - 1)}"/>`;
  const inner = rotate
    ? `<g transform="rotate(${r2(base.rot)})">${rotate}<g transform="scale(${r2(base.sx)} ${r2(base.sy)})">${scale}${layers}</g></g>`
    : `<g transform="scale(${r2(base.sx)} ${r2(base.sy)})">${scale}${layers}</g>`;
  return `<g transform="translate(${r2(base.x)} ${r2(base.y)})">${translate}${inner}</g>`;
}

function animBowl(scene, base) {
  const k = scene.bowlKeys;
  const { cx, bottom } = scene.bowl;
  const pv = pivotOf(scene);
  const rotPair = (a) => `${r2(a.rot)} ${r2(pv.x)} ${r2(pv.y)}`;
  const tr = k.map((a) => `${r2(a.dx)} ${r2(a.dy)}`).join(';');
  const ro = k.map(rotPair).join(';');
  const moving = k.some((a, i) => i > 0 && (a.rot !== k[0].rot || a.dx !== k[0].dx || a.dy !== k[0].dy));
  const trA = moving ? `<animateTransform attributeName="transform" type="translate" values="${tr}" keyTimes="${k.map((a) => a.t).join(';')}" dur="${scene.dur}s" repeatCount="indefinite" calcMode="spline" keySplines="${spl(k.length - 1)}"/>` : '';
  const roA = moving ? `<animateTransform attributeName="transform" type="rotate" values="${ro}" keyTimes="${k.map((a) => a.t).join(';')}" dur="${scene.dur}s" repeatCount="indefinite" calcMode="spline" keySplines="${spl(k.length - 1)}"/>` : '';
  return `<g transform="translate(${r2(base.dx)} ${r2(base.dy)})">${trA}<g transform="rotate(${r2(base.rot)} ${r2(pv.x)} ${r2(pv.y)})">${roA}${bowlPath(cx, bottom, scene.bowl.width)}</g></g>`;
}

export function animated(scene) {
  const base = sample(scene.char, scene.poster ?? 0.45);
  const baseBowl = sample(scene.bowlKeys, scene.poster ?? 0.45);
  const main = scene.behind
    ? `${animChar(scene, base)}${animBowl(scene, baseBowl)}`
    : `${animBowl(scene, baseBowl)}${animChar(scene, base)}`;
  return `${deco()}${main}${scene.extraAnim ?? ''}`;
}

function deco() {
  return `<circle cx="272" cy="34" r="38" fill="#FFFFFF" fill-opacity="0.05"/>`;
}

/* ---------------- 10 の動き ---------------- */

const B = (cx, bottom, width) => ({ cx, bottom, width });
const still = (t = 0) => [{ t: 0, rot: 0, dx: 0, dy: 0 }, { t: 1, rot: 0, dx: 0, dy: 0 }];

export const SCENES = [
  {
    id: 'peek', behind: true, no: '01', title: 'のぞく', note: 'お椀のはしから、そっと顔を出す。',
    dur: 4.2, R: 38, poster: 0.5,
    bowl: B(160, 202, 196), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 160, y: 162, sx: 1.06, sy: 0.94, face: 'closed' },
      { t: 0.08, x: 160, y: 162, sx: 1.06, sy: 0.94, face: 'closed' },
      { t: 0.22, x: 160, y: 116, sx: 0.94, sy: 1.08, face: 'closed' },
      { t: 0.3, x: 160, y: 96, sx: 1, sy: 1, face: 'open' },
      { t: 0.44, x: 160, y: 92, face: 'open' },
      { t: 0.54, x: 160, y: 92, face: 'blink' },
      { t: 0.62, x: 160, y: 92, face: 'smile' },
      { t: 0.72, x: 176, y: 94, sx: 1.03, sy: 0.97, face: 'smile' },
      { t: 0.8, x: 144, y: 94, face: 'smile' },
      { t: 0.9, x: 160, y: 100, face: 'closed' },
      { t: 1, x: 160, y: 162, sx: 1.06, sy: 0.94, face: 'closed' },
    ]),
  },
  {
    id: 'laugh', no: '02', title: 'わらう', note: '声を出して笑う。からだが弾む。',
    dur: 2.6, R: 38, poster: 0.24,
    bowl: B(84, 206, 150), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 210, y: 152, face: 'smile' },
      { t: 0.1, x: 210, y: 138, sx: 0.9, sy: 1.12, face: 'open', arms: 'up' },
      { t: 0.22, x: 210, y: 154, sx: 1.16, sy: 0.86, face: 'laugh' },
      { t: 0.34, x: 210, y: 134, sx: 0.92, sy: 1.1, face: 'open' },
      { t: 0.46, x: 210, y: 154, sx: 1.16, sy: 0.86, face: 'laugh' },
      { t: 0.6, x: 194, y: 150, rot: -7, face: 'laugh' },
      { t: 0.74, x: 226, y: 150, rot: 7, face: 'laugh' },
      { t: 0.86, x: 210, y: 152, rot: 0, sx: 1, sy: 1, face: 'smile', arms: 'down' },
      { t: 1, x: 210, y: 152, face: 'smile' },
    ]),
  },
  {
    id: 'flip', no: '03', title: 'おわんを たおす', note: 'はしゃいで倒して、あわてて戻す。',
    dur: 7, R: 38, poster: 0.63,
    bowl: B(150, 202, 152),
    pivot: { x: 150, y: 202 - 152 * 0.249 },
    bowlKeys: [
      { t: 0, rot: 0, dx: 0, dy: 0 },
      { t: 0.3, rot: 0, dx: 0, dy: 0 },
      { t: 0.34, rot: -14, dx: -6, dy: -6 },
      { t: 0.4, rot: 84, dx: 18, dy: -32 },
      { t: 0.46, rot: 176, dx: 48, dy: -4 },
      { t: 0.5, rot: 189, dx: 54, dy: 0 },
      { t: 0.56, rot: 182, dx: 54, dy: 0 },
      { t: 0.72, rot: 182, dx: 54, dy: 0 },
      { t: 0.8, rot: 150, dx: 44, dy: -26 },
      { t: 0.86, rot: 62, dx: 22, dy: -30 },
      { t: 0.91, rot: 4, dx: 4, dy: -4 },
      { t: 0.95, rot: -7, dx: 0, dy: 0 },
      { t: 1, rot: 0, dx: 0, dy: 0 },
    ],
    char: normalize([
      { t: 0, x: 96, y: 66, face: 'smile' },
      { t: 0.14, x: 96, y: 58, sx: 0.94, sy: 1.08, face: 'open', arms: 'up' },
      { t: 0.26, x: 98, y: 70, sx: 1.08, sy: 0.94, face: 'laugh' },
      { t: 0.34, x: 104, y: 58, face: 'laugh' },
      { t: 0.44, x: 112, y: 78, rot: 12, face: 'laugh' },
      { t: 0.52, x: 84, y: 104, sx: 1.08, sy: 0.92, face: 'wide', arms: 'up' },
      { t: 0.6, x: 84, y: 96, sx: 0.96, sy: 1.06, face: 'wide' },
      { t: 0.7, x: 76, y: 112, sx: 1.06, sy: 0.94, face: 'o', arms: 'push' },
      { t: 0.82, x: 80, y: 108, rot: 8, face: 'grump', arms: 'push' },
      { t: 0.92, x: 96, y: 88, rot: -4, face: 'open', arms: 'up' },
      { t: 0.97, x: 108, y: 74, rot: 0, face: 'laugh' },
      { t: 1, x: 96, y: 66, face: 'smile', arms: 'down' },
    ]),
  },
  {
    id: 'letter', no: '04', title: 'てがみを わたす', note: 'ラブレターを差し出す。',
    dur: 5, R: 38, poster: 0.5,
    bowl: B(250, 204, 132), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 96, y: 152, face: 'smile' },
      { t: 0.16, x: 96, y: 148, sx: 0.96, sy: 1.04, face: 'closed' },
      { t: 0.3, x: 96, y: 146, rot: -6, face: 'closed', arms: 'out' },
      { t: 0.42, x: 100, y: 142, rot: -9, sx: 0.98, sy: 1.02, face: 'happy' },
      { t: 0.72, x: 100, y: 142, rot: -9, face: 'happy' },
      { t: 0.82, x: 96, y: 148, rot: 0, face: 'smile', arms: 'down' },
      { t: 1, x: 96, y: 152, face: 'smile' },
    ]),
    extraStatic: (t) => {
      const o = Math.max(0, Math.min(1, (t - 0.26) / 0.12)) * Math.max(0, Math.min(1, (0.84 - t) / 0.1));
      if (o <= 0.01) return '';
      const x = 152 + (1 - o) * 8, y = 156 + (1 - o) * 22;
      return `<g opacity="${r2(o)}" transform="translate(${r2(x)} ${r2(y)}) rotate(-8)"><rect x="-26" y="-18" width="52" height="36" rx="4" fill="${CREAM}"/><path d="M-26 -18h52" stroke="#D8D2BF" stroke-width="1"/><path d="M0 8C-9 -1 -13 -6 -9 -10C-6 -13 -2 -11 0 -8C2 -11 6 -13 9 -10C13 -6 9 -1 0 8Z" fill="#D2705C"/></g>`;
    },
    extraAnim: `<g opacity="1"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.26;0.32;0.8;0.86;1" dur="5s" repeatCount="indefinite"/><g transform="translate(152 156)"><animateTransform attributeName="transform" type="translate" values="160 178;160 178;152 156;152 156;160 178;160 178" keyTimes="0;0.24;0.34;0.8;0.9;1" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"/><g transform="rotate(-8)"><rect x="-26" y="-18" width="52" height="36" rx="4" fill="${CREAM}"/><path d="M-26 -18h52" stroke="#D8D2BF" stroke-width="1"/><path d="M0 8C-9 -1 -13 -6 -9 -10C-6 -13 -2 -11 0 -8C2 -11 6 -13 9 -10C13 -6 9 -1 0 8Z" fill="#D2705C"/></g></g></g>`,
  },
  {
    id: 'idle', behind: true, no: '05', title: 'まばたき', note: 'お椀の中で、静かに呼吸する。',
    dur: 5.5, R: 38, poster: 0.2,
    bowl: B(160, 202, 196), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 160, y: 96, face: 'smile' },
      { t: 0.2, x: 160, y: 92, sx: 1.02, sy: 1.03, face: 'smile' },
      { t: 0.34, x: 160, y: 92, face: 'blink' },
      { t: 0.42, x: 160, y: 93, face: 'smile' },
      { t: 0.55, x: 160, y: 92, face: 'blink' },
      { t: 0.62, x: 160, y: 93, face: 'smile' },
      { t: 0.72, x: 148, y: 94, rot: -3, face: 'smile' },
      { t: 0.84, x: 172, y: 94, rot: 3, face: 'smile' },
      { t: 0.94, x: 160, y: 96, rot: 0, sx: 1.02, sy: 0.99, face: 'smile' },
      { t: 1, x: 160, y: 96, sx: 1, sy: 1, face: 'smile' },
    ]),
  },
  {
    id: 'yawn', behind: true, no: '06', title: 'あくび', note: '大きく伸びをして、あくび。',
    dur: 5, R: 38, poster: 0.4,
    bowl: B(160, 202, 196), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 160, y: 96, face: 'smile' },
      { t: 0.14, x: 160, y: 96, face: 'flat' },
      { t: 0.28, x: 160, y: 84, sx: 0.94, sy: 1.16, face: 'o', arms: 'up' },
      { t: 0.42, x: 160, y: 80, sx: 0.92, sy: 1.2, face: 'o' },
      { t: 0.56, x: 160, y: 92, sx: 1.05, sy: 0.95, face: 'closed' },
      { t: 0.7, x: 160, y: 96, sx: 1, sy: 1, face: 'smile', arms: 'down' },
      { t: 0.85, x: 160, y: 94, face: 'smile' },
      { t: 1, x: 160, y: 96, face: 'smile' },
    ]),
  },
  {
    id: 'hop', no: '07', title: 'はねる', note: 'カードの中を、跳ねて回る。',
    dur: 4, R: 38, poster: 0.2,
    bowl: B(62, 206, 112), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 142, y: 154, sx: 1.12, sy: 0.88, face: 'smile' },
      { t: 0.08, x: 158, y: 118, sx: 0.9, sy: 1.12, face: 'open', arms: 'up' },
      { t: 0.2, x: 202, y: 74, sx: 1, sy: 1, face: 'open' },
      { t: 0.3, x: 244, y: 152, sx: 1.16, sy: 0.84, face: 'laugh' },
      { t: 0.38, x: 246, y: 118, sx: 0.9, sy: 1.12, face: 'open' },
      { t: 0.5, x: 206, y: 72, sx: 1, sy: 1, face: 'open' },
      { t: 0.6, x: 156, y: 152, sx: 1.16, sy: 0.84, face: 'laugh' },
      { t: 0.68, x: 150, y: 120, sx: 0.9, sy: 1.12, face: 'open' },
      { t: 0.8, x: 112, y: 88, sx: 1, sy: 1, face: 'open' },
      { t: 0.9, x: 96, y: 146, sx: 1.1, sy: 0.9, face: 'smile', arms: 'down' },
      { t: 1, x: 142, y: 154, sx: 1.12, sy: 0.88, face: 'smile' },
    ]),
  },
  {
    id: 'spin', no: '08', title: 'くるっと まわる', note: '跳ねて、一回転。',
    dur: 4, R: 38, poster: 0.22,
    bowl: B(262, 206, 118), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 150, y: 152, sx: 1.12, sy: 0.88, rot: 0, face: 'smile' },
      { t: 0.1, x: 150, y: 116, sx: 0.9, sy: 1.12, rot: 0, face: 'open', arms: 'up' },
      { t: 0.26, x: 150, y: 86, sx: 1, sy: 1, rot: 180, face: 'open' },
      { t: 0.42, x: 150, y: 110, sx: 1, sy: 1, rot: 360, face: 'open' },
      { t: 0.5, x: 150, y: 152, sx: 1.16, sy: 0.84, rot: 360, face: 'laugh' },
      { t: 0.6, x: 150, y: 118, sx: 0.9, sy: 1.12, rot: 360, face: 'open' },
      { t: 0.76, x: 150, y: 86, sx: 1, sy: 1, rot: 540, face: 'open' },
      { t: 0.9, x: 150, y: 152, sx: 1.16, sy: 0.84, rot: 720, face: 'laugh', arms: 'down' },
      { t: 1, x: 150, y: 152, sx: 1.12, sy: 0.88, rot: 720, face: 'smile' },
    ]),
  },
  {
    id: 'wave', no: '09', title: 'てを ふる', note: '手を振って、見送る。',
    dur: 3.4, R: 38, poster: 0.3,
    bowl: B(248, 204, 132), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 96, y: 150, face: 'smile', arms: 'left' },
      { t: 0.2, x: 96, y: 146, sx: 0.97, sy: 1.03, face: 'open' },
      { t: 0.5, x: 96, y: 146, rot: -3, face: 'open' },
      { t: 0.8, x: 96, y: 146, rot: 2, face: 'open' },
      { t: 1, x: 96, y: 150, rot: 0, sx: 1, sy: 1, face: 'smile' },
    ]),
    extraStatic: () => `<g transform="translate(${96 + 30} ${150 + 4}) rotate(-6)"><path d="M0 0l26 -26" stroke="${AMBER}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
    extraAnim: `<g transform="translate(126 154)"><g transform="rotate(-6)"><animateTransform attributeName="transform" type="rotate" values="-6;18;-6;18;-6" keyTimes="0;0.25;0.5;0.75;1" dur="0.9s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"/><path d="M0 0l26 -26" stroke="${AMBER}" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`,
  },
  {
    id: 'rest', behind: true, no: '10', title: 'やすむ', note: 'お椀に戻って、眠る。',
    dur: 6, R: 38, poster: 0.55,
    bowl: B(160, 202, 196), bowlKeys: still(),
    char: normalize([
      { t: 0, x: 160, y: 92, face: 'smile' },
      { t: 0.12, x: 160, y: 94, sx: 1.04, sy: 0.97, face: 'closed' },
      { t: 0.3, x: 160, y: 100, sx: 1.06, sy: 0.96, face: 'closed' },
      { t: 0.5, x: 160, y: 99, sx: 1.02, sy: 0.99, face: 'closed' },
      { t: 0.7, x: 160, y: 100, sx: 1.06, sy: 0.96, face: 'closed' },
      { t: 0.85, x: 160, y: 96, sx: 1, sy: 1, face: 'closed' },
      { t: 1, x: 160, y: 92, sx: 1, sy: 1, face: 'smile' },
    ]),
    extraStatic: (t) =>
      t > 0.3 && t < 0.85
        ? `<text x="204" y="70" font-family="Noto Sans JP" font-size="16" font-weight="600" fill="${CREAM}" opacity="0.75">z</text><text x="220" y="50" font-family="Noto Sans JP" font-size="12" font-weight="600" fill="${CREAM}" opacity="0.5">z</text>`
        : '',
    extraAnim: `<g opacity="1"><animate attributeName="opacity" values="0;0;0.8;0;0" keyTimes="0;0.3;0.45;0.8;1" dur="6s" repeatCount="indefinite"/><g transform="translate(200 84)"><animateTransform attributeName="transform" type="translate" values="200 84;216 46" keyTimes="0;1" dur="6s" repeatCount="indefinite"/><text x="0" y="0" font-family="Noto Sans JP" font-size="16" font-weight="600" fill="${CREAM}">z</text></g></g>`,
  },
];

export function sceneById(id) {
  return SCENES.find((s) => s.id === id);
}

/** 任意の矩形に収まるよう拡大縮小した静止画の <g> */
export function frameFit(scene, t, x, y, w, h) {
  const s = Math.min(w / 320, h / 220);
  const tx = x + (w - 320 * s) / 2, ty = y + (h - 220 * s) / 2;
  return `<g transform="translate(${r2(tx)} ${r2(ty)}) scale(${Math.round(s * 10000) / 10000})">${frame(scene, t)}</g>`;
}

/** 任意の矩形に収まるよう拡大縮小した動く <g> */
export function animFit(scene, x, y, w, h) {
  const s = Math.min(w / 320, h / 220);
  const tx = x + (w - 320 * s) / 2, ty = y + (h - 220 * s) / 2;
  return `<g transform="translate(${r2(tx)} ${r2(ty)}) scale(${Math.round(s * 10000) / 10000})">${animated(scene)}</g>`;
}
