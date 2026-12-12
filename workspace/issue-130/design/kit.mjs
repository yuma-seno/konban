// 画面モックの共通部品。390x844 の iPhone 座標で描く。
export const C = {
  bg: '#F3F1E9',
  surface: '#FBFAF4',
  text: '#1F2A26',
  muted: '#55625B',
  faint: '#646F68',
  border: '#D8D5C7',
  line: '#E7E3D7',
  accent: '#2E6B5C',
  accentSoft: '#D9E4DB',
  accentLine: '#B9CFC4',
  number: '#16453C',
  notice: '#835422',
  noticeSoft: '#F5EAD7',
  amber: '#E2A35C',
  amberSoft: '#F3DFC4',
  shade: '#EAE6D8',
  board: '#EDEAE0',
};

export const W = 390;
export const H = 844;
export const PAD = 24;
export const CONTENT = W - PAD * 2;

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function T(x, y, s, o = {}) {
  const a = o.a ? ` text-anchor="${o.a}"` : '';
  const ls = o.ls ? ` letter-spacing="${o.ls}"` : '';
  const op = o.op !== undefined ? ` opacity="${o.op}"` : '';
  return `<text x="${x}" y="${y}" font-family="Noto Sans JP" font-size="${o.s ?? 14}" font-weight="${o.w ?? 400}" fill="${o.f ?? C.text}"${a}${ls}${op}>${esc(s)}</text>`;
}

export function TL(x, y, lines, o = {}) {
  const lh = o.lh ?? (o.s ?? 14) * 1.5;
  return lines.map((l, i) => T(x, y + i * lh, l, o)).join('');
}

export function R(x, y, w, h, o = {}) {
  const rx = o.rx ? ` rx="${o.rx}"` : '';
  const f = o.f ? ` fill="${o.f}"` : ' fill="none"';
  const st = o.st ? ` stroke="${o.st}" stroke-width="${o.sw ?? 1}"` : '';
  const op = o.op !== undefined ? ` opacity="${o.op}"` : '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx}${f}${st}${op}/>`;
}

export function CIRC(cx, cy, r, o = {}) {
  const f = o.f ? ` fill="${o.f}"` : ' fill="none"';
  const st = o.st ? ` stroke="${o.st}" stroke-width="${o.sw ?? 1}"` : '';
  const op = o.op !== undefined ? ` opacity="${o.op}"` : '';
  return `<circle cx="${cx}" cy="${cy}" r="${r}"${f}${st}${op}/>`;
}

export function P(d, o = {}) {
  const f = o.f ? ` fill="${o.f}"` : ' fill="none"';
  const st = o.st ? ` stroke="${o.st}" stroke-width="${o.sw ?? 1}"` : '';
  const cap = o.cap ? ` stroke-linecap="${o.cap}"` : '';
  const join = o.join ? ` stroke-linejoin="${o.join}"` : '';
  const op = o.op !== undefined ? ` opacity="${o.op}"` : '';
  return `<path d="${d}"${f}${st}${cap}${join}${op}/>`;
}

export function LINE(x1, y1, x2, y2, o = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.st ?? C.line}" stroke-width="${o.sw ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
}

/* ---------- アイコン（24 グリッド、線画） ---------- */
const ICONS = {
  home: 'M4 11.5L12 4l8 7.5V20h-5v-6H9v6H4z',
  calendar: '<rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M8 3.5v4M16 3.5v4M4 10.5h16"/>',
  bag: 'M6 8h12l1 12H5zM9 8V6.5a3 3 0 0 1 6 0V8',
  person: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  chevR: 'M9 5l7 7-7 7',
  chevL: 'M15 5l-7 7 7 7',
  check: 'M5 12.5l4.5 4.5L19 7',
  plus: 'M12 5v14M5 12h14',
  share: 'M12 4v10M8 8l4-4 4 4M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5',
  faceid: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9.2v1M15 9.2v1M9.4 14.4a3.4 3.4 0 0 0 5.2 0M12 9v2.6"/>',
  key: '<circle cx="8" cy="12" r="3"/><path d="M11 12h9M17 12v3M14 12v2"/>',
  trash: 'M5 7h14M9 7V5h6v2M7 7l1 12h8l1-12',
  more: '<circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/>',
  hand: 'M8 12.5V6.2a1.6 1.6 0 0 1 3.2 0v5M11.2 11V5.2a1.6 1.6 0 0 1 3.2 0v5.8M14.4 11V7.2a1.6 1.6 0 0 1 3.2 0V14a6.5 6.5 0 0 1-6.5 6.5h-.7a5 5 0 0 1-4-2l-3-4a1.7 1.7 0 0 1 2.7-2l1.9 2.2',
  bell: 'M6 17h12l-1.4-2.2V10a4.6 4.6 0 0 0-9.2 0v4.8zM10 20a2.2 2.2 0 0 0 4 0',
  pencil: 'M4 20h4L19.5 8.5l-4-4L4 16z',
  search: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/>',
};

