import { C, T, TL, R, CIRC, P, LINE, icon, card, pill, chip, toggle, bar, ring, mealArt, phone, render } from './kit.mjs';
import { savedPlans } from './scr-saved.mjs';

const BG = '#EDEAE0';

/* ---------- 09 保存した献立 + データの持ち方 ---------- */
function dataPanel() {
  const x = 440;
  const w = 390;
  return [
    T(x, 190, 'データの持ち方', { s: 16, w: 600 }),
    TL(x, 216, ['Google アカウントで続けると、データはあなたの', 'ドライブのアプリ専用フォルダに1つだけ入ります。'], {
      s: 10,
      lh: 17,
      f: C.muted,
    }),
    // Google アカウント
    R(x, 256, w, 84, { rx: 16, f: C.surface, st: C.border }),
    T(x + 18, 292, 'G', { s: 22, w: 700, f: '#4285F4' }),
    T(x + 50, 284, 'Google アカウント', { s: 12.5, w: 600 }),
    T(x + 50, 306, 'せの@gmail.com', { s: 9.5, f: C.muted }),
    T(x + 50, 324, 'このアカウントで続ける', { s: 9, f: C.accent }),
    // 矢印
    LINE(x + 40, 344, x + 40, 376, { st: '#A7AFA9', sw: 1.4 }),
    P(`M${x + 40} 380 l-4 -7 h8 z`, { f: '#A7AFA9' }),
    T(x + 54, 364, 'drive.appdata スコープ', { s: 9, f: C.muted }),
    // Google ドライブ
    R(x, 384, w, 158, { rx: 16, f: C.accentSoft, st: C.accentLine }),
    T(x + 16, 412, 'Google ドライブ', { s: 10.5, w: 600, f: C.accent }),
    T(x + 16, 440, 'アプリ専用フォルダ', { s: 15, w: 600, f: C.number }),
    chip(x + 16, 456, '家族のプロフィール', { s: 9, h: 22, w: 116, f: C.surface, fg: C.accent }),
    chip(x + 138, 456, '保存した献立', { s: 9, h: 22, w: 92, f: C.surface, fg: C.accent }),
    chip(x + 16, 486, '買い物', { s: 9, h: 22, w: 52, f: C.surface, fg: C.accent }),
    chip(x + 74, 486, 'パントリー', { s: 9, h: 22, w: 70, f: C.surface, fg: C.accent }),
    chip(x + 150, 486, 'からだのこと', { s: 9, h: 22, w: 88, f: C.surface, fg: C.accent }),
    T(x + 16, 528, '1つのファイル。ほかのアプリからは見えません。', { s: 9, f: C.muted }),
    // 矢印
    LINE(x + 40, 546, x + 40, 578, { st: '#A7AFA9', sw: 1.4 }),
    P(`M${x + 40} 582 l-4 -7 h8 z`, { f: '#A7AFA9' }),
    T(x + 54, 566, '変更のたびに上書き', { s: 9, f: C.muted }),
    // リアルタイム
    R(x, 586, w, 100, { rx: 16, f: C.surface, st: C.border }),
    T(x + 16, 616, '保存という操作はありません', { s: 12.5, w: 600 }),
    T(x + 16, 640, '献立を変えた瞬間に、1ファイルを書きます。', { s: 9.5, f: C.text }),
    T(x + 16, 658, 'オフラインのときは端末に書き、つながったら送ります。', { s: 9, f: C.muted }),
    T(x + 16, 674, '端末を変えても、同じアカウントで続けるだけ。', { s: 9, f: C.accent }),
    // ルール
    R(x, 700, w, 196, { rx: 16, f: C.noticeSoft }),
    T(x + 16, 730, 'ユーザーごとの行を持つDBは作りません', { s: 12.5, w: 600, f: C.notice }),
    T(x + 16, 758, '・アカウント = Google アカウント1つ + 1ファイル', { s: 9.5, f: C.notice }),
    T(x + 16, 782, '・家族は、1ファイルの中の項目', { s: 9.5, f: C.notice }),
    T(x + 16, 806, '・削除は、ファイルごと消す', { s: 9.5, f: C.notice }),
    T(x + 16, 830, '・復元の操作はない（同じアカウントで続ける）', { s: 9.5, f: C.notice }),
    T(x + 16, 862, 'パスワードも、バックアップという概念も持ちません。', { s: 9, f: C.muted }),
    T(x, 930, '※ 保存先は Google ドライブの appDataFolder。要求するのは drive.appdata だけ。', { s: 8.5, f: C.faint }),
  ].join('');
}

