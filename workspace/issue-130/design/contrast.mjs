const pairs = [
  ['本文 text / 紙', '#1F2A26', '#F3F1E9'],
  ['補助 muted / 紙', '#55625B', '#F3F1E9'],
  ['微小 faint / 紙', '#66726B', '#F3F1E9'],
  ['深緑 accent / 面', '#2E6B5C', '#FBFAF4'],
  ['面 / 深緑', '#FBFAF4', '#2E6B5C'],
  ['琥珀 notice / 琥珀の地', '#835422', '#F5EAD7'],
  ['深緑 accent / 淡緑', '#2E6B5C', '#D9E4DB'],
  ['数値 number / 紙', '#16453C', '#F3F1E9'],
  ['微小 faint / 面', '#66726B', '#FBFAF4'],
];
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const L = (hex) => { const n = parseInt(hex.slice(1), 16); return 0.2126*lin((n>>16)&255)+0.7152*lin((n>>8)&255)+0.0722*lin(n&255); };
for (const [name, fg, bg] of pairs) {
  const a = L(fg), b = L(bg);
  const r = (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
  console.log(name, r.toFixed(2));
}