export function icon(name, x, y, size, o = {}) {
  const s = size / 24;
  const color = o.f ?? C.muted;
  const sw = o.sw ?? 1.7;
  const raw = ICONS[name];
  const body = raw.trim().startsWith('<') ? raw : `<path d="${raw}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
}

/* ---------- 部品 ---------- */
export function ring(cx, cy, r, frac, o = {}) {
  const sw = o.sw ?? 8;
  const track = o.track ?? C.shade;
  const color = o.color ?? C.accent;
  const circ = 2 * Math.PI * r;
  const f = Math.max(0, Math.min(1, frac));
  return (
    CIRC(cx, cy, r, { st: track, sw }) +
    (f > 0
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${circ * f} ${circ}" transform="rotate(-90 ${cx} ${cy})"/>`
      : '')
  );
}

export function bar(x, y, w, frac, o = {}) {
  const h = o.h ?? 6;
  const track = o.track ?? C.shade;
  const color = o.color ?? C.accent;
  return (
    R(x, y, w, h, { rx: h / 2, f: track }) +
    R(x, y, Math.max(3, w * Math.max(0, Math.min(1, frac))), h, { rx: h / 2, f: color })
  );
}

export function toggle(x, y, on) {
  return (
    R(x, y, 44, 26, { rx: 13, f: on ? C.accent : C.shade }) +
    CIRC(x + (on ? 31 : 13), y + 13, 10, { f: C.surface })
  );
}

export function card(x, y, w, h, o = {}) {
  return R(x, y, w, h, { rx: o.rx ?? 16, f: o.f ?? C.surface, st: o.st ?? C.border, sw: o.sw ?? 1 });
}

export function pill(x, y, w, h, label, o = {}) {
  const sel = o.selected;
  return (
    R(x, y, w, h, { rx: h / 2, f: sel ? C.accent : (o.f ?? C.surface), st: o.st ?? C.border }) +
    T(x + w / 2, y + h / 2 + (o.s ?? 11) * 0.36, label, {
      s: o.s ?? 11,
      w: o.w ?? (sel ? 600 : 500),
      f: sel ? C.surface : (o.fg ?? C.muted),
      a: 'middle',
    })
  );
}

export function chip(x, y, label, o = {}) {
  const s = o.s ?? 11;
  const pad = o.pad ?? 10;
  const w = o.w ?? Math.round(label.length * s + pad * 2);
  const h = o.h ?? 26;
  return (
    R(x, y, w, h, { rx: h / 2, f: o.f ?? C.accentSoft, st: o.st, sw: o.sw }) +
    T(x + w / 2, y + h / 2 + s * 0.36, label, { s, w: o.wt ?? 500, f: o.fg ?? C.accent, a: 'middle' })
  );
}

export function avatar(x, y, size, initial, o = {}) {
  return (
    CIRC(x + size / 2, y + size / 2, size / 2, { f: o.f ?? C.accentSoft }) +
    T(x + size / 2, y + size / 2 + size * 0.14, initial, {
      s: size * 0.4,
      w: 600,
      f: C.accent,
      a: 'middle',
    })
  );
}

