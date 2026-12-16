# 開発環境

手元でアプリを動かし、コードを読み始めるためのページです。コマンドの一覧は [commands.md](commands.md)、レシピは [recipes.md](recipes.md)、データの保存は [data-layer.md](data-layer.md) にあります。

## 必要なもの

- **Node.js 22 以上。** 同梱レシピDBの組み立て(`scripts/build-recipes-db.mjs`)と、DB のテストが組み込みの `node:sqlite` を使います。
- `npm`(依存は `package-lock.json` で固定。`npm ci` で入れる)。
- `npm test` / `npm run test:e2e` には `chromium`(か `google-chrome`)が要ります。詳しくは [commands.md](commands.md#e2e-の前提)。

## セットアップ

```sh
npm ci
npm run db:recipes   # recipes/*.yaml から同梱レシピDBを作る
npm start            # 開発サーバー(expo start)
```

`npm start` / `npm run ios` / `npm run android` は、前に `db:recipes` が自動で走ります(`pre*` スクリプト)。`assets/db/recipes.db` は生成物で `.gitignore` 済みなので、clone 直後は作られていません。

## Expo Go と development build

| | Expo Go | development build |
| --- | --- | --- |
| 使いどき | 画面・ロジックの確認 | ネイティブモジュールが要るとき |
| Google サインイン | 使えない(「この端末では使えない」になり、データは端末だけで動く) | 使える |
| 作り方 | ストアの Expo Go アプリで QR を読む | `npx expo run:ios` / `run:android`、または EAS の `development` プロファイル |

Google サインイン(`@react-native-google-signin/google-signin`)はネイティブモジュールなので Expo Go では動きません。クライアント ID の渡し方は [google-signin.md](google-signin.md)、EAS のプロファイルは [eas-build.md](eas-build.md) を見てください。

`eas.json` の `development` は `developmentClient: true` ですが、`expo-dev-client` はまだ `package.json` の依存にありません。開発クライアントを EAS で作るときは `npx expo install expo-dev-client` を 1 回走らせます。

## `src/` の構成

```
src/
├─ app/         画面のルート(Expo Router。ファイルが画面)
├─ screens/     ルートから呼ぶ画面の本体(pantry, profile, shopping)
├─ ui/          共通の部品(Shell, TabBar, TodayView, DayView, MonthView, DeclareSheet ほか)
├─ onboarding/  はじめの設定(ようこそ・からだのこと)
├─ settings/    設定画面
├─ nutrition/   栄養の画面と計算(摂取・基準値・充足)
├─ plan/        献立を組む・申告して組み直す・画面に並べる形へひらく
├─ shopping/    買い物リスト(日付範囲の献立を食材名で集計、売り場・買う量)
├─ pantry/      パントリー(在庫・マスタ・残量)
├─ profile/     身体情報から目標 kcal / PFC を見積もる
├─ solver/      献立生成エンジン(YALPS。React Native にも DB にも依存しない純 TS)
├─ data/        データ層。ユーザーデータの保存・同期・移行([data-layer.md](data-layer.md))
├─ db/          DB への接続(recipes.db と旧 app.db)
├─ mascot/      マスコット「つきのこ」(ホームのトップカード)
├─ theme/       色・余白・角丸・タイポのトークン
├─ startup/     入口ガード(起動時の失敗を理由つきの画面にする)
└─ config.ts    アプリの設定値(レシピDBの配信先 `recipesManifestUrl`)
```

レシピの正は `src/` の外の `recipes/*.yaml`、生成物は `assets/db/`、開発用の道具は `scripts/` にあります。

画面を足すときの目安:

- ルート(`src/app/`)は薄く保ち、画面の中身は `screens/`・`onboarding/`・`nutrition/`・`settings/` に置く。画面の部品は react-native-web で描けるので、`npm run screens` や e2e が同じ部品を使う。
- ユーザーデータの読み書きは `openAppData()`(`src/data/`)だけを通す。`app.db` を画面から直接書かない。
- 色や余白は `src/theme/` のトークンを使う。
