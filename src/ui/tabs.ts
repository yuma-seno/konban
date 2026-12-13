/**
 * タブの行き先。タブの部品(`TabBar`)は押されたことだけを伝え、移動先はここが持つ。
 *
 * 画面のファイルと1対1で並べる。設定を押した先は家族の一覧(`/profiles`)で、そこから
 * 1人ずつ目標を編集する。設定の画面ができたらここを差し替える。
 */
import type { TabKey } from './TabBar';

const ROUTES: Record<TabKey, '/' | '/month' | '/shopping' | '/profiles'> = {
  today: '/',
  plan: '/month',
  shopping: '/shopping',
  settings: '/profiles',
};

export function tabRoute(tab: TabKey): '/' | '/month' | '/shopping' | '/profiles' {
  return ROUTES[tab];
}
