import { writeFileSync } from 'node:fs';
import { C, T, render } from './kit.mjs';
import { SCENES, frame, animated, sceneById, frameFit, animFit, CARD } from './mascot.mjs';

const mode = process.argv[2] ?? 'all';
const r2 = (n) => Math.round(n * 100) / 100;

function sheet() {
  const FW = 160, FH = 110, GAP = 8, LEFT = 172, TOP = 116;
  const W = LEFT + 4 * FW + 3 * GAP + 24;
  const rowH = FH + 44;
  const H = TOP + SCENES.length * rowH + 16;
  const times = [0.08, 0.3, 0.55, 0.8];
  let body = '';
  SCENES.forEach((s, i) => {
    const y = TOP + i * rowH;
    body += T(24, y + 14, `${s.no} ${s.title}`, { s: 11, w: 600 });
    body += T(24, y + 32, `${s.dur}s`, { s: 9, f: C.faint });
    times.forEach((t, j) => {
      const x = LEFT + j * (FW + GAP);
      body += `<g transform="translate(${x} ${y})"><g transform="scale(${r2(FW / 320)})">${frame(s, t, { ground: CARD })}</g></g>`;
      body += T(x + 4, y + FH + 12, `t=${t}`, { s: 8, f: C.faint });
    });
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.board}"/>${T(24, 44, 'マスコットの動き — コマ確認', { s: 18, w: 600 })}${T(24, 66, '10種 × 4コマ。同じキーフレームのモデルから、静止画と動くSVGの両方を出しています。', { s: 10.5, f: C.muted })}${body}</svg>`;
  render(svg, 'anim-sheet', W);
}

function standalone() {
  for (const s of SCENES) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220"><rect width="320" height="220" rx="26" fill="${CARD}"/>${animated(s)}</svg>`;
    writeFileSync(`out/mascot-${s.no}-${s.id}.svg`, svg);
    console.log(`mascot-${s.no}-${s.id}.svg ${(svg.length / 1024).toFixed(1)}kb`);
  }
}

function showcase() {
  const CELL = 390, SW = 320, SH = 220, GAP = 22, LEFT = 24, TOP = 136;
  const W = LEFT * 2 + CELL * 2 + GAP;
  const rowH = SH + 66;
  const H = TOP + 5 * rowH + 20;
  let body = '';
  SCENES.forEach((s, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = LEFT + col * (CELL + GAP), y = TOP + row * rowH;
    body += `<rect x="${x}" y="${y}" width="${SW}" height="${SH}" rx="26" fill="${CARD}"/>`;
    body += `<g transform="translate(${x} ${y})">${animated(s)}</g>`;
    body += T(x, y + SH + 26, `${s.no}  ${s.title}`, { s: 12.5, w: 600 });
    body += T(x, y + SH + 46, s.note, { s: 10.5, f: C.muted });
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.board}"/>${T(24, 46, 'マスコット「つきのこ」 — 10の動き', { s: 20, w: 600 })}${T(24, 72, 'ホームのトップカードの中身は、このアニメーションだけです。文字は置いていません。', { s: 11, f: C.muted })}${T(24, 92, 'このファイルをブラウザで開くと、10枚が同時に動きます。お椀と色は実装済みの assets/icon.png のままです。', { s: 11, f: C.muted })}${T(24, 112, '1枚ずつは mascot-01-peek.svg 〜 mascot-10-rest.svg に分けてあり、同じフォルダに置いています。', { s: 11, f: C.faint })}${body}</svg>`;
  render(svg, '12-mascot-anim', W);
}

function homecard() {
  const s = sceneById('laugh');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="342" height="196" viewBox="0 0 342 196"><rect width="342" height="196" rx="22" fill="${C.accent}"/>${animFit(s, 0, 0, 342, 196)}</svg>`;
  writeFileSync('out/03-home-card-anim.svg', svg);
  // 静止画（03 のボードに置くコマ）
  const png = `<svg xmlns="http://www.w3.org/2000/svg" width="342" height="196" viewBox="0 0 342 196"><rect width="342" height="196" rx="22" fill="${C.accent}"/>${frameFit(s, 0.22, 0, 0, 342, 196)}</svg>`;
  writeFileSync('out/03-home-card-frame.svg', png);
  console.log('03-home-card-anim.svg / frame');
}

export function validate(svg, name) {
  const bad = [];
  const re = /<animate(?:Transform)?\b[^>]*>/g;
  let m;
  while ((m = re.exec(svg))) {
    const tag = m[0];
    const val = /values="([^"]*)"/.exec(tag);
    const kt = /keyTimes="([^"]*)"/.exec(tag);
    if (!val || !kt) continue;
    const nv = val[1].split(';').length;
    const nt = kt[1].split(';').length;
    if (nv !== nt) { bad.push(`values=${nv} keyTimes=${nt} :: ${tag.slice(0, 60)}`); continue; }
    const t = kt[1].split(';').map(Number);
    if (t[0] !== 0) bad.push(`start!=0 :: ${tag.slice(0, 50)}`);
    if (Math.abs(t[t.length - 1] - 1) > 1e-9) bad.push(`end!=1 :: ${tag.slice(0, 50)}`);
    for (let i = 1; i < t.length; i++) if (t[i] < t[i - 1]) bad.push(`not ascending :: ${tag.slice(0, 50)}`);
    const ks = /keySplines="([^"]*)"/.exec(tag);
    if (ks && ks[1].split(';').length !== nv - 1) bad.push(`keySplines mismatch :: ${tag.slice(0, 50)}`);
  }
  console.log(`${name}: ${bad.length === 0 ? 'SMIL ok' : bad.length + ' problems'}`);
  bad.forEach((b) => console.log('  ' + b));
  return bad.length;
}

function check() {
  let n = 0;
  for (const s of SCENES) {
    n += validate(`<svg xmlns="http://www.w3.org/2000/svg">${animated(s)}</svg>`, s.id) ? 1 : 0;
  }
  console.log(n === 0 ? '10/10 ok' : `${n} scenes have problems`);
}

if (mode === 'sheet') sheet();
if (mode === 'check') check();
if (mode === 'all' || mode === 'publish') { sheet(); standalone(); showcase(); homecard(); }
