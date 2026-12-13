# #150 ストア公開用アセット — 作業の記録(次のrunへ)

成果物は `business-docs` の `designs/130/store/` に31点。公開済み(コミット 3f3c637、README の訂正が b9346d1)。
このディレクトリには、組み直すための道具だけを残してある。

## 道具(tools/)

| ファイル | 何をするか |
| --- | --- |
| `frames.ts` | `src/mascot/motions.ts` + `poseAt` で、指定の動き・時刻の姿を SVG 片にする。`bun run frames.ts peek 1200 peek 2400 peek 3600 > /tmp/frames.json` |
| `build.py` | アイコン・アダプティブ・フィーチャーグラフィック・スクリーンショット(2ストア)の SVG を組む。`out/` に書く。`/tmp/frames.json` を読む。 |
| `rasterize.mjs` | SVG → PNG。`@resvg/resvg-js` を `/tmp/raster` に `npm i` して使う(仕様の `render` と同じ描画器)。フォントは `/tmp/screen-fonts` の Noto Sans JP。`node rasterize.mjs --all` |
| `copy.py` | `store-copy.md` を組む。文字数は数えて出力する。 |
| `png.py` | PNG を自前で解く(この環境に PIL も ImageMagick も無い)。アイコンの画素突き合わせに使った。 |

## 画面の撮り直し

```
npm run screens                                   # today/month/sheet/day → /tmp/konban-screens
npm run screenshots:shopping -- --out /tmp/shots-shopping --font-dir /tmp/fonts4
SCREENSHOT_DIR=/tmp/shots-nutri SCREENSHOT_FONT=/tmp/konban-fonts/NotoSansJP-Regular.ttf node scripts/screenshots.mjs
```

栄養画面は `scripts/screenshots.mjs` が 1倍で撮るので、2倍が要るときは出来た HTML を chromium で
`--force-device-scale-factor=2 --window-size=390,844` で撮り直す(このrunはそうした)。
フォントは `npm pack @expo-google-fonts/noto-sans-jp` で取れる(`/tmp/screen-fonts` に展開した)。

## 決めたことと、その理由

- **ストアのアイコンは実装の PNG から作った。** `icon.svg`(ベクター化)ではなく `assets/icon.png` を
  包んで縮小した。理由は「実装と同じ絵を店に出す」を優先したため。`icon.svg` はフィーチャーグラフィックと
  アダプティブアイコンの座標系としてだけ使う。両者の差は測ってある(半幅 3.3px/1024、画素差 0.41%)。
- **Play は 1080×1920。** 1290×2796 は 2.17:1 で、Play の 2:1 上限を超える。App Store の 6.7インチは
  1290×2796 が指定寸法なので、2ストアで別の組を出した。
- **マスコットの動きは「のぞく」の3時点。** 「はねる」も試したが、椀が小さくなって頭が飛ぶ絵は
  3コマ並べると文脈が切れた。のぞくは椀の中から顔が出るので、3コマで動きが読める。
- **文字は `<text>`。** 文字をパスにする道具(fontTools 等)がこの環境に無い。PNG に焼くので店頭では
  問題にならないが、SVG を他所で開くと書体が変わる。README に書いた。
- **マスコットの名前「つきのこ」は店頭アセットに出していない。** `designs/130/docs/handoff.md` で仮名。

## 残っていること

- iPad 13インチ(2048×2732)のスクリーンショット。`app.json` の `ios.supportsTablet` が true なので
  App Store では要る。スマホの4枚を大きくするのではなく、2カラムで撮り直す。
- Android 13 以降のテーマアイコン(モノクロ層)。
- ストアへの実アップロードと、その結果の確認(アカウントを持つ人)。
- `store-copy.md` の「データの置き場所」は、`src/data/` の同期が画面から繋がってから出す。