export function mealArt(kind, x, y, size) {
  const s = size / 48;
  const inner = {
    breakfast:
      `<path d="M10 25h28a14 14 0 0 1-28 0z" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="1.8"/>` +
      `<circle cx="24" cy="21" r="5" fill="${C.amber}"/>` +
      `<path d="M24 12v4" stroke="${C.accentLine}" stroke-width="1.6" stroke-linecap="round"/>`,
    lunch:
      `<path d="M12 33h24" stroke="${C.accentLine}" stroke-width="1.6" stroke-linecap="round"/>` +
      `<path d="M24 11l10 18H14z" fill="${C.surface}" stroke="${C.accent}" stroke-width="1.8" stroke-linejoin="round"/>` +
      `<rect x="19" y="22" width="10" height="7" rx="1.5" fill="${C.accentLine}"/>`,
    dinner:
      `<path d="M10 25h28a14 14 0 0 1-28 0z" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="1.8"/>` +
      `<path d="M16 21c4-3 8-3 12 0-4 3-8 3-12 0z" fill="${C.amber}"/>` +
      `<path d="M17 33h14" stroke="${C.accentLine}" stroke-width="1.6" stroke-linecap="round"/>`,
    snack:
      `<rect x="15" y="15" width="18" height="20" rx="4" fill="${C.surface}" stroke="${C.accent}" stroke-width="1.8"/>` +
      `<path d="M19 21h10" stroke="${C.accentLine}" stroke-width="1.6" stroke-linecap="round"/>` +
      `<circle cx="24" cy="28" r="4" fill="${C.amber}"/>`,
  }[kind];
  return `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
}

/* ---------- 端末フレーム ---------- */
function statusBar(x, y) {
  const t = (dx, dy, s, o) => T(x + dx, y + dy, s, o);
  return (
    t(28, 34, '21:40', { s: 12, w: 600, f: C.text }) +
    // 電波
    [0, 1, 2, 3]
      .map((i) => R(x + 296 + i * 4.5, y + 30 - i * 2.4, 3, 4 + i * 2.4, { rx: 1, f: C.text }))
      .join('') +
    `<path d="M${x + 320} ${y + 26}l6 6 6-6M${x + 323} ${y + 30}l3 3 3-3" fill="none" stroke="${C.text}" stroke-width="1.5" stroke-linecap="round"/>` +
    R(x + 340, y + 25, 22, 11, { rx: 3, st: C.text, sw: 1.2 }) +
    R(x + 342, y + 27, 16, 7, { rx: 1.5, f: C.text }) +
    R(x + 363, y + 28, 2, 5, { rx: 1, f: C.text, op: 0.5 })
  );
}

const TABS = [
  ['今日', 'home'],
  ['献立', 'calendar'],
  ['買い物', 'bag'],
  ['設定', 'person'],
];

function tabBar(x, y, active) {
  const top = y + 768;
  let out = R(x, top, W, H - 768, { f: C.surface }) + LINE(x, top, x + W, top, { st: C.border });
  TABS.forEach(([label, ic], i) => {
    const cx = x + 48.75 + i * 97.5;
    const on = label === active;
    out += icon(ic, cx - 11, top + 14, 22, { f: on ? C.accent : C.faint, sw: on ? 2 : 1.7 });
    out += T(cx, top + 54, label, { s: 10, w: on ? 600 : 500, f: on ? C.accent : C.faint, a: 'middle' });
  });
  return out;
}

function homeBar(x, y) {
  return R(x + 128, y + 831, 134, 5, { rx: 2.5, f: C.text, op: 0.18 });
}

export function phone({ x, y, label, sub, body, tab, id }) {
  const clip = `clip-${id}`;
  return (
    `<g>` +
    T(x + 2, y - 30, label, { s: 13, w: 600, f: C.text }) +
    (sub ? T(x + 2, y - 12, sub, { s: 11, f: C.muted }) : '') +
    R(x + 1, y + 5, W, H, { rx: 40, f: '#1F2A26', op: 0.05 }) +
    R(x, y, W, H, { rx: 40, f: C.bg, st: C.border, sw: 1 }) +
    `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="40"/></clipPath>` +
    `<g clip-path="url(#${clip})">` +
    statusBar(x, y) +
    `<g transform="translate(${x} ${y})">${body}</g>` +
    (tab ? tabBar(x, y, tab) : '') +
    homeBar(x, y) +
    `</g></g>`
  );
}

/* ---------- 板（2画面） ---------- */
export function board({ index, title, sub, left, right, height = 1046 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="${height}" viewBox="0 0 860 ${height}">
<rect width="860" height="${height}" fill="${C.board}"/>
${T(30, 40, index, { s: 11, w: 600, f: C.faint, ls: 1 })}
${T(30, 68, title, { s: 22, w: 600, f: C.text })}
${T(30, 92, sub, { s: 11.5, f: C.muted })}
${phone({ ...left, x: 30, y: 150, id: 'a' })}
${phone({ ...right, x: 440, y: 150, id: 'b' })}
</svg>`;
}

/* ---------- 描画 ---------- */
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
const require = createRequire('/home/runner/work/_temp/node_modules/');
const { Resvg } = require('@resvg/resvg-js');
const FONT_DIR = '/home/runner/work/_temp/node_modules/@expo-google-fonts/noto-sans-jp';
const FONTS = ['400Regular', '500Medium', '600SemiBold', '700Bold'].map(
  (d) => `${FONT_DIR}/${d}/NotoSansJP_${d}.ttf`,
);

export function render(svg, name, width) {
  mkdirSync('/tmp/atomaton-workspace/design/out', { recursive: true });
  writeFileSync(`/tmp/atomaton-workspace/design/out/${name}.svg`, svg);
  const img = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { fontFiles: FONTS, loadSystemFonts: true, defaultFontFamily: 'Noto Sans JP' },
  }).render();
  writeFileSync(`/tmp/atomaton-workspace/design/out/${name}.png`, img.asPng());
  console.log(`${name}: ${img.width}x${img.height} ${img.asPng().length}b`);
}

