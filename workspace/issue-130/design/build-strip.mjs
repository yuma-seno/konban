import { C, T, render } from './kit.mjs';
import { SCENES, frame, CARD } from './mascot.mjs';
const id = process.argv[2] ?? 'flip';
const N = Number(process.argv[3] ?? 14);
const s = SCENES.find((x) => x.id === id);
const FW = 100, FH = 69, GAP = 4, COLS = 7;
const rows = Math.ceil(N / COLS);
const W = 24 + COLS * (FW + GAP), H = 60 + rows * (FH + 26);
let body = '';
for (let i = 0; i < N; i++) {
  const t = (i + 0.5) / N;
  const col = i % COLS, row = Math.floor(i / COLS);
  const x = 24 + col * (FW + GAP), y = 40 + row * (FH + 26);
  body += `<g transform="translate(${x} ${y})"><g transform="scale(${FW / 320})">${frame(s, t, { ground: CARD })}</g></g>`;
  body += T(x, y + FH + 13, t.toFixed(2), { s: 8, f: C.faint });
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.board}"/>${T(24, 26, `${s.no} ${s.title} — ${N}コマ`, { s: 13, w: 600 })}${body}</svg>`;
render(svg, `strip-${id}`, W);
