import { board, render } from './kit.mjs';
import { welcome, passkeySheet } from './scr-start.mjs';

const svg = board({
  index: '02 / 10',
  title: 'はじめる ・ アカウント',
  sub: 'パスキーだけで登録し、プロフィールと献立はそのアカウントに預ける。パスワードもメールも持たない。',
  left: { label: '① ようこそ', sub: '説明は2行だけ。主ボタンは1つ。', body: welcome() },
  right: { label: '② パスキーを作成', sub: 'OS のシートに任せ、約束だけを日本語で置く。', body: passkeySheet() },
});
render(svg, '02-start', 860);
