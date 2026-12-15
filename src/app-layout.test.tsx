// @vitest-environment jsdom
// `src/app/` の外に置く。expo-router の `require.context`(node_modules/expo-router/_ctx.*.js)が
// `src/app/` 配下の .tsx をすべて拾うので、そこに置くとこのテストが route になり、vitest と
// react-dom/client がネイティブのバンドルに入る(`expo export` が落ちる)。
import type { ErrorBoundaryProps } from 'expo-router';
import { act, Component, type ComponentType, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Text } from 'react-native';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import RootLayout from './app/_layout';

// `act` はテストであることを React に伝えないと警告を出す。
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({
  /** 根の Stack が受け取った props。 */
  stackProps: [] as Record<string, unknown>[],
  openDatabases: vi.fn(),
}));

vi.mock('expo-router', () => ({
  Stack: (props: Record<string, unknown>) => {
    mocks.stackProps.push(props);
    return null;
  },
}));

vi.mock('./db', () => ({
  openDatabases: () => mocks.openDatabases(),
}));

let root: Root | null = null;
let container: HTMLElement | null = null;

beforeEach(() => {
  mocks.stackProps.length = 0;
  mocks.openDatabases.mockReset();
  // 失敗の経路をわざと通すので、根が残すログはテストの出力には要らない。
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  vi.restoreAllMocks();
});

function draw(element: ReactNode): HTMLElement {
  act(() => root?.unmount());
  container?.remove();
  container = document.createElement('div');
  document.body.append(container);
  // このファイルはわざと投げる画面を描く。React の既定の報告(console と reportError)は
  // vitest には「未処理の例外」に見えるので、受け止めたことも投げられたことも黙らせる。
  root = createRoot(container, {
    onCaughtError: () => undefined,
    onUncaughtError: () => undefined,
  });
  act(() => root?.render(element));
  return container;
}

/** 効果と、効果が待っている Promise の続きを流す。 */
async function settle(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function pressable(drawn: HTMLElement): HTMLElement {
  const button = drawn.querySelector<HTMLElement>('[role="button"]');
  if (!button) throw new Error('再試行のボタンが描かれていない');
  return button;
}

/** 根の Stack に渡した境界を取り出す。 */
async function boundaryOfRootLayout(): Promise<ComponentType<ErrorBoundaryProps>> {
  mocks.openDatabases.mockResolvedValue({});
  draw(<RootLayout />);
  await settle();
  const boundary = mocks.stackProps.at(-1)?.unstable_screenErrorBoundary;
  expect(boundary).toBeTypeOf('function');
  return boundary as ComponentType<ErrorBoundaryProps>;
}

/**
 * expo-router が画面を包むのと同じ形の境界(`expo-router/build/views/Try.js` がやっているのは、
 * 投げられた値を state に入れることと、retry でそれを消すことの2つ)。
 */
class ScreenBoundary extends Component<
  { catcher: ComponentType<ErrorBoundaryProps>; children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  retry = () =>
    new Promise<void>((resolve) => {
      this.setState({ error: null }, resolve);
    });

  render() {
    const { catcher: Catcher, children } = this.props;
    return this.state.error ? <Catcher error={this.state.error} retry={this.retry} /> : children;
  }
}

/** `failing()` が真の間は投げる画面。再試行が本当に描き直すかを見るために使う。 */
function screenFailingWhile(failing: () => boolean): ComponentType {
  return function BrokenScreen() {
    if (failing()) throw new Error('献立を組めませんでした');
    return <Text>今日の献立</Text>;
  };
}

test('画面の境界を根の Stack に渡している', async () => {
  mocks.openDatabases.mockResolvedValue({});

  draw(<RootLayout />);
  await settle();

  const props = mocks.stackProps.at(-1);
  expect(typeof props?.unstable_screenErrorBoundary).toBe('function');
  expect(props?.screenOptions).toEqual({ headerShown: false });
});

test('画面が投げても、白い画面ではなく理由と再試行を出す', async () => {
  const Catcher = await boundaryOfRootLayout();
  const Screen = screenFailingWhile(() => true);

  const shown = draw(
    <ScreenBoundary catcher={Catcher}>
      <Screen />
    </ScreenBoundary>,
  );

  expect(shown.textContent).toContain('画面を表示できませんでした');
  expect(shown.textContent).toContain('献立を組めませんでした');
  expect(pressable(shown).textContent).toContain('再試行');
});

test('画面の再試行は、もう一度画面を描く', async () => {
  const Catcher = await boundaryOfRootLayout();
  let broken = true;
  const Screen = screenFailingWhile(() => broken);

  const shown = draw(
    <ScreenBoundary catcher={Catcher}>
      <Screen />
    </ScreenBoundary>,
  );
  expect(shown.textContent).toContain('献立を組めませんでした');

  broken = false;
  await act(async () => pressable(shown).click());

  expect(shown.textContent).toContain('今日の献立');
  expect(shown.textContent).not.toContain('献立を組めませんでした');
});

test('DBを開けなかったときは、根で理由と再試行を出す', async () => {
  mocks.openDatabases.mockRejectedValueOnce(new Error('端末の空きがありません'));

  const drawn = draw(<RootLayout />);
  await settle();

  expect(drawn.textContent).toContain('食材のデータを開けませんでした');
  expect(drawn.textContent).toContain('端末の空きがありません');
  expect(pressable(drawn).textContent).toContain('再試行');
});

test('DBの再試行が通れば、アプリの画面に戻る', async () => {
  mocks.openDatabases.mockRejectedValueOnce(new Error('端末の空きがありません'));
  mocks.openDatabases.mockResolvedValue({});

  const drawn = draw(<RootLayout />);
  await settle();
  await act(async () => pressable(drawn).click());
  await settle();

  expect(drawn.textContent).not.toContain('端末の空きがありません');
  expect(mocks.stackProps.at(-1)?.unstable_screenErrorBoundary).toBeTypeOf('function');
});