{
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="1046" viewBox="0 0 860 1046">
<rect width="860" height="1046" fill="${BG}"/>
${T(30, 40, '09 / 10', { s: 11, w: 600, f: C.faint, ls: 1 })}
${T(30, 68, '保存した献立 ・ データの持ち方', { s: 22, w: 600 })}
${T(30, 92, 'データは Google ドライブのアプリ専用フォルダに1つ。バックアップではなく、そのまま保存。', { s: 11.5, f: C.muted })}
${phone({ x: 30, y: 150, label: '⑮ 保存した献立', sub: '前の献立も、買い物のチェックも残る。', body: savedPlans(), id: 's' })}
${dataPanel()}
</svg>`;
  render(svg, '09-saved-data', 860);
}

/* ---------- 01 画面フロー ---------- */
const LANE = [120, 330, 540, 750];
const BOXW = 172;
const BOXH = 64;

function flowBox(cx, y, num, title, sub, kind = 'plain') {
  const x = cx - BOXW / 2;
  const core = kind === 'core';
  const neu = kind === 'new';
  const fill = core ? C.accent : neu ? C.accentSoft : C.surface;
  const stroke = core ? C.accent : neu ? C.accentLine : C.border;
  const fg = core ? C.surface : C.text;
  const subFg = core ? C.surface : C.muted;
  return (
    R(x, y, BOXW, BOXH, { rx: 14, f: fill, st: stroke, sw: neu ? 1.4 : 1 }) +
    CIRC(x + 22, y + 21, 10, { f: core ? '#FFFFFF33' : '#FFFFFF99' }) +
    T(x + 22, y + 24.5, String(num), { s: 9.5, w: 600, f: core ? C.surface : C.text, a: 'middle' }) +
    T(x + 40, y + 26, title, { s: 12, w: 600, f: fg }) +
    T(x + 16, y + 48, sub, { s: 9, f: subFg, op: core ? 0.8 : 1 })
  );
}

function arrow(d, dashed = false) {
  return `<path d="${d}" fill="none" stroke="#A7AFA9" stroke-width="1.4"${dashed ? ' stroke-dasharray="4 4"' : ''} marker-end="url(#ar)"/>`;
}
function tag(x, y, s) {
  return T(x, y, s, { s: 8.5, f: C.faint });
}

{
  const boxes = [
    flowBox(LANE[0], 160, 1, 'ようこそ', 'Googleで続ける', 'new'),
    flowBox(LANE[0], 252, 2, 'はじめの設定', 'からだのこと', 'new'),
    flowBox(LANE[1], 160, 8, '栄養', '今日 / 今週 / 今月', 'new'),
    flowBox(LANE[1], 344, 4, '今日', '残りと3食', 'core'),
    flowBox(LANE[1], 436, 5, '月間カレンダー', '長押しで範囲', 'new'),
    flowBox(LANE[1], 528, 6, '1日詳細', '記録の結果', 'new'),
    flowBox(LANE[1], 620, 7, '申告', '違う / 追加', 'new'),
    flowBox(LANE[2], 344, 10, '買い物リスト', '売り場ごと・切れそう', 'new'),
    flowBox(LANE[2], 436, 11, '範囲を選ぶ', '長押しで伸ばす', 'new'),
    flowBox(LANE[2], 528, 12, '家にあるもの', '残量は推定', 'new'),
    flowBox(LANE[3], 160, 13, 'プロフィール', '家族・好み', 'new'),
    flowBox(LANE[3], 252, 14, 'からだのこと', '目安を直す', 'new'),
    flowBox(LANE[3], 344, 3, '設定・アカウント', 'Google・削除', 'new'),
    flowBox(LANE[3], 436, 15, '保存した献立', '履歴から開く', 'new'),
  ].join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="920" viewBox="0 0 860 920">
<defs><marker id="ar" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7z" fill="#A7AFA9"/></marker></defs>
<rect width="860" height="920" fill="${BG}"/>
${T(30, 40, '01 / 10', { s: 11, w: 600, f: C.faint, ls: 1 })}
${T(30, 68, '画面フロー', { s: 22, w: 600 })}
${T(30, 92, '入口は「今日」。申告は2経路だけ、買い物の範囲はカレンダーの長押しで選ぶ。', { s: 11.5, f: C.muted })}
${['はじめる', '毎日', '買い物', '人・設定'].map((l, i) => T(LANE[i], 132, l, { s: 10.5, w: 600, f: C.faint, a: 'middle', ls: 1 })).join('')}
${arrow(`M${LANE[0]} 224 V250`)}
${arrow(`M${LANE[0] + 86} 284 H224 V376 H${LANE[1] - 86}`)}
${arrow(`M${LANE[1]} 344 V226`)}
${arrow(`M${LANE[1]} 408 V434`)}
${arrow(`M${LANE[1]} 500 V526`)}
${arrow(`M${LANE[1]} 592 V618`)}
${arrow(`M${LANE[1] + 86} 652 H${LANE[1] + 100} V560 H${LANE[1] + 86}`, true)}
${arrow(`M${LANE[1] + 86} 468 H${LANE[2] - 86}`)}
${arrow(`M${LANE[2]} 408 V434`)}
${arrow(`M${LANE[2]} 500 V526`)}
${arrow(`M${LANE[1] + 70} 344 V300 H500 V192 H660`)}
${arrow(`M${LANE[3]} 342 V318`)}
${boxes}
${tag(LANE[1] + 12, 452, '長押し')}
${tag(508, 210, 'アバター')}
${tag(664, 522, 'カレンダーの見出しから')}
${R(30, 800, 14, 14, { rx: 4, f: C.accentSoft, st: C.accentLine })}
${T(52, 812, '今回の設計（新規・再設計）', { s: 10, f: C.muted })}
${R(230, 800, 14, 14, { rx: 4, f: C.surface, st: C.border })}
${T(252, 812, '既存の画面を再設計', { s: 10, f: C.muted })}
${R(420, 800, 14, 14, { rx: 4, f: C.accent })}
${T(442, 812, 'いまの中心（今日）', { s: 10, f: C.muted })}
${T(30, 856, '下タブ（今日 / 献立 / 買い物 / 設定）は、どの画面からでも1タップ。', { s: 10, f: C.muted })}
${T(30, 876, '申告・範囲選択は、画面を積まずにシートで閉じる。', { s: 10, f: C.muted })}
${T(30, 896, '申告は「献立と違う」「追加で食べた」の2つだけ。記録は未来の日だけを組み直す。', { s: 10, f: C.muted })}
</svg>`;
  render(svg, '01-flow', 860);
}

