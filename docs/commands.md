# コマンド

`package.json` の `scripts` を全て並べています。`pre*` は npm が本体の前に自動で走らせるものです。

| コマンド | 何をするか |
| --- | --- |
| `npm start` | 開発サーバーを立てる(`expo start`)。前に `db:recipes` が走る(`prestart`) |
| `npm run ios` / `npm run android` | 開発サーバーを立ててシミュレータ・実機で開く。前に `db:recipes` が走る(`preios` / `preandroid`) |
| `npm run db:validate` | `recipes/*.yaml` の検証だけ走らせる |
| `npm run db:recipes` | YAML を検証し、`assets/db/recipes.sql` と `recipes.db` を作り直す |
| `npm test` | 単体テストと e2e(`vitest run`)。前に `db:recipes` が走る(`pretest`) |
| `npm run test:e2e` | `e2e/` だけ(`vitest run e2e`)。前に `db:recipes` が走る(`pretest:e2e`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint(`eslint-config-expo`) |
| `npm run export` | `expo export` でバンドルを書き出す。前に `db:recipes` が走る(`preexport`) |
| `npm run screens` | 画面の部品を chromium で撮って 1 枚に並べる(既定の出力は `/tmp/konban-screens/screens.png`。引数で指定) |
| `npm run screenshots` | 栄養・リザルト・ようこそ・設定の画面を撮る(`designs/130` と見比べる用。`/tmp/konban-screenshots` に PNG) |
| `npm run screenshots:shopping` | 買い物などの `src/screens/` の画面を 390x844 で撮る(`--out` / `--font-dir` で指定) |
| (自動) `eas-build-post-install` | EAS のビルド中に `db:recipes` を走らせる。手で呼ばない |

CI は `.github/atomaton/config.yaml` の `checks` が回します。先に `setup_commands` で `npm ci` と `npm run db:recipes` を実行します。

## e2e の前提

- `npm test` にも `e2e/start-to-home.test.ts`(起動から今日のホームまで)が含まれます。画面の部品を react-native-web で束ねて**実際の chromium** に描き、ボタンを押して次の画面が出ることを DOM で確かめます。
- ランナーに `chromium`(か `google-chrome`)が要ります。別の場所のものは環境変数 `CHROMIUM` で指します(`scripts/browser.mjs` が PATH から探す)。見つからないと「chromium が見つかりません」で落ちます。
- 日本語フォントは要りません(文字は豆腐になるが DOM の文字は変わらない)。

## 画面を撮るコマンドの前提

`screens` / `screenshots` / `screenshots:shopping` は開発用の道具で、CI は走らせません。どれも `chromium` が要り、`react-native-web` と `esbuild` を使います。日本語フォントが無い環境では豆腐で撮れてしまうので、`@expo-google-fonts/noto-sans-jp` などの ttf を渡します(`screens` は `SCREEN_FONT_DIR`、`screenshots:shopping` は `--font-dir`、`screenshots` は `--font`)。詳細は各スクリプトの冒頭コメントにあります。
