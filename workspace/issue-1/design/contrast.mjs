// WCAG 相対輝度とコントラスト比。パレットの数値を根拠づけるための道具。
const hex = (h) => {
  const s = h.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
};
const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const lum = (h) => {
  const [r, g, b] = hex(h).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const palettes = {
  A: {
    background: '#f3f1e9',
    surface: '#fbfaf4',
    text: '#1f2a26',
    textMuted: '#59665f',
    border: '#dfddd1',
    accent: '#2e6b5c',
    accentSoft: '#e2eae3',
    number: '#16453c',
    notice: '#8a5a2b',
    noticeSoft: '#f5ead7',
  },
  B: {
    background: '#f4f7f7',
    surface: '#ffffff',
    text: '#1a2428',
    textMuted: '#566670',
    border: '#dbe3e5',
    accent: '#2b6f86',
    accentSoft: '#e0edf2',
    number: '#123c4e',
    notice: '#8a5a2b',
    noticeSoft: '#f3ebdd',
  },
  C: {
    background: '#faf3e9',
    surface: '#fffdf8',
    text: '#2a2320',
    textMuted: '#6b5f54',
    border: '#e6dccb',
    accent: '#a85a30',
    accentSoft: '#f6e5d5',
    number: '#5c3a20',
    notice: '#7a4a1f',
    noticeSoft: '#f8ead3',
  },
};

const pairs = [
  ['text', 'background', 4.5],
  ['text', 'surface', 4.5],
  ['textMuted', 'background', 4.5],
  ['textMuted', 'surface', 4.5],
  ['number', 'background', 4.5],
  ['number', 'surface', 4.5],
  ['accent', 'background', 3],
  ['accent', 'surface', 3],
  ['surface', 'accent', 4.5],
  ['background', 'accent', 4.5],
  ['notice', 'noticeSoft', 4.5],
  ['notice', 'background', 4.5],
  ['text', 'accentSoft', 4.5],
  ['text', 'noticeSoft', 4.5],
  ['textMuted', 'accentSoft', 4.5],
  ['border', 'background', 1],
  ['accentSoft', 'background', 1],
];

for (const [name, p] of Object.entries(palettes)) {
  console.log(`\n=== palette ${name} ===`);
  for (const [fg, bg, min] of pairs) {
    const r = contrast(p[fg], p[bg]);
    const mark = r >= min + (min >= 4.5 ? 0.9 : 0.8) ? 'ok  ' : r >= min ? 'edge' : 'FAIL';
    console.log(`${mark} ${fg.padEnd(11)} on ${bg.padEnd(11)} ${r.toFixed(2)}:1 (min ${min})`);
  }
}
