<p align="center">
  <img src="store-assets/feature-graphic.png" alt="コンバン" width="100%">
</p>

<h1 align="center">
  <img src="store-assets/icon-512.png" alt="" width="48" valign="middle"> コンバン
</h1>

<p align="center">1 か月の献立を栄養の制約から組み、崩れた日は残りの日程で帳尻を合わせる食事アプリ(iOS / Android)</p>

<p align="center">リポジトリ名: <code>konban</code></p>

<table>
  <tr>
    <td><img src="store-assets/appstore-61-1-home.png" alt="今日" width="200"></td>
    <td><img src="store-assets/appstore-61-2-shopping.png" alt="買い物リスト" width="200"></td>
    <td><img src="store-assets/appstore-61-3-nutrition.png" alt="栄養" width="200"></td>
    <td><img src="store-assets/appstore-61-4-declare.png" alt="外食の申告" width="200"></td>
  </tr>
</table>

## どんなアプリか

- 開いた時点で、1 か月ぶんの献立が栄養の目標から組まれています。
- 外食や自炊レスで崩れた日は、近いものを申告するだけ。残りの日程で栄養を整え直します。
- 買い物リストは日付の範囲で、食材名ごとに重複を集計して出します。
- ユーザーに求めるのは記録ではなく、提案どおりに食べることだけです。

プロダクトの背景と要求仕様は [Issue #1](https://github.com/yuma-seno/konban/issues/1) にあります。

## いまの実装状況

React Native(Expo)のアプリとして、次が動いています。

- 画面: 今日・月・買い物・設定のタブ、日ごとの詳細(`day/[date]`)、オンボーディング(`start`)、パントリー、プロフィール(複数対応)、月の結果、栄養
- 献立生成エンジン(LP ソルバー)と、崩れた日のリカバリー
- 買い物リスト抽出、同梱レシピDB、レシピDBの差分更新(Cloudflare R2 から配信。`src/config.ts` に配信先を設定済み)
- Google サインインと Drive 同期のデータ層(`src/data/`)

まだ入っていないもの: 状態管理ライブラリ(Zustand)と課金(RevenueCat)。どちらも `package.json` にありません。

## 技術スタック

| 層 | 選択 |
| --- | --- |
| 言語 / UI | React Native + Expo + TypeScript |
| 画面遷移 | Expo Router(`src/app/` 配下のファイルが画面) |
| ローカルDB | expo-sqlite + Drizzle ORM |
| ユーザーデータの同期 | Drive の `appDataFolder` に JSON 1 ファイル(`src/data/`) |
| LP ソルバー | YALPS |
| レシピデータ | `recipes/*.yaml`(正)→ `npm run db:recipes` で同梱DBを生成 |
| 配信 | Cloudflare R2(レシピDBの差分配信) |
| 状態管理 / 課金 | Zustand / RevenueCat(いずれも未導入) |

## 最短の起動

Node.js 22 以上が必要です。

```sh
npm ci
npm start
```

`npm start` は先に `npm run db:recipes` を走らせ、同梱レシピDBを作ります。実機では Expo Go、ネイティブモジュールを足したあとは development build で開きます。

## 基本の使い方

| コマンド | 何をするか |
| --- | --- |
| `npm start` | 開発サーバーを立てる |
| `npm test` | 単体テスト(Vitest。画面 e2e も含み、`chromium` が要る) |
| `npm run lint` / `npm run typecheck` | ESLint / `tsc --noEmit` |
| `npm run db:recipes` | `recipes/*.yaml` を検証し、同梱レシピDBを作り直す |

全コマンドは [docs/commands.md](docs/commands.md) にあります。

## 構成

```
src/app/         Expo Router の画面(タブ、day/[date]、start、pantry、profile(s)、month-result、nutrition)
src/screens/     画面の部品(pantry、profile、shopping)
src/plan/        献立の表示用データ、申告、ensure
src/onboarding/  オンボーディング
src/pantry/      パントリー
src/nutrition/   栄養の集計・充足・画面
src/mascot/      マスコット
src/theme/       配色など
src/ui/          共通 UI(今日・月・日の表示、申告シート、タブバー)
src/startup/     起動時のガード
src/settings/    設定画面
src/shopping/    買い物リスト抽出
src/profile/     プロフィールの推定
src/data/        ユーザーデータ層(Drive 同期、端末キャッシュ、移行)
src/db/          app.db / recipes.db とその更新
src/solver/      LP ソルバー(献立生成エンジン)
recipes/         レシピDBの正(YAML。1 ファイル 1 レシピ)
assets/db/       同梱レシピDB(生成物)
e2e/             画面の e2e テスト
scripts/         db:validate / db:recipes / 画面スクリプトなどの小さな道具(entry は scripts/<道具>/)
assets/          アプリに同梱するもの(アイコン、同梱レシピDBなど)
store-assets/    ストア掲載用の画像と文言(SVG が元データ)
docs/            開発者向けドキュメント(公開されない)
site/            公開ページ(そのまま Cloudflare Workers で配信)
*.test.ts        ルートのテスト(ルートの設定ファイルを検証)
```

置き場所の規則:

- 画面は `src/app/`、テストは対象の隣に置きます。ルートのテストはルートの設定ファイルを検証するものです。
- `assets/` はアプリに同梱するもの、`store-assets/` はストア掲載用です(SVG が元データ)。
- `site/` は公開ページで、そのまま配信されます。
- `docs/` は開発者向けの文書で、公開されません。
- `scripts/<道具>.mjs` の entry は `scripts/<道具>/` に置きます。

## ドキュメント

| 知りたいこと | 行き先 |
| --- | --- |
| 開発に参加する | [docs/development.md](docs/development.md)、[docs/commands.md](docs/commands.md)、[docs/recipes.md](docs/recipes.md) |
| データ層の設計 | [docs/data-layer.md](docs/data-layer.md) |
| 実機ビルド | [docs/eas-build.md](docs/eas-build.md) |
| ストアに提出する | [docs/store-submission.md](docs/store-submission.md)、[docs/google-signin.md](docs/google-signin.md) |
| エージェント運用 | [docs/agents.md](docs/agents.md) |

目的別の全体表は [docs/README.md](docs/README.md) です。
