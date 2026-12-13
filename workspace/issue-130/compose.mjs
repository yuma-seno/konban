/**
 * store-assets の App Store スクリーンショットを、指定のキャンバス寸法で組み直す。
 *
 * 1290x2796(6.7インチ)で組んだ確定版(#152)の寸法を W/1290, H/2796 で比例させ、
 * 画面の撮影(captures/*.png、780x1688 = 390x844 の 2x)だけは縦横比を変えずに載せる。
 * 撮影の縦横比 1688/780 と枠の縦横比は一致するので、引き伸ばしは 0。
 *
 *   node compose.mjs [outDir]
 *
 * で 2 寸法 x 4 画面の SVG を書き、headless chromium で同じ寸法の PNG を作る。
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const outDir = path.resolve(process.argv[2] ?? '/tmp/store');
const capDir = '/tmp/atomaton-workspace/captures';
const fontDir = '/tmp/screen-fonts';

const BASE = { w: 1290, h: 2796 };

/** 1290x2796 の確定版で使われている値。すべてこの座標系で書いてある。 */
const RECIPE = {
  bg: '#1F4D42',
  ink: '#F3F1E9',
  accent: '#E2B271',
  sub: '#D7E6DC',
  bezel: '#0F231D',
  notch: '#050C09',
  status: '#26302B',
  marginX: 129,
  title1: 218,
  title2: 325,
  titleSize: 85,
  ruleY: 373,
  ruleW: 80,
  ruleH: 7,
  subY: 451,
  subSize: 36,
  shadow: { dy: 17, dev: 23 },
  bezelX: 190,
  bezelY: 552,
  bezelW: 910,
  bezelR: 131,
  screenX: 207,
  screenY: 569,
  screenW: 876,
  screenR: 114,
  statusH: 110,
  bottomH: 76,
  statusText: { x: 269.9, y: 646, size: 38.2, weight: 600 },
  battery: { x: 975.2, y: 613.8, w: 44.9, h: 24.7, r: 6.7 },
  batteryFill: { x: 980.8, y: 619.5, w: 22.5, h: 13.5, r: 3.4 },
  batteryCap: { x: 1018.4, y: 621.7, w: 3.4, h: 9, r: 1.7 },
  bars: [
    { x: 912.3, y: 629.6, w: 5.6, h: 9 },
    { x: 921.7, y: 624, w: 5.6, h: 14.6 },
    { x: 931.2, y: 618.3, w: 5.6, h: 20.2 },
    { x: 940.6, y: 613.8, w: 5.6, h: 24.7 },
  ],
  homeBar: { x: 495.6, y: 2621.8, w: 298.7, h: 11.2, r: 5.6 },
  notchRect: { x: 504.6, y: 593.7, w: 280.8, h: 78.6, r: 39.3 },
  bottomBarY: 2575,
};

/** 4 画面。文言と画面の色は #152 の確定版から動かさない。 */
const SCREENS = [
  {
    key: 'home',
    file: '1-home',
    title: ['1か月ぶんの献立を、', '先に組みます。'],
    sub: '今日は何を作るか、考えなくて大丈夫です。',
    underlay: '#FBFAF4',
    screen: '#F3F1E9',
    bottom: '#FBFAF4',
    source: 'npm run screens (?panel=today)',
  },
  {
    key: 'shopping',
    file: '2-shopping',
    title: ['買い物リストは、', '3日分ずつ出します。'],
    sub: '調味料と、家にあるものは、リストから外れています。',
    underlay: '#FBFAF4',
    screen: '#F3F1E9',
    bottom: '#FBFAF4',
    source: 'npm run screenshots:shopping (?screen=shopping-tabs)',
  },
  {
    key: 'nutrition',
    file: '3-nutrition',
    title: ['今日の栄養は、', 'ひと目でわかります。'],
    sub: 'ビタミンとミネラルまで、同じ画面で見られます。',
    underlay: '#FBFAF4',
    screen: '#F3F1E9',
    bottom: '#FBFAF4',
    source: 'npm run screenshots (?screen=today)',
  },
  {
    key: 'declare',
    file: '4-declare',
    title: ['外食した日も、', 'だいたいで大丈夫です。'],
    sub: '食べたものを申告すると、残りの日程を組み直します。',
    underlay: '#FBFAF4',
    screen: '#A2A59E',
    bottom: '#FBFAF4',
    source: 'npm run screens (?panel=sheet)',
  },
];

