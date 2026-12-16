# データ層

アプリが扱うデータの置き場所は 3 つあり、役割が違います。このページは現行の実装の説明です。なぜこの形にしたかの決定記録は [decisions/148-data-layer.md](decisions/148-data-layer.md) にあります。

```mermaid
flowchart LR
  yaml["recipes/*.yaml<br/>(正)"] -- "npm run db:recipes" --> recipes[("recipes.db<br/>同梱・読み取り専用")]
  r2["R2 の配信<br/>manifest.json + recipes.db"] -. "起動時に新しい版だけ取得" .-> recipes
  screens["画面"] -- "openAppData()" --> data["src/data/<br/>データ層"]
  screens -- "レシピを引く" --> recipes
  data <--> cache[("端末のキャッシュ<br/>konban-data.json")]
  data <-- "同期(サインイン時)" --> drive[("Drive appDataFolder<br/>konban.json")]
  app[("app.db<br/>旧ユーザーデータ")] -- "移行(1回だけ・読むだけ)" --> data
  data --- meta[("konban-meta.json<br/>移行済みの印")]
```

| | recipes.db | app.db | ユーザーデータの JSON |
| --- | --- | --- | --- |
| 中身 | レシピ・食材・手順と栄養素 | 旧プロフィール・献立・パントリー | プロフィール・献立・買い物・パントリー |
| 書くのは | 誰も(生成物。`PRAGMA query_only`) | 移行後は消去だけ | 画面(`openAppData()` 経由) |
| 置き場所 | アプリに同梱し、初回に端末へ複製 | 端末のドキュメント領域(SQLite) | 端末のキャッシュと Drive の `appDataFolder` |
| 更新 | 版つきファイルの差し替え | (もう変わらない) | 画面の保存のたび。端末間はセクション単位でマージ |

## なぜ分けたか

- **レシピはユーザーのデータではない。** バックアップ・削除・マイグレーションの対象にせず、版つきファイルを丸ごと差し替えられるようにするため、ユーザーデータと別の DB にしてあります。
- **ユーザーデータは端末をまたぐ。** SQLite の autoincrement id は 2 台で同じ値を採番して衝突するので、同期する形は UUID の JSON 1 ファイルにしました。Drive の `appDataFolder` はユーザーの Drive のほかのファイルに触れず、要求する権限は `drive.appdata` 1 つです。
- **`app.db` は残して読むだけにした。** すでにここへ保存した端末のデータを失わないための移行元です。画面からはもう書きません。

## recipes.db

- 作り方は [recipes.md](recipes.md)。`src/db/recipes/` が開く側と更新の本体です。版は `src/db/recipes/version.ts` の `RECIPES_DB_VERSION`。
- 端末では `recipes-<版>.db` として置きます。版が上がると新しいファイルを展開して古い版を消します。
- 配信されている新しい版の受け取りは `updateInstalledRecipesDb`(`src/db/recipes/update.ts`)です。`manifest.json` の `{version, dbUrl}` を手元の版と比べ、新しいときだけ `dbUrl` を取得します。同版・圏外・404・壊れたファイルでは何も変えず、いまの DB で動きます(オフラインファースト)。
- 配信先 URL は `src/config.ts` の `recipesManifestUrl`。空なら更新を呼びません。
- `openDatabases()`(`src/db/index.ts`)が「差分更新 → 開く」を 1 回だけこの順で通します(`src/db/startup.ts`)。開いたあとに更新が走ると、開いている版のファイルを更新の掃除が消しにいくためです。
- 献立にはレシピ名と栄養を保存します(`src/plan/view.ts`)。DB の版が上がってレシピが消えても、保存済みの献立の表示は残ります。

## ユーザーデータ(`src/data/`)

画面が呼ぶのは `openAppData()` だけです(`src/data/index.ts`)。プロフィール・献立・買い物・パントリーの関数(`profiles.ts` / `plans.ts` / `pantry.ts`)はすべてここを通ります。

