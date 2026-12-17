/**
 * 画面を実ブラウザで描いて操作する(e2e の道具)。
 *
 * `scripts/browser.mjs` で `scripts/e2e/entry.tsx` を束ね、chromium を開いて
 * CDP(Chrome DevTools Protocol)で操作する。押すのは実際のマウスイベント
 * (`Input.dispatchMouseEvent`)なので、react-native-web の `Pressable` が本物の
 * ブラウザで反応するかどうかまで通る。
 *
 * playwright / puppeteer はこのリポジトリの依存に無い。CDP は WebSocket の上の
 * JSON なので、Node が持っている `WebSocket` で足りる。
 *
 * フォントの無い実行環境では文字が豆腐になるが、DOM の文字は変わらないので
 * ここで読むもの(`innerText`)には影響しない。
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { CHROMIUM_FLAGS, HEIGHT, ROOT, WIDTH, bundle, chromiumPath } from './browser.mjs';
import type { ScreenFixture } from './e2e/fixture';

/** 操作できる画面。 */
export interface Screen {
  /**
   * ページを読み込み直す。データ層(`src/data/testing.ts` のメモリ実装)も最初からに
   * なるので、シナリオごとにここから始める。
   */
  reload(): Promise<void>;
  /** 画面に見えている文字。 */
  text(): Promise<string>;
  /**
   * `label` のボタンを押す。`aria-label` か、ボタンに書いてある文字で探す。
   * 見つからなければ、そのことをそのまま失敗にする。
   */
  click(label: string): Promise<void>;
  /** ページの中で式を評価する。Promise は待って、値を返す。 */
  evaluate<T = unknown>(expression: string): Promise<T>;
  /** 式が真になるまで待つ。 */
  waitFor(expression: string, timeoutMs?: number): Promise<void>;
  /** chromium を止める。 */
  close(): Promise<void>;
}

/**
 * 画面を開く。`fixture` はページに埋め込まれ、`scripts/e2e/entry.tsx` が読む。
 *
 * `dir` を渡すと、束ねたファイルと HTML をその場所に残す(何かあったときに中を読むため)。
 */
export async function openScreen(
  fixture: ScreenFixture,
  options: { dir?: string } = {},
): Promise<Screen> {
  const dir = options.dir ?? mkdtempSync(join(tmpdir(), 'konban-e2e-'));
  bundle(join(ROOT, 'scripts/e2e/entry.tsx'), join(dir, 'bundle.js'));
  const page = join(dir, 'index.html');
  writeFileSync(page, html(fixture));

  const chrome = await launch(dir);
  let client: Connection | null = null;
  try {
    client = await connect(chrome.port);
    const screen = screenOf(client, chrome, `file://${page}`);
    await screen.reload();
    return screen;
  } catch (error) {
    client?.close();
    chrome.child.kill('SIGKILL');
    throw error;
  }
}