const SIZES = [
  { tag: '61', width: 1179, height: 2556, inch: '6.1インチ' },
  { tag: '63', width: 1206, height: 2622, inch: '6.3インチ' },
];

const n = (v) => {
  const s = v.toFixed(2);
  return s.replace(/\.?0+$/, '');
};

function pngSize(file) {
  const b = readFileSync(file);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

function compose(size, screen) {
  const { width: W, height: H } = size;
  const sx = W / BASE.w;
  const sy = H / BASE.h;
  const B = RECIPE;
  const capPath = path.join(capDir, `${screen.key}.png`);
  const cap = pngSize(capPath);
  const b64 = readFileSync(capPath).toString('base64');

  const screenX = B.screenX * sx;
  const screenY = B.screenY * sy;
  const screenW = B.screenW * sx;
  const statusH = B.statusH * sx;
  const bottomH = B.bottomH * sx;
  // 撮影の縦横比をそのまま使う(ここだけは W/H の比で歪ませない)。
  const capH = Math.round((screenW * cap.height) / cap.width);
  const capY = screenY + statusH;
  const bottomY = capY + capH;
  const screenH = statusH + capH + bottomH;
  const bezelX = screenX - 17 * sx;
  const bezelY = screenY - 17 * sx;
  const bezelW = screenW + 34 * sx;
  const bezelH = screenH + 34 * sx;
  const bezelBottom = bezelY + bezelH;

  const glyph = (y) => screenY + (y - B.screenY) * sx;
  const g = (base) => ({
    x: base.x * sx,
    y: glyph(base.y),
    w: base.w * sx,
    h: base.h * sx,
    r: base.r * sx,
  });
  const battery = g(B.battery);
  const batteryFill = g(B.batteryFill);
  const batteryCap = g(B.batteryCap);
  const homeBar = {
    x: B.homeBar.x * sx,
    y: bottomY + (B.homeBar.y - B.bottomBarY) * sx,
    w: B.homeBar.w * sx,
    h: B.homeBar.h * sx,
    r: B.homeBar.r * sx,
  };
  const notch = g(B.notchRect);

  const text = (x, y, size, weight, fill, body, extra = '') =>
    `<text x="${n(x)}" y="${n(y)}" font-family="Noto Sans JP" font-size="${n(size)}" font-weight="${weight}" fill="${fill}"${extra}>${body}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <!-- 店頭スクリーンショット ${W}x${H}(${size.inch}) / ${screen.file}。
       組み方は #152 の確定版(1290x2796)を W/1290・H/2796 で比例させたもの。
       画面は実装描画の撮影(${screen.source})で、${cap.width}x${cap.height} を
       ${n(screenW)}x${n(capH)} に置く(縦横比は撮影のまま。引き伸ばしなし)。
       枠・見出し・副文・ステータスバーは当方が組んだもの。色はテーマA「宵の食卓」。 -->
  <rect width="${W}" height="${H}" fill="${B.bg}"/>
  ${text(B.marginX * sx, B.title1 * sy, B.titleSize * sx, 700, B.ink, screen.title[0])}
  ${text(B.marginX * sx, B.title2 * sy, B.titleSize * sx, 700, B.ink, screen.title[1])}
  <rect x="${n(B.marginX * sx)}" y="${n(B.ruleY * sy)}" width="${n(B.ruleW * sx)}" height="${n(B.ruleH * sx)}" rx="${n((B.ruleH / 2) * sx)}" fill="${B.accent}"/>
  ${text(B.marginX * sx, B.subY * sy, B.subSize * sx, 500, B.sub, screen.sub)}
  <filter id="sh" x="-25%" y="-15%" width="150%" height="130%"><feDropShadow dx="0" dy="${n(B.shadow.dy * sx)}" stdDeviation="${n(B.shadow.dev * sx)}" flood-color="#08170F" flood-opacity="0.42"/></filter>
  <rect x="${n(screenX)}" y="${n(screenY)}" width="${n(screenW)}" height="${n(screenH)}" rx="${n(B.screenR * sx)}" fill="${screen.underlay}" filter="url(#sh)"/>
  <rect x="${n(bezelX)}" y="${n(bezelY)}" width="${n(bezelW)}" height="${n(bezelH)}" rx="${n(B.bezelR * sx)}" fill="${B.bezel}"/>
  <rect x="${n(screenX)}" y="${n(screenY)}" width="${n(screenW)}" height="${n(screenH)}" rx="${n(B.screenR * sx)}" fill="${screen.screen}"/>
  <clipPath id="clip"><rect x="${n(screenX)}" y="${n(screenY)}" width="${n(screenW)}" height="${n(screenH)}" rx="${n(B.screenR * sx)}"/></clipPath>
  <g clip-path="url(#clip)">
    <image href="data:image/png;base64,${b64}" x="${n(screenX)}" y="${n(capY)}" width="${n(screenW)}" height="${n(capH)}" preserveAspectRatio="none"/>
    <rect x="${n(screenX)}" y="${n(screenY)}" width="${n(screenW)}" height="${n(statusH)}" fill="${screen.screen}"/>
    ${text(B.statusText.x * sx, glyph(B.statusText.y), B.statusText.size * sx, B.statusText.weight, B.status, '21:40')}
    <rect x="${n(battery.x)}" y="${n(battery.y)}" width="${n(battery.w)}" height="${n(battery.h)}" rx="${n(battery.r)}" fill="none" stroke="${B.status}" stroke-width="${n(2.9 * sx)}"/>
    <rect x="${n(batteryFill.x)}" y="${n(batteryFill.y)}" width="${n(batteryFill.w)}" height="${n(batteryFill.h)}" rx="${n(batteryFill.r)}" fill="${B.status}"/>
    <rect x="${n(batteryCap.x)}" y="${n(batteryCap.y)}" width="${n(batteryCap.w)}" height="${n(batteryCap.h)}" rx="${n(batteryCap.r)}" fill="${B.status}"/>
${B.bars
  .map((bar) => {
    const r = g(bar);
    return `    <rect x="${n(r.x)}" y="${n(r.y)}" width="${n(r.w)}" height="${n(r.h)}" rx="${n(1.8 * sx)}" fill="${B.status}"/>`;
  })
  .join('\n')}
    <rect x="${n(screenX)}" y="${n(bottomY)}" width="${n(screenW)}" height="${n(bottomH)}" fill="${screen.bottom}"/>
    <rect x="${n(homeBar.x)}" y="${n(homeBar.y)}" width="${n(homeBar.w)}" height="${n(homeBar.h)}" rx="${n(homeBar.r)}" fill="${B.status}" opacity="0.55"/>
  </g>
  <rect x="${n(notch.x)}" y="${n(notch.y)}" width="${n(notch.w)}" height="${n(notch.h)}" rx="${n(notch.r)}" fill="${B.notch}"/>
</svg>
`;
}

function harness(svg, width, height) {
  const faces = [
    ['400', 'NotoSansJP-Regular.ttf'],
    ['500', 'NotoSansJP-Medium.ttf'],
    ['600', 'NotoSansJP-SemiBold.ttf'],
    ['700', 'NotoSansJP-Bold.ttf'],
  ]
    .map(
      ([weight, file]) =>
        `@font-face { font-family: 'Noto Sans JP'; font-weight: ${weight}; src: url('file://${fontDir}/${file}') format('truetype'); }`,
    )
    .join('\n      ');
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<style>
  html, body { margin: 0; padding: 0; background: #ffffff; }
  svg { display: block; }
  ${faces}
</style></head>
<body>${svg}</body></html>`;
}

mkdirSync(outDir, { recursive: true });
const made = [];
for (const size of SIZES) {
  for (const screen of SCREENS) {
    const name = `appstore-${size.tag}-${screen.file}`;
    const svg = compose(size, screen);
    const svgPath = path.join(outDir, `${name}.svg`);
    writeFileSync(svgPath, svg);
    const htmlPath = path.join(outDir, `${name}.html`);
    writeFileSync(htmlPath, harness(svg, size.width, size.height));
    const pngPath = path.join(outDir, `${name}.png`);
    execFileSync(
      'chromium',
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        '--allow-file-access-from-files',
        '--force-device-scale-factor=1',
        '--virtual-time-budget=3000',
        `--window-size=${size.width},${size.height}`,
        `--screenshot=${pngPath}`,
        `file://${htmlPath}`,
      ],
      { stdio: 'ignore', timeout: 180_000 },
    );
    const got = pngSize(pngPath);
    made.push({ name, width: got.width, height: got.height, want: `${size.width}x${size.height}` });
  }
}
for (const m of made) {
  console.log(`${m.name}.png ${m.width}x${m.height} ${m.want === `${m.width}x${m.height}` ? 'OK' : 'MISMATCH ' + m.want}`);
}