/* ---------- 10 デザインシステム ---------- */
{
  const pal = [
    ['紙', '#F3F1E9', C.border],
    ['面', '#FBFAF4', C.border],
    ['深緑', '#2E6B5C', null],
    ['淡緑', '#D9E4DB', null],
    ['数値', '#16453C', null],
    ['琥珀', '#835422', null],
    ['琥珀の地', '#F5EAD7', null],
    ['月', '#E2A35C', null],
  ];
  const swatches = pal
    .map(([name, hex, st], i) => {
      const x = 30 + (i % 4) * 205;
      const y = 140 + Math.floor(i / 4) * 78;
      return (
        R(x, y, 56, 56, { rx: 14, f: hex, st: st ?? 'none', sw: st ? 1 : 0 }) +
        T(x + 68, y + 24, name, { s: 11, w: 600 }) +
        T(x + 68, y + 42, hex, { s: 9.5, f: C.muted })
      );
    })
    .join('');

  const type = [
    ['1,780 kcal', 28, 700, C.number, 'display 28 / 700'],
    ['今日の献立', 22, 600, C.text, 'heading 22 / 600'],
    ['12月12日(金)', 17, 600, C.text, 'title 17 / 600'],
    ['記録はいりません。', 14, 400, C.text, 'body 14 / 400'],
    ['目安 1,900 kcal', 11, 400, C.muted, 'caption 11 / 400'],
  ];
  let typeOut = '';
  type.forEach(([sample, size, weight, color, label], i) => {
    const y = 344 + i * 40;
    typeOut += T(30, y, sample, { s: size, w: weight, f: color }) + T(300, y, label, { s: 8.5, f: C.faint });
  });

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="1046" viewBox="0 0 860 1046">
<rect width="860" height="1046" fill="${BG}"/>
${T(30, 40, '10 / 10', { s: 11, w: 600, f: C.faint, ls: 1 })}
${T(30, 68, 'デザインシステム', { s: 22, w: 600 })}
${T(30, 92, 'テーマA「宵の食卓」を継承。赤・点数・連続記録は使わない。', { s: 11.5, f: C.muted })}
${T(30, 122, '色', { s: 11, w: 600, f: C.muted })}
${swatches}
${T(30, 322, '文字', { s: 11, w: 600, f: C.muted })}
${typeOut}
${T(560, 322, 'マーク', { s: 11, w: 600, f: C.muted })}
${CIRC(590, 380, 26, { f: C.amber })}
${P('M562 392H618A28 28 0 0 1 562 392Z', { f: C.accent })}
${CIRC(674, 392, 13, { f: C.amber })}
${P('M660 398H688A14 14 0 0 1 660 398Z', { f: C.accent })}
${CIRC(736, 398, 6.5, { f: C.amber })}
${P('M729 401.5H743A7 7 0 0 1 729 401.5Z', { f: C.accent })}
${T(560, 440, '48 / 24 / 12 px', { s: 9, f: C.faint })}
${T(560, 458, '椀と月。24px でも潰れない。', { s: 9, f: C.muted })}
${T(30, 600, '部品', { s: 11, w: 600, f: C.muted })}
${R(30, 620, 160, 46, { rx: 15, f: C.accent })}
${T(110, 648, 'この内容で保存', { s: 11.5, w: 600, f: C.surface, a: 'middle' })}
${R(204, 620, 92, 46, { rx: 15, f: C.accentSoft })}
${T(250, 648, '変更', { s: 11.5, w: 600, f: C.accent, a: 'middle' })}
${T(316, 648, 'あとで', { s: 11.5, f: C.muted })}
${T(30, 684, '選択', { s: 9, f: C.faint })}
${chip(30, 700, 'ふつう', { s: 10.5, h: 28, f: C.accent, fg: C.surface })}
${chip(82, 700, '低い', { s: 10.5, h: 28 })}
${chip(130, 700, '高い', { s: 10.5, h: 28 })}
${T(186, 684, 'トグル', { s: 9, f: C.faint })}
${toggle(186, 700, true)}
${toggle(240, 700, false)}
${T(300, 684, 'リングと帯', { s: 9, f: C.faint })}
${ring(330, 716, 22, 0.94, { sw: 6 })}
${T(330, 721, '94%', { s: 9.5, w: 600, f: C.number, a: 'middle' })}
${bar(374, 706, 140, 0.87, { h: 6 })}
${T(374, 726, 'P 96 / 110 g', { s: 9, f: C.muted })}
${bar(374, 736, 140, 0.5, { h: 6, color: C.accentSoft })}
${T(374, 756, 'あと 120 kcal', { s: 9, f: C.muted })}
${T(30, 800, '料理は抽象の皿で表す（写真は使わない）', { s: 9, f: C.faint })}
${mealArt('breakfast', 30, 810, 44)}
${mealArt('lunch', 82, 810, 44)}
${mealArt('dinner', 134, 810, 44)}
${mealArt('snack', 186, 810, 44)}
${['今日', '献立', '買い物', '設定'].map((l, i) => icon(['home', 'calendar', 'bag', 'person'][i], 260 + i * 46, 818, 22, { f: C.muted, sw: 1.8 }) + T(271 + i * 46, 860, l, { s: 8.5, f: C.faint, a: 'middle' })).join('')}
${R(30, 890, 800, 120, { rx: 16, f: C.surface, st: C.border })}
${T(46, 918, 'ルール', { s: 11, w: 600, f: C.muted })}
${T(46, 944, '赤・点数・連続記録は使わない ／ 数値は number 色だけ ／ 目安は「食事摂取基準 2025」', { s: 9.5, f: C.text })}
${T(46, 966, '角丸は 16 / 12 / full ／ 余白は 4 の倍数 ／ 警告は琥珀で、失敗の赤にしない', { s: 9.5, f: C.text })}
${T(46, 988, '数字は大きく、説明は小さく。1画面に主ボタンは1つ。', { s: 9.5, f: C.text })}
</svg>`;
  render(svg, '10-system', 860);
}
