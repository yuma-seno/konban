// 範囲選択のカレンダーを、実際のブラウザ入力で動かして確かめる(使い捨て)。
// 撮影用の束ね方(scripts/screenshots.mjs)をそのまま使い、CDP の入力で触る。
import { execFileSync, spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = '/home/runner/work/konban/konban';
const WORK = '/tmp/atomaton-workspace/drag/.harness';
const FONTS = '/home/runner/work/_temp/node_modules/@expo-google-fonts/noto-sans-jp';

rmSync('/tmp/atomaton-workspace/drag/.harness', { recursive: true, force: true });
mkdirSync(WORK, { recursive: true });

const faces = [400, 500, 600, 700]
  .map(
    (weight, index) =>
      `@font-face{font-family:"Noto Sans JP";font-weight:${weight};src:url("./fonts/${index}.ttf") format("truetype")}`,
  )
  .join('\n');
writeFileSync(
  join(WORK, 'index.html'),
  `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
${faces}
*{font-family:"Noto Sans JP",sans-serif !important;box-sizing:border-box}
html,body,#root{margin:0;padding:0;background:#F3F1E9}
</style></head><body><div id="root"></div>
<script type="module" src="./bundle.js"></script></body></html>
`,
);
mkdirSync(join(WORK, 'fonts'), { recursive: true });
const names = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
[400, 500, 600, 700].forEach((weight, index) => {
  const file = join(FONTS, `${weight}${names[weight]}`, `NotoSansJP_${weight}${names[weight]}.ttf`);
  writeFileSync(join(WORK, 'fonts', `${index}.ttf`), readFileSync(file));
});
writeFileSync(
  join(WORK, 'vite.config.mjs'),
  `export default {
  root: ${JSON.stringify(REPO)},
  base: './',
  resolve: { alias: { 'react-native': 'react-native-web' } },
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: ${JSON.stringify(WORK)},
    emptyOutDir: false,
    rollupOptions: {
      input: ${JSON.stringify(join(REPO, 'scripts/screenshot-entry.tsx'))},
      output: { entryFileNames: 'bundle.js', assetFileNames: '[name][extname]' },
    },
  },
};
`,
);

execFileSync(
  process.execPath,
  [join(REPO, 'node_modules/vite/bin/vite.js'), 'build', '--config', join(WORK, 'vite.config.mjs')],
  { stdio: 'inherit', cwd: REPO },
);

const server = await new Promise((ready) => {
  const created = createServer((request, response) => {
    const path = new URL(request.url ?? '/', 'http://localhost').pathname;
    const file = join(WORK, path === '/' ? 'index.html' : path.slice(1));
    if (!existsSync(file)) return response.writeHead(404).end();
    const type = file.endsWith('.js')
      ? 'text/javascript'
      : file.endsWith('.ttf')
        ? 'font/ttf'
        : 'text/html; charset=utf-8';
    response.writeHead(200, { 'content-type': type, connection: 'close' }).end(readFileSync(file));
  });
  created.listen(0, '127.0.0.1', () => ready(created));
});
const port = server.address().port;

const chrome = spawn(
  'google-chrome',
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--window-size=390,844',
    '--remote-debugging-port=0',
    `http://127.0.0.1:${port}/?screen=range`,
  ],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);

const endpoint = await new Promise((ready, fail) => {
  let text = '';
  chrome.stderr.on('data', (chunk) => {
    text += chunk;
    const found = text.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (found) ready(found[1]);
  });
  chrome.on('exit', () => fail(new Error(`chrome exited: ${text.slice(-400)}`)));
});

const browser = new WebSocket(endpoint);
let nextId = 0;
const waiting = new Map();
browser.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  const pending = waiting.get(message.id);
  if (!pending) return;
  waiting.delete(message.id);
  if (message.error) pending.fail(new Error(JSON.stringify(message.error)));
  else pending.ready(message.result);
});
await new Promise((ready) => browser.addEventListener('open', ready));
function send(method, params = {}, sessionId) {
  const id = (nextId += 1);
  browser.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  return new Promise((ready, fail) => waiting.set(id, { ready, fail }));
}

const { targetInfos } = await send('Target.getTargets');
const page = targetInfos.find((target) => target.type === 'page');
const { sessionId } = await send('Target.attachToTarget', { targetId: page.targetId, flatten: true });
const call = (method, params) => send(method, params, sessionId);

async function evaluate(expression) {
  const result = await call('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}

for (let attempt = 0; attempt < 80; attempt += 1) {
  if (await evaluate(`document.body.innerText.includes('範囲を選ぶ')`)) break;
  await new Promise((done) => setTimeout(done, 250));
}

const centerOf = (day) => evaluate(`(() => {
  const node = [...document.querySelectorAll('div')].find(
    (n) => n.children.length === 0 && n.textContent === ${JSON.stringify(String(day))},
  );
  if (!node) return null;
  const rect = node.getBoundingClientRect();
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
})()`);

const touch = (type, points) => call('Input.dispatchTouchEvent', { type, touchPoints: points });
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
const label = () => evaluate(`(() => {
  const days = [...document.querySelectorAll('div')]
    .filter((n) => n.children.length === 0 && /^\\d{1,2}$/.test(n.textContent))
    .filter((n) => getComputedStyle(n).color === 'rgb(46, 107, 92)')
    .map((n) => Number(n.textContent))
    .sort((a, b) => a - b);
  return days.join(',') || '(なし)';
})()`);

const results = [];
async function check(name, expected) {
  const actual = await label();
  results.push({ name, ok: actual === expected, actual, expected });
  console.log(`${actual === expected ? 'OK  ' : 'FAIL'} ${name}: ${actual} (期待 ${expected})`);
}

await check('初期表示', '12,13,14');

const from = await centerOf(17);
const to = await centerOf(19);
if (!from || !to) throw new Error('日付の升目が見つかりませんでした');
await touch('touchStart', [{ x: from.x, y: from.y, id: 1 }]);
await pause(60);
await touch('touchMove', [{ x: to.x, y: to.y, id: 1 }]);
await pause(60);
await touch('touchEnd', []);
await check('長押しして 19 まで動かす', '17,18,19');

const oneCenter = await centerOf(24);
await touch('touchStart', [{ x: oneCenter.x, y: oneCenter.y, id: 1 }]);
await pause(60);
await touch('touchEnd', []);
await check('24 をタップ', '24');

// 1日の上の空き(日曜の升目)を触っても、選択は動かない。
// 「日」の見出しの真下 = 1日の行の日曜の升目(2025年12月は空き)。
const blank = await evaluate(`(() => {
  const find = (text) =>
    [...document.querySelectorAll('div')].find(
      (n) => n.children.length === 0 && n.textContent === text,
    );
  const sunday = find('日').getBoundingClientRect();
  const first = find('1').getBoundingClientRect();
  return { x: sunday.x + sunday.width / 2, y: first.y + first.height / 2 };
})()`);
await touch('touchStart', [{ x: blank.x, y: blank.y, id: 1 }]);
await pause(60);
await touch('touchEnd', []);
await check('月の外の升目では動かない', '24');

console.log('---');
console.log(
  results.every((entry) => entry.ok) ? 'ALL PASS' : 'SOME FAILED',
);

browser.close();
chrome.kill();
server.close();
rmSync(WORK, { recursive: true, force: true });
