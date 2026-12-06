// 確定値の検査。3案すべて、用途ごとの最小比を満たすかを出す。
const hex = (h) => [0, 2, 4].map((i) => parseInt(h.replace('#', '').slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const c = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const palettes = {
  'A 宵の食卓(推奨)': {
    background: '#f3f1e9', surface: '#fbfaf4', text: '#1f2a26', textMuted: '#55625b',
    border: '#d8d5c7', accent: '#2e6b5c', accentSoft: '#d9e4db', number: '#16453c',
    notice: '#835422', noticeSoft: '#f5ead7',
  },
  'B 静かのティール': {
    background: '#f2f6f6', surface: '#fdfefe', text: '#1a2428', textMuted: '#52626b',
    border: '#cfdadd', accent: '#256b82', accentSoft: '#dbe9ef', number: '#123c4e',
    notice: '#7d5b26', noticeSoft: '#f2ecdd',
  },
  'C 食卓の琥珀': {
    background: '#faf3e9', surface: '#fffdf8', text: '#2a2320', textMuted: '#655a50',
    border: '#e4dac9', accent: '#9a5029', accentSoft: '#f4e2d1', number: '#4f3018',
    notice: '#78481c', noticeSoft: '#f7e9d2',
  },
};

const checks = [
  ['本文 text', 'text', 'background', 4.5], ['本文 text', 'text', 'surface', 4.5],
  ['補助 textMuted', 'textMuted', 'background', 4.5], ['補助 textMuted', 'textMuted', 'surface', 4.5],
  ['補助 textMuted', 'textMuted', 'accentSoft', 4.5],
  ['数値 number', 'number', 'background', 4.5], ['数値 number', 'number', 'surface', 4.5],
  ['数値 number', 'number', 'accentSoft', 4.5],
  ['主色 accent(面として)', 'accent', 'background', 3], ['主色 accent(面として)', 'accent', 'surface', 3],
  ['主ボタンラベル surface', 'surface', 'accent', 4.5], ['主ボタンラベル background', 'background', 'accent', 4.5],
  ['注意 notice', 'notice', 'noticeSoft', 4.5], ['注意 notice', 'notice', 'background', 4.5],
  ['注意の地に本文', 'text', 'noticeSoft', 4.5],
  ['淡い強調に本文', 'text', 'accentSoft', 4.5],
  ['枠線 border(非文字)', 'border', 'background', 1.25],
  ['淡い強調の面差', 'accentSoft', 'background', 1.12],
];

let worst = Infinity;
for (const [name, p] of Object.entries(palettes)) {
  console.log(`\n## ${name}`);
  for (const [label, fg, bg, min] of checks) {
    const r = c(p[fg], p[bg]);
    worst = Math.min(worst, r - min);
    console.log(`${r >= min ? 'PASS' : 'FAIL'} ${label.padEnd(22)} ${p[fg]} on ${p[bg]}  ${r.toFixed(2)}:1  (>=${min})`);
  }
}
console.log('\n最小余裕:', worst.toFixed(2), worst >= 0 ? '全項目が基準を満たす' : '基準未満あり');
