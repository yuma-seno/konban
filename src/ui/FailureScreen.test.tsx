// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';

import { FailureScreen } from './FailureScreen';

// `act` はテストであることを React に伝えないと警告を出す。
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLElement | null = null;

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

/** 画面を実際に描く。理由と再試行が出ているかは、描いた結果の文字で見る。 */
function draw(element: React.ReactNode): HTMLElement {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  act(() => root?.render(element));
  return container;
}

function pressable(container: HTMLElement): HTMLElement {
  const button = container.querySelector<HTMLElement>('[role="button"]');
  if (!button) throw new Error('再試行のボタンが描かれていない');
  return button;
}

test('画面が投げたときは、白い画面ではなく理由と再試行を出す', () => {
  const drawn = draw(
    <FailureScreen error={new Error('同梱のレシピDBを端末に展開できませんでした')} retry={vi.fn()} />,
  );

  expect(drawn.textContent).toContain('画面を表示できませんでした');
  expect(drawn.textContent).toContain('同梱のレシピDBを端末に展開できませんでした');
  expect(pressable(drawn).textContent).toContain('再試行');
});

test('理由の無い Error でも、理由の欄を空にしない', () => {
  const drawn = draw(<FailureScreen error={new Error()} retry={vi.fn()} />);

  expect(drawn.textContent).toContain('理由は分かりませんでした。');
});

test('Error でないものが投げられても、投げられた値をそのまま見せる', () => {
  const drawn = draw(<FailureScreen error="DBが壊れています" retry={vi.fn()} />);

  expect(drawn.textContent).toContain('DBが壊れています');
});

test('再試行を押すと、渡された retry を1回だけ呼ぶ', async () => {
  const retry = vi.fn(async () => undefined);
  const drawn = draw(<FailureScreen error={new Error('壊れた')} retry={retry} />);

  await act(async () => pressable(drawn).click());

  expect(retry).toHaveBeenCalledTimes(1);
});

test('再試行が投げても、理由は画面に残る', async () => {
  const retry = vi.fn(async () => {
    throw new Error('まだ開けません');
  });
  const drawn = draw(<FailureScreen error={new Error('壊れた')} retry={retry} />);

  await act(async () => {
    pressable(drawn).click();
  });

  expect(drawn.textContent).toContain('壊れた');
  expect(pressable(drawn).textContent).toContain('再試行');
});