/** 1画面ぶんの HTML。フィクスチャはページに埋め込む(file:// では fetch できない)。 */
function html(fixture: ScreenFixture): string {
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<style>
  html, body { margin: 0; padding: 0; background: #ffffff; }
  * { box-sizing: border-box; }
  #root { width: ${WIDTH}px; min-height: ${HEIGHT}px; }
</style></head>
<body><div id="root"></div>
<script>window.__FIXTURE__ = ${JSON.stringify(fixture)};</script>
<script src="bundle.js"></script></body></html>`;
}

/**
 * chromium を開く。`--remote-debugging-port=0` にすると、空いているポートを選んで
 * `<user-data-dir>/DevToolsActivePort` に書く。起動が失敗したときに読めるよう、
 * 標準エラーは覚えておく。
 */
async function launch(dir: string): Promise<{ child: ChildProcess; port: number }> {
  const userDataDir = join(dir, 'profile');
  mkdirSync(userDataDir, { recursive: true });
  const child = spawn(
    chromiumPath(),
    [
      ...CHROMIUM_FLAGS,
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
  let errors = '';
  child.stderr?.on('data', (chunk: Buffer) => {
    errors += chunk.toString();
  });

  const portFile = join(userDataDir, 'DevToolsActivePort');
  // 共有ランナーでは初回の起動に 20 秒を超えることがある(手元では 1 秒未満)。短い期限で
  // 切ると、遅いだけの起動が「起動しなかった」ことになる。落ちたときは待たずに知らせる。
  const deadline = Date.now() + 60_000;
  while (!existsSync(portFile)) {
    if (child.exitCode !== null || Date.now() > deadline) {
      child.kill('SIGKILL');
      const how = child.exitCode !== null ? `終了コード ${child.exitCode}` : '60 秒待っても口が開かなかった';
      throw new Error(`chromium が起動しませんでした(${how}): ${errors.trim()}`);
    }
    await sleep(25);
  }
  return { child, port: Number(readFileSync(portFile, 'utf8').split('\n')[0]) };
}

/** 開いているページの WebSocket に繋ぐ。 */
async function connect(port: number): Promise<Connection> {
  const deadline = Date.now() + 10_000;
  for (;;) {
    try {
      const targets = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()) as {
        type: string;
        webSocketDebuggerUrl: string;
      }[];
      const page = targets.find((target) => target.type === 'page');
      if (page) return Connection.open(page.webSocketDebuggerUrl);
    } catch {
      // chromium がまだ口を開けていない。少し待って、もう一度見る。
    }
    if (Date.now() > deadline) throw new Error('chromium のデバッグの口に繋がりませんでした');
    await sleep(50);
  }
}

function screenOf(client: Connection, chrome: { child: ChildProcess }, url: string): Screen {
  // 読み込み直すたびに URL を変えて、前のページのまま待ってしまわないようにする
  // (`?run=2` が付いているかどうかで、新しいページが立ち上がったかが分かる)。
  let runs = 0;

  const screen: Screen = {
    async reload() {
      runs += 1;
      const query = `?run=${runs}`;
      await client.send('Page.navigate', { url: `${url}${query}` });
      // 束ねたコードが動き終わるまで待つ。ページが立てる印 `window.__e2e` と、
      // 新しいページにだけ付く `?run=` の両方を見る。
      await screen.waitFor(
        `location.search === '${query}' && window.__e2e !== undefined`,
        30_000,
      );
    },

    async text() {
      return screen.evaluate<string>('document.body.innerText');
    },

    async click(label: string) {
      const point = await screen.evaluate<{ x: number; y: number } | null>(findPoint(label));
      if (point === null) throw new Error(`「${label}」を押せる要素が画面にありません`);
      await client.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: point.x, y: point.y });
      await client.send('Input.dispatchMouseEvent', {
        type: 'mousePressed',
        x: point.x,
        y: point.y,
        button: 'left',
        clickCount: 1,
      });
      await client.send('Input.dispatchMouseEvent', {
        type: 'mouseReleased',
        x: point.x,
        y: point.y,
        button: 'left',
        clickCount: 1,
      });
      // 押した結果の描き直しが終わるまで待つ(React のコミットはこのあと。
      // 2回の requestAnimationFrame で、押した回の描画が済んでいる)。
      await screen.evaluate(
        'new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 0))))',
      );
    },

    async evaluate<T>(expression: string) {
      const result = await client.send<{
        result: { value?: T; description?: string };
        exceptionDetails?: { text: string; exception?: { description?: string } };
      }>('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (result.exceptionDetails) {
        throw new Error(
          result.exceptionDetails.exception?.description ?? result.exceptionDetails.text,
        );
      }
      return result.result.value as T;
    },

    async waitFor(expression: string, timeoutMs = 15_000) {
      const deadline = Date.now() + timeoutMs;
      let last: unknown = null;
      for (;;) {
        try {
          if (await screen.evaluate<boolean>(`Boolean(${expression})`)) return;
        } catch (error: unknown) {
          // 読み込みの途中は、まだ式を評価できないことがある。時間まで待って、
          // それでもならないときに最後の失敗を添えて返す。
          last = error;
        }
        if (Date.now() > deadline) {
          throw new Error(
            `待っていましたが、なりませんでした: ${expression}${last === null ? '' : `(最後の失敗: ${messageOf(last)})`}`,
          );
        }
        await sleep(25);
      }
    },

    async close() {
      chrome.child.kill('SIGTERM');
      client.close();
    },
  };
  return screen;
}

/** `label` のボタンの中心。見つからなければ null。 */
function findPoint(label: string): string {
  return `(() => {
  const label = ${JSON.stringify(label)};
  const candidates = [...document.querySelectorAll('[role="button"], button, [aria-label]')];
  const element =
    candidates.find((node) => node.getAttribute('aria-label') === label) ??
    candidates.find((node) => (node.innerText || '').trim() === label);
  if (!element) return null;
  element.scrollIntoView({ block: 'center', inline: 'center' });
  const rect = element.getBoundingClientRect();
  // 幅か高さが 0 のものは押せない(描かれてはいるが、画面に出ていない)。
  if (rect.width === 0 || rect.height === 0) return null;
  return { x: Math.round(rect.left + rect.width / 2), y: Math.round(rect.top + rect.height / 2) };
})()`;
}

/** CDP の1本の WebSocket。`send` は id を振って、返事を対応づける。 */
class Connection {
  #socket: WebSocket;
  #next = 0;
  #pending = new Map<number, (message: { result?: unknown; error?: { message: string } }) => void>();

  private constructor(socket: WebSocket) {
    this.#socket = socket;
    socket.addEventListener('message', (event: MessageEvent) => {
      const message = JSON.parse(String(event.data)) as {
        id?: number;
        result?: unknown;
        error?: { message: string };
      };
      if (message.id === undefined) return;
      this.#pending.get(message.id)?.(message);
      this.#pending.delete(message.id);
    });
  }

  static open(url: string): Promise<Connection> {
    return new Promise((resolve, reject) => {
      const socket = new WebSocket(url);
      socket.addEventListener('open', () => resolve(new Connection(socket)), { once: true });
      socket.addEventListener(
        'error',
        () => reject(new Error(`chromium の WebSocket に繋がりませんでした: ${url}`)),
        { once: true },
      );
    });
  }

  send<T = unknown>(method: string, params: object = {}): Promise<T> {
    const id = (this.#next += 1);
    return new Promise<T>((resolve, reject) => {
      this.#pending.set(id, (message) => {
        if (message.error) reject(new Error(`${method}: ${message.error.message}`));
        else resolve(message.result as T);
      });
      this.#socket.send(JSON.stringify({ id, method, params }));
    });
  }

  close(): void {
    this.#socket.close();
  }
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
