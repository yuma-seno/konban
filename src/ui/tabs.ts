/**
 * タブの行き先。タブの部品(`TabBar`)は押されたことだけを伝え、移動先はここが持つ。
 *
 * 画面のファイルと1対1で並べる。設定を押した先は、いまはプロフィールの画面
 * (目標・家族の編集)で、#135 が設定の画面を入れたらここを差し替える。
 */
import type { TabKey } from './TabBar';

const ROUTES: Record<TabKey, '/' | '/month' | '/shopping' | '/profile'> = {
  today: '/',
  plan: '/month',
  shopping: '/shopping',
  settings: '/profile',
};

export function tabRoute(tab: TabKey): '/' | '/month' | '/shopping' | '/profile' {
  return ROUTES[tab];
}
