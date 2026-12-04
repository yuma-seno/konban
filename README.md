# コンバン

食事最適化アプリ「コンバン」の iOS / Android アプリです。

1ヶ月ぶんの献立を栄養の制約から組み立て、外食や自炊レスで崩れた日は残りの日程で
帳尻を合わせます。ユーザーに求めるのは記録ではなく、提案どおりに食べることだけです。
プロダクトの背景と要求仕様は [Issue #1](https://github.com/yuma-seno/konban/issues/1)
にあります。

## いまの状態

環境構築と基盤だけが入っています。献立生成・レシピDBの中身・課金・同期は未実装です。

| 層 | 選択 |
| --- | --- |
| 言語 / UI | React Native + Expo + TypeScript |
| 画面遷移 | Expo Router(`src/app/` 配下のファイルが画面) |
| ローカルDB | expo-sqlite + Drizzle ORM |
| LPソルバー | YALPS |
| 状態管理 / 課金 / 同期 | Zustand / RevenueCat / Supabase(いずれも未導入) |

## 開発の始め方

Node.js 22 以上が必要です(同梱DBの組み立てに `node:sqlite` を使います)。

```sh
npm ci
npm run db:recipes   # assets/db/recipes.sql から同梱レシピDBを作る
npm start
```

実機で見るときは Expo Go、ネイティブモジュールを足したあとは development build を
使います。EAS のビルド設定とストア提出はまだ入れていません。

## 主要コマンド

| コマンド | 何をするか |
| --- | --- |
| `npm start` | 開発サーバーを立てる(`db:recipes` も自動で走る) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint(`eslint-config-expo`) |
| `npm test` | 単体テスト(Vitest) |
| `npm run export` | iOS / Android のバンドルを書き出す(`db:recipes` も自動で走る) |
| `npm run db:recipes` | 同梱レシピDBを作り直す |

CI は `.github/atomaton/config.yaml` の `checks` が回します(`setup_commands` で
`npm ci` と `npm run db:recipes` を先に実行)。

## 構成

```
src/app/            画面(Expo Router)
src/db/             DB への接続
  app.db            ... ユーザーデータ。src/db/app/ にスキーマとマイグレーション
  recipes.db        ... 同梱のレシピ。読み取り専用
src/solver/         LP ソルバーのテスト
assets/db/          recipes.sql(同梱DBの元)と、そこから作る recipes.db
scripts/            db:recipes などの小さな道具
```

## ローカルDBを2つに分ける理由

| | `app.db` | `recipes.db` |
| --- | --- | --- |
| 中身 | プロフィール・献立・リカバリーの状態 | レシピと栄養素 |
| 書き込み | する | しない(`PRAGMA query_only`) |
| 置き場所 | 端末のドキュメント領域 | アプリに同梱し、初回に複製 |
| 更新 | マイグレーション(`PRAGMA user_version`) | アプリの更新と一緒に差し替え |

レシピはユーザーのデータではないので、バックアップ・削除・マイグレーションの対象に
しません。差し替えは `assets/db/recipes.sql` を直して `npm run db:recipes` を走らせ、
`src/db/recipes/version.ts` の版を上げるだけです。端末側は新しい版のファイルを展開し、
古い版を消します。

`app.db` のマイグレーションは `src/db/app/migrations.ts` の配列に SQL を足す形です。
適用済みの版は SQLite 自身の `PRAGMA user_version` に記録します。

## エージェント運用

このリポジトリは atomaton で動いています。設定とファイルの置き場所は
[`.github/atomaton/README.md`](.github/atomaton/README.md) を見てください。
