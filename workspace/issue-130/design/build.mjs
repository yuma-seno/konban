import { board, render } from './kit.mjs';
import { welcome, setup } from './scr-start.mjs';

const svg = board({
  index: '02 / 10',
  title: 'はじめる ・ アカウント',
  sub: 'Google アカウントで続けるだけ。パスワードも、復元の操作もありません。',
  left: { label: '① ようこそ', sub: '主ボタンは「Googleで続ける」の1つだけ。', body: welcome() },
  right: { label: '② はじめの設定 1/2', sub: 'まず、何を目指すかを聞く。目安はアプリが計算する。', body: setup() },
});
render(svg, '02-start', 860);
