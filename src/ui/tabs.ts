/**
 * タブの行き先。タブの部品(`TabBar`)は押されたことだけを伝え、移動先はここが持つ。
 *
 * 画面のファイルと1対1で並べる。
 */
import type { TabKey } from './TabBar';

const ROUTES: Record<TabKey, '/' | '/month' | '/shopping' | '/settings'> = {
  today: '/',
  plan: '/month',
  shopping: '/shopping',
  settings: '/settings',
};

export function tabRoute(tab: TabKey): '/' | '/month' | '/shopping' | '/settings' {

  return ROUTES[tab];
}
