# コンバン

食事最適化アプリ「コンバン」の iOS / Android アプリです。

1ヶ月ぶんの献立を栄養の制約から組み立て、外食や自炊レスで崩れた日は残りの日程で
帳尻を合わせます。ユーザーに求めるのは記録ではなく、提案どおりに食べることだけです。
プロダクトの背景と要求仕様は [Issue #1](https://github.com/yuma-seno/konban/issues/1)
にあります。

## いまの状態

環境構築・基盤、レシピデータ、献立生成エンジン、買い物リスト抽出、`app.db` の
データ層(プロフィール・献立・申告の保存と読み出し)、レシピDBの差分更新(受け取り側だけ)が
入っています。画面と課金・同期は未実装で、レシピDBの配信先(Cloudflare R2 の CD)も
まだ繋がっていません。

| 層 | 選択 |
| --- | --- |
| 言語 / UI | React Native + Expo + TypeScript |
| 画面遷移 | Expo Router(`src/app/` 配下のファイルが画面) |
| ローカルDB | expo-sqlite + Drizzle ORM |
| LPソルバー | YALPS |
| レシピデータ | `recipes/*.yaml`(正)→ `npm run db:recipes` で同梱DBを生成 |
| 状態管理 / 課金 | Zustand / RevenueCat(いずれも未導入) |
| 配信先 | Cloudflare R2(未導入。レシピDBの配信) |

## 開発の始め方

Node.js 22 以上が必要です(同梱DBの組み立てに `node:sqlite` を使います)。

```sh
npm ci
npm run db:recipes   # recipes/*.yaml から同梱レシピDBを作る
npm start
```

実機で見るときは Expo Go、ネイティブモジュールを足したあとは development build を
使います。EAS のビルド設定は `eas.json` にあり、ストア提出はまだ入れていません。

## 主要コマンド

| コマンド | 何をするか |
| --- | --- |
| `npm start` | 開発サーバーを立てる(`db:recipes` も自動で走る) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint(`eslint-config-expo`) |
| `npm test` | 単体テスト(Vitest。`db:recipes` も自動で走る) |
| `npm run export` | iOS / Android のバンドルを書き出す(`db:recipes` も自動で走る) |
| `npm run db:validate` | `recipes/*.yaml` の検証だけ走らせる |
| `npm run db:recipes` | YAML を検証し、`assets/db/recipes.sql` と `recipes.db` を作り直す |

CI は `.github/atomaton/config.yaml` の `checks` が回します(`setup_commands` で
`npm ci` と `npm run db:recipes` を先に実行)。

## 実機ビルド(EAS Build)

`eas.json` に 2 つのプロファイルがあります。

| プロファイル | 何が出るか |
| --- | --- |
| `development` | 開発クライアント入りの APK(dev server に繋いで触る) |
| `preview` | Android は APK(iOS はシミュレータ向け)。ストアを通さず実機に直接インストールできる |

```sh
npx eas-cli@28 build --platform android --profile preview
```

初回だけ `npx eas-cli@28 init` で EAS プロジェクトを作ります。ビルドは EAS の
サーバーで走り、最後にインストールできる URL が出ます。CI からは、`config.yaml` の
`deploy.on_merge` にある `android-preview` が、`app.json` の `expo.version` を上げた
push で自動的に走ります(`scripts/eas-cd.sh` が版の比較をして絞り込みます)。手動で
`config.yaml` を編集する必要はありません。

同梱レシピDB(`assets/db/recipes.db`)は生成物で `.gitignore` 済みのため、EAS には
アップロードされません。ビルドサーバーでは `npm run db:recipes` を
`eas-build-post-install` が実行して作ります(`package.json`)。

`development` は `expo-dev-client` を前提にしています。まだ依存に入れていないので、
開発クライアントを使うときに `npx expo install expo-dev-client` を 1 回走らせてください。

## レシピデータ

レシピDBの正は `recipes/*.yaml`(1ファイル1レシピ)。手で書く SQL はない。
`npm run db:recipes` が YAML を検証して `assets/db/recipes.sql` と `assets/db/recipes.db`
を作る。この2つは生成物で、コミットしない。

YAML の項目:

| キー | 必須 | 中身 |
| --- | --- | --- |
| `id` | する | 小文字英数字とハイフン。ファイル名と揃える |
| `name` | する | レシピ名(一食ぶんの献立の名前) |
| `mealType` | する | `breakfast` / `lunch` / `dinner` / `snack` |
| `kcal` | する | 1食ぶんのエネルギー(kcal、整数) |
| `proteinG` / `fatG` / `carbsG` | する | P/F/C(g、小数1位まで) |
| `prepMin` | する | 調理時間(分) |
| `fiberG` / `saltG` | しない | 食物繊維・塩分相当量(g) |
| `tags` | する(空配列可) | 絞り込み用。将来の食べたい/避けたい食材フィルターもタグでやる |
| `ingredients` | する | `{name, g}` の配列。食材名はレシピをまたいで同じ表記に揃える(買い物リストは名前一致で集計する) |
| `steps` | する | 手順の配列 |

検証は `scripts/validate-recipes.mjs`(`npm run db:validate`)。スキーマのほかに、
PFC を 4-4-9 kcal 換算した値と `kcal` の照合をする。許容差は
max(30 kcal, kcal の 8%)。成分表の丸め(0.1g 刻み)と食品表示の補正(食物繊維や
アルコールの扱い)による小幅のずれを吸収しつつ、桁の読み違いのような粗い間違いを
落とすのが狙い。`kcal` は原則、換算値を丸めた値を書く。破綻パターンのテストは
`src/db/recipes/validate.test.ts` と `src/db/recipes/fixtures/broken/`。

## 構成

```
src/app/            画面(Expo Router)
src/db/             DB への接続と読み書き
  app.db            ... ユーザーデータ。src/db/app/ にスキーマ・マイグレーション・
                        読み書き(profiles / plans / planRequest)
  recipes.db        ... 同梱のレシピ。読み取り専用
src/solver/         LP ソルバーのテスト
src/shopping/       買い物リスト抽出(日付範囲の献立を食材名で重複集計)
recipes/            レシピDBの正(YAML。1ファイル1レシピ)
assets/db/          recipes.sql と recipes.db(どちらも生成物)
scripts/            db:validate / db:recipes などの小さな道具
```

## ローカルDBを2つに分ける理由

| | `app.db` | `recipes.db` |
| --- | --- | --- |
| 中身 | プロフィール・献立・リカバリーの状態 | レシピ・食材・手順と栄養素 |
| 書き込み | する | しない(`PRAGMA query_only`) |
| 置き場所 | 端末のドキュメント領域 | アプリに同梱し、初回に複製 |
| 更新 | マイグレーション(`PRAGMA user_version`) | 版つきファイルの差し替え(アプリの更新・配信の両方) |

レシピはユーザーのデータではないので、バックアップ・削除・マイグレーションの対象に
しません。差し替えは `recipes/*.yaml` を直して `npm run db:recipes` を走らせ、
`src/db/recipes/version.ts` の版を上げるだけです。端末側は新しい版のファイルを展開し、
古い版を消します。

アプリを更新しなくても、配信されている新しい版を受け取れます。配信側は `recipes.db` と、
`{version, dbUrl}` を持つ `manifest.json` を置きます。`updateInstalledRecipesDb`
(`src/db/recipes/update.ts` が本体)が manifest の版を手元の版と比べ、新しいときだけ
`dbUrl` を取得して `recipes-<版>.db` として置き、旧版を消します。同版・圏外・404・
壊れたファイルでは何も変えず、いまの DB のまま動きます(オフラインファースト)。
取得先の URL と `fetch` は引数で受け取るので、配信先を決めるのは呼び出し側です。
呼ぶのは `openDatabases()`(`src/db/index.ts`)だけで、レシピDBを開く前に必ず通します。

`app.db` のマイグレーションは `src/db/app/migrations.ts` の配列に SQL を足す形です。
適用済みの版は SQLite 自身の `PRAGMA user_version` に記録します。列名は Drizzle の
スキーマ(`src/db/app/schema.ts`)と揃え、`src/db/schema.test.ts` が突き合わせます。

読み書きの関数は `src/db/app/profiles.ts` と `plans.ts`、エンジンの入力を組み立てるのが
`planRequest.ts` です。クエリは `src/db/app/driver.ts` の口を通すので、テスト
(`node:sqlite`)でも端末(expo-sqlite)でも、同じ Drizzle のクエリを本物の SQLite に
対して流せます。

## エージェント運用

このリポジトリは atomaton で動いています。設定とファイルの置き場所は
[`.github/atomaton/README.md`](.github/atomaton/README.md) を見てください。