文書は 1 つの JSON(`src/data/document.ts`、`DOCUMENT_VERSION = 2`)で、4 つのセクション `profile` / `plans` / `shopping` / `pantry` に分かれ、セクションごとに更新時刻を持ちます。id はすべて文字列の UUID です。

| ファイル | 役割 |
| --- | --- |
| `document.ts` | 文書の形・版・空の文書。版が違う文書は `null` として扱い、上書きしない |
| `localCache.ts` | 端末のキャッシュ(`konban-data.json`) |
| `drive.ts` | Drive の `appDataFolder` の `konban.json` を読み書きする(Drive API v3) |
| `merge.ts` | 端末と Drive の文書をセクションごとに比べ、更新時刻が新しい側を採る。同時刻は端末側 |
| `auth.ts` / `device.ts` | サインイン。`device.ts` が端末の実装(ファイル・SecureStore・UUID・Google サインイン)を差し込む唯一の場所 |
| `store.ts` | 読み込み・保存・同期・削除・初回の移行の流れ |
| `app.ts` | 画面向けの口。文書を 1 つ覚え、`read` / `write`(1 セクション単位)を返す |
| `legacy.ts` / `meta.ts` | `app.db` からの移行の変換と、移行済みの印 |
| `reset.ts` | 設定の「データを削除」の順 |

### 同期

- サインインしていない(あるいは Expo Go・Web・vitest でサインインが使えない)あいだは、端末のキャッシュだけを読み書きし、Drive を呼びません。
- 保存は端末へ書いてから Drive と同期します。Drive に出られなかったときは `pending` で返し、端末のデータで動き続けます。
- セクション単位のマージにしてあるのは、片方の端末が買い物を、もう片方が献立を編集したときに、遅く書いたほうが相手の変更ごと消さないためです。
- サインインの設定は [google-signin.md](google-signin.md) を見てください。トークンは SecureStore、文書とキャッシュはドキュメント領域です。

### `app.db` からの移行

次が全部成り立つときだけ、1 回だけ `app.db` の行を文書へ写します(`store.ts` の `migrateLegacyOnce`)。

1. 同期先のプロフィールセクションが空(サインインしていない端末はこの条件だけ飛ばす)。
2. 端末のローカル文書が空。
3. `app.db` の `profiles` に行がある。
4. 端末に「移行済み」の印が無い。

- 印は文書ではなく別の `konban-meta.json` に置きます(文書は同期されるので、別端末の印がこの端末の移行を止めてしまうため)。印は `migrated`(写し終えた)と `reconciled`(同期先と突き合わせ終えた)の 2 つです。
- 数値 id はその場で UUID に振り直し、`plans.profile_id` も同じ対応表で写します。移行したあとも `app.db` の行は消さずに残します。
- サインインせずに移行した端末は、初回サインインで Drive にプロフィール・献立があればそちらを採ります。同じ人が 2 人にならないためです。
- 移行の入力は `src/db/app/legacy.ts` が `app.db` を読んで作ります。`src/db/app/planRequest.ts` は保存済みの形をソルバーの入力にするだけで、DB には触れません。

### 削除

設定の「データを削除」は `src/data/reset.ts` の順で行います。(1) `deleteAll` で Drive のファイルと端末のキャッシュを消す。失敗したら `app.db` に触れず、エラーを出す。(2) 成功したら `app.db` の `meal_slots` → `plans` → `profiles` を 1 つのトランザクションで消す。(3) 最後に移行済みの印を消す。逆順だと、Drive の消去に失敗したのに端末だけ空になり、次の同期で古い文書が戻ります。

## app.db(旧)

スキーマは `src/db/app/schema.ts`(`profiles` / `plans` / `meal_slots` / `pantry_items`)、マイグレーションは `src/db/app/migrations.ts` の配列で、適用済みの版は `PRAGMA user_version` に記録します。クエリは `src/db/app/driver.ts` の口を通すので、テスト(`node:sqlite`)でも端末(expo-sqlite)でも同じ Drizzle のクエリが動きます。`src/db/schema.test.ts` がスキーマとマイグレーションの列名を突き合わせます。テーブルを落とすマイグレーションは、移行が全端末に行き渡ったあとの別の仕事です。
