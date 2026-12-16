// @vitest-environment jsdom
// `src/app/` の外に置く(理由は `src/app-layout.test.tsx` と同じで、route として拾わせないため)。
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { act, Children, isValidElement, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import TabsLayout from './app/(tabs)/_layout';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({
  tabsProps: [] as Record<string, unknown>[],
  screenNames: [] as string[],
}));

vi.mock('expo-router', () => {
  const Screen = ({ name }: { name: string }) => {
    mocks.screenNames.push(name);
    return null;
  };
  const Tabs = Object.assign(
    (props: Record<string, unknown>) => {
      mocks.tabsProps.push(props);
      return props.children as ReactNode;
    },
    { Screen },
  );
  return { Tabs };
});

let root: Root | null = null;
let container: HTMLElement | null = null;

beforeEach(() => {
  mocks.tabsProps.length = 0;
  mocks.screenNames.length = 0;
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  vi.restoreAllMocks();
});

function renderTabsLayout(): void {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  act(() => root?.render(<TabsLayout />));
}

test('src/app/(tabs)/ 配下のすべてのタブ画面を <Tabs.Screen> として宣言している', () => {
  renderTabsLayout();

  const props = mocks.tabsProps.at(-1);
  expect(props?.screenOptions).toEqual({ headerShown: false });
  expect(typeof props?.tabBar).toBe('function');

  const declared = Children.toArray(props?.children as ReactNode)
    .filter((child): child is React.ReactElement<{ name: string }> => isValidElement(child))
    .map((child) => child.props.name);

  const tabsDir = join(dirname(fileURLToPath(import.meta.url)), 'app', '(tabs)');
  const routeFiles = readdirSync(tabsDir)
    .filter((file) => file.endsWith('.tsx') && file !== '_layout.tsx')
    .map((file) => file.replace(/\.tsx$/, ''));

  expect(declared.length).toBeGreaterThan(0);
  expect(new Set(declared)).toEqual(new Set(routeFiles));
  expect(mocks.screenNames).toEqual(declared);
});
