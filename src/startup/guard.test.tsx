// @vitest-environment jsdom
// `src/app/` の外に置く(そこに置くと expo-router の `require.context` が route として拾い、
// ネイティブのバンドルに vitest が入る。`src/app-layout.test.tsx` の頭と同じ理由)。
import { act, createElement, type ComponentType, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { AppRegistry } from 'react-native';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { installStartupGuard, loadAppEntry } from './guard';

const native = vi.hoisted(() => ({
  reloadAppAsync: vi.fn(async () => undefined),
  hideSplash: vi.fn(),
}));

// ネイティブ側(スプラッシュとアプリの読み直し)はこの環境には無い。
vi.mock('expo', () => ({
  reloadAppAsync: () => native.reloadAppAsync(),
  requireOptionalNativeModule: () => ({ hide: () => native.hideSplash() }),
}));

// `act` はテストであることを React に伝えないと警告を出す。
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type GlobalHandler = (error: unknown, isFatal?: boolean) => void;

/** RN が `global.ErrorUtils` に置くものの代わり。 */
const errorUtils = {
  handler: null as GlobalHandler | null,
  previous: vi.fn(),
  getGlobalHandler: () => errorUtils.previous,
  setGlobalHandler: (handler: GlobalHandler) => {
    errorUtils.handler = handler;
  },
};

/** ガードが `main` に立てた画面と、React の根の直下に置いた境界。 */
let main: (() => ComponentType) | null = null;
let gate: ComponentType<{ children?: ReactNode }> | null = null;

let root: Root | null = null;
let container: HTMLElement | null = null;

beforeEach(() => {
  (globalThis as { ErrorUtils?: unknown }).ErrorUtils = errorUtils;
  main = null;
  gate = null;
  errorUtils.handler = null;
  errorUtils.previous.mockReset();
  native.reloadAppAsync.mockClear();
  native.hideSplash.mockClear();
  // 失敗の経路をわざと通すので、ガードが残すログはテストの出力には要らない。
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  vi.spyOn(AppRegistry, 'registerComponent').mockImplementation((key, provider) => {
    if (key === 'main') main = provider;
    return key;
  });
  vi.spyOn(AppRegistry, 'setWrapperComponentProvider').mockImplementation((provider) => {
    gate = provider({}, 'main');
  });
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  delete (globalThis as { ErrorUtils?: unknown }).ErrorUtils;
  vi.restoreAllMocks();
});

function draw(element: ReactNode): HTMLElement {
  container = document.createElement('div');
  document.body.append(container);
  // このファイルはわざと投げる子を描く。React の既定の報告(console と reportError)は
  // vitest には「未処理の例外」に見えるので、受け止めたことも投げられたことも黙らせる。
  root = createRoot(container, {
    onCaughtError: () => undefined,
    onUncaughtError: () => undefined,
  });
  act(() => root?.render(element));
  return container;
}

function pressable(drawn: HTMLElement): HTMLElement {
  const button = drawn.querySelector<HTMLElement>('[role="button"]');
  if (!button) throw new Error('再試行のボタンが描かれていない');
  return button;
}

/** `main` に立てられた画面を描く。ネイティブが `runApplication('main')` でやること。 */
function drawMain(): HTMLElement {
  if (!main) throw new Error('`main` に画面が立っていない');
  const Failure = main();
  return draw(createElement(Failure));
}

/** 描画で投げる子。 */
function Broken(): ReactNode {
  throw new Error('同梱のレシピDBを端末に展開できませんでした');
}

test('React の根の直下に境界を置く', () => {
  installStartupGuard();

  expect(gate).toBeTypeOf('function');
});

test('ErrorUtils が無い環境でも、落ちずに境界を置く', () => {
  delete (globalThis as { ErrorUtils?: unknown }).ErrorUtils;

  installStartupGuard();

  expect(gate).toBeTypeOf('function');
});

test('画面の描画が投げても、白ではなく理由と再試行を出す', () => {
  installStartupGuard();

  const drawn = draw(createElement(gate!, null, createElement(Broken)));

  expect(drawn.textContent).toContain('アプリを起動できませんでした');
  expect(drawn.textContent).toContain('同梱のレシピDBを端末に展開できませんでした');
  expect(pressable(drawn).textContent).toContain('再試行');
  // スプラッシュが残っていると、理由の画面が隠れる。
  expect(native.hideSplash).toHaveBeenCalled();
});

test('未処理の例外は、理由の画面になり、元のハンドラも呼ばれる', () => {
  installStartupGuard();
  const error = new Error('同梱のレシピDBを端末に展開できませんでした');

  errorUtils.handler?.(error, true);

  expect(errorUtils.previous).toHaveBeenCalledWith(error, true);
  const drawn = drawMain();
  expect(drawn.textContent).toContain('同梱のレシピDBを端末に展開できませんでした');
  expect(pressable(drawn).textContent).toContain('再試行');
});

test('致命的でない例外では、動いている画面を置き換えない', () => {
  installStartupGuard();

  errorUtils.handler?.(new Error('ログに残すだけ'), false);

  expect(errorUtils.previous).toHaveBeenCalled();
  expect(main).toBeNull();
});

test('アプリの入口が読めなくても、理由の画面になる', () => {
  installStartupGuard();

  loadAppEntry(() => {
    throw new Error('同梱のレシピDBを端末に展開できませんでした');
  });

  const drawn = drawMain();
  expect(drawn.textContent).toContain('同梱のレシピDBを端末に展開できませんでした');
  expect(pressable(drawn).textContent).toContain('再試行');
});

test('入口が読めたときは、何も置き換えない', () => {
  installStartupGuard();

  loadAppEntry(() => undefined);

  expect(main).toBeNull();
});

test('理由の画面の再試行は、アプリを読み直す', async () => {
  installStartupGuard();
  loadAppEntry(() => {
    throw new Error('壊れた');
  });

  const drawn = drawMain();
  await act(async () => pressable(drawn).click());

  expect(native.reloadAppAsync).toHaveBeenCalledTimes(1);
});
