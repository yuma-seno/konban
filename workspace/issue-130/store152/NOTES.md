# #152 ストア画像・文言の作り直し — 作業の記録

公開先は `business-docs` の `designs/130/store/` (コミット 38dc3da)。
画像8枚・プレビュー4枚・README・store-copy を置いた。

## このディレクトリのもの

| ファイル | 何か |
| --- | --- |
| `build.py` | 4枚 x 2ストアの SVG を組む。`python3 build.py` → `out/*.svg` |
| `out/*.svg` | 公開したものと同じ SVG(PNG は消した。再生成は下記) |
| `shots/` | 画面の撮影(使い終わったものは消してある) |
| `README.md` / `store-copy.md` | 公開した文書の控え |

## 組み直し

```
node /tmp/atomaton-workspace/design/tools/rasterize.mjs out/appstore-1-home.svg out/x.png 1290
node /tmp/atomaton-workspace/design/tools/rasterize.mjs out/play-1-home.svg out/x.png 1080
```

- `@resvg/resvg-js` は `/tmp/raster` に `npm i` して使う(消えていたら入れ直す)。
- フォントは `/tmp/screen-fonts`(`npm pack @expo-google-fonts/noto-sans-jp` を展開したもの)。
- 画面の撮り直し:
  - `npm run screens` → today / month / sheet / day
  - `npm run screenshots:shopping -- --out /tmp/s --font-dir /tmp/screen-fonts`(font-dir は `400/400.ttf` の形が要る)
  - `node scripts/screenshots.mjs` は1倍で出るので、出た html を chromium で
    `--force-device-scale-factor=2 --window-size=390,844` で撮り直す

## 決めたこと(理由)

- **4枚とも同じ枠**。余白は左右と下を幅の10%で揃え、見出しは幅の6.6%。
  縮小表示(幅200-220px)で見出しが読めることを先に決め、残りに画面を入れた。
- **画面は1枚に1台**。2台重ねる案(2枚目に家にあるもの、3枚目に申告シート)を組んで描いたが、
  手前の画面が主画面の中身とタブバーを隠して、貼り絵に見えたのでやめた。
- **4枚目をリザルトから申告に変えた**。リザルト画面は下の3割が空で、枠に入れると
  何もない画面に見えた。申告シートは画面いっぱいに内容がある。
  リザルトを5枚目に足すのは簡単なので、要るなら言われてから。
- **マスコットの3コマを外した**。1枚目の画面に大きく出ているので重複し、縮小表示では点になる。
- **影はぼかす**。前回はぼかさないずらしで、画面の右下に濃い帯が出ていた。
- **文言**は主語と述語のある一文。前回の対比・断定の見出しをやめた。
  見出しと `store-copy.md` は同じ言い方に揃えた。

## 残っていること

- オーナーの「これでよい」が出ていない(close 条件はオーナーの判断)。
- `designs/130/store/` に前回の `*-4-pantry.*` が残っている。この仕組みでは消せない。
- `designs/152/draft/1-home/` は1枚目だけ試作したときのもの。今回の版で置き換わった。
- 月末リザルトの画像は作っていない(上記)。
- 実機・ストアでの見え方、審査は人が確かめる。