/* ---------- マスコット「つきのこ」 ---------- */
export function mascot(x, y, size, { pose = 'idle', bowl = C.accent } = {}) {
  const s = size / 48;
  const ink = C.number;
  const eye =
    pose === 'blink'
      ? `<path d="M19 21.4h3.2M26 21.4h3.2" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`
      : `<circle cx="20.6" cy="21" r="1.5" fill="${ink}"/><circle cx="27.4" cy="21" r="1.5" fill="${ink}"/>`;
  const mouth =
    pose === 'cheer'
      ? `<ellipse cx="24" cy="26" rx="2.1" ry="2.5" fill="${ink}"/>`
      : `<path d="M21.8 25.4c1.3 1.3 3.1 1.3 4.4 0" stroke="${ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  const arms =
    pose === 'cheer'
      ? `<path d="M9.6 30.4c-2.6-1.4-4-3.8-4-6.4" stroke="${bowl}" stroke-width="2.4" stroke-linecap="round" fill="none"/>` +
        `<path d="M38.4 30.4c2.6-1.4 4-3.8 4-6.4" stroke="${bowl}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`
      : '';
  const inner =
    `<ellipse cx="24" cy="45.4" rx="11" ry="2" fill="${ink}" opacity="0.10"/>` +
    arms +
    `<circle cx="24" cy="22" r="10.5" fill="${C.amber}"/>` +
    eye +
    mouth +
    `<path d="M8 29H40A16 15.2 0 0 1 8 29Z" fill="${bowl}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
}

export const ICON = { bg: '#1F4D42', cream: '#F3F1E9', amber: '#E2B271' };

/* 実装済みのアプリアイコン（assets/icon.png）をそのまま起こしたもの */
export function appIcon(x, y, size, { radius = size * 0.225 } = {}) {
  const s = size / 1024;
  const id = `ic${Math.round(x)}_${Math.round(y)}_${Math.round(size)}`;
  return (
    `<g transform="translate(${x} ${y}) scale(${s})">` +
    `<defs><clipPath id="${id}"><rect width="1024" height="1024" rx="${radius / s}"/></clipPath></defs>` +
    `<g clip-path="url(#${id})">` +
    `<rect width="1024" height="1024" fill="${ICON.bg}"/>` +
    `<circle cx="511.5" cy="432" r="208" fill="${ICON.amber}"/>` +
    `<path d="M144 433H879C876 505 870 560 849 620C832 665 807 700 772 740C748 765 700 790 650 799H372C322 790 274 765 251 740C216 700 191 665 174 620C152 560 146 505 144 433Z" fill="${ICON.cream}"/>` +
    `</g></g>`
  );
}

/* アイコンと同じ椀。マスコットの置き場所に使う */
export function bowl(cx, bottomY, width) {
  const s = width / 735;
  return `<g transform="translate(${cx - 511.5 * s} ${bottomY - 799 * s}) scale(${s})">` +
    `<path d="M144 433H879C876 505 870 560 849 620C832 665 807 700 772 740C748 765 700 790 650 799H372C322 790 274 765 251 740C216 700 191 665 174 620C152 560 146 505 144 433Z" fill="${ICON.cream}"/>` +
    `</g>`;
}

/* マスコット。椀から飛び出す月 */
export function mochi(cx, cy, r, { sx = 1, sy = 1, arms = 'down', mood = 'smile' } = {}) {
  const ink = ICON.bg;
  const armSet =
    arms === 'up'
      ? `<path d="M${-r * 0.94} ${-r * 0.02}l${-r * 0.36} ${-r * 0.3}M${r * 0.94} ${-r * 0.02}l${r * 0.36} ${-r * 0.3}" stroke="${ICON.amber}" stroke-width="${r * 0.17}" stroke-linecap="round"/>`
      : arms === 'out'
        ? `<path d="M${-r * 0.92} ${r * 0.05}h${-r * 0.34}M${r * 0.92} ${r * 0.05}h${r * 0.34}" stroke="${ICON.amber}" stroke-width="${r * 0.16}" stroke-linecap="round"/>`
        : '';
  const face =
    `<circle cx="${-r * 0.33}" cy="${-r * 0.1}" r="${r * 0.1}" fill="${ink}"/>` +
    `<circle cx="${r * 0.33}" cy="${-r * 0.1}" r="${r * 0.1}" fill="${ink}"/>` +
    (mood === 'open'
      ? `<ellipse cx="0" cy="${r * 0.28}" rx="${r * 0.14}" ry="${r * 0.17}" fill="${ink}"/>`
      : `<path d="M${-r * 0.17} ${r * 0.2}c${r * 0.11} ${r * 0.12} ${r * 0.23} ${r * 0.12} ${r * 0.34} 0" stroke="${ink}" stroke-width="${r * 0.09}" fill="none" stroke-linecap="round"/>`);
  return (
    `<g transform="translate(${cx} ${cy}) scale(${sx} ${sy})">` +
    armSet +
    `<ellipse cx="0" cy="0" rx="${r}" ry="${r * 0.96}" fill="${ICON.amber}"/>` +
    face +
    `</g>`
  );
}
