# レシピデータ

レシピの**正は `recipes/*.yaml`**(1 ファイル 1 レシピ)です。手で書く SQL はありません。YAML から同梱の `recipes.db` を作り、必要なら R2 から配信します。

```
recipes/*.yaml ──validate──▶ assets/db/recipes.sql ──▶ assets/db/recipes.db (アプリに同梱)
                                                       └─▶ R2 に manifest.json と一緒に配信
```

`assets/db/recipes.sql` と `recipes.db` は生成物で、コミットしません。

## 道具

| ファイル | 役割 |
| --- | --- |
| `scripts/validate-recipes.mjs` | YAML の検証。`npm run db:validate` で単体で走り、`build-recipes-db.mjs` の中からも呼ばれる |
| `scripts/build-recipes-db.mjs` | 検証して `recipes.sql` と `recipes.db` を作る(`npm run db:recipes`)。DB の版は `src/db/recipes/version.ts` の `RECIPES_DB_VERSION` を読む |
| `scripts/recipes-release.mjs` | 配信物(`recipes.db` と `manifest.json`)を作って R2 へ上げる。サブコマンド: `manifest-url` / `check-version` / `base-url` / `build` / `upload` |
| `scripts/recipes-cd.sh` | main への push で呼ばれる配信の CD。`recipes/` に変更があるときだけ動く |

## YAML の書き方

| キー | 必須 | 中身 |
| --- | --- | --- |
| `id` | する | 小文字英数字とハイフン。ファイル名と揃える |
| `name` | する | レシピ名(一食ぶんの献立の名前) |
| `mealType` | する | `breakfast` / `lunch` / `dinner` / `snack` |
| `kcal` | する | 1食ぶんのエネルギー(kcal、整数) |
| `proteinG` / `fatG` / `carbsG` | する | P/F/C(g、小数1位まで) |
| `prepMin` | する | 調理時間(分) |
| `fiberG` / `saltG` | しない | 食物繊維・塩分相当量(g) |
| `tags` | する(空配列可) | 絞り込み用 |
| `ingredients` | する | `{name, g}` の配列。食材名はレシピをまたいで同じ表記に揃える(買い物リストは名前一致で集計する) |
| `steps` | する | 手順の配列 |

知らないキーは検証で落ちます。キーの全体は `scripts/validate-recipes.mjs` の `RECIPE_KEYS` が正です。

## 検証

`npm run db:validate` は、構造(知らないキー・型・範囲)のほかに、PFC を 4-4-9 kcal に換算した値と `kcal` を照合します。許容差は max(30 kcal, kcal の 8%) で、成分表の丸めや食品表示の補正による小幅のずれは通し、桁の読み違いのような粗い間違いを落とします。`kcal` は原則、換算値を丸めた値を書きます。壊れた YAML が落ちることのテストは `src/db/recipes/validate.test.ts` と `src/db/recipes/fixtures/broken/` にあります。

## レシピを変える手順

1. `recipes/*.yaml` を直す(足す・消す)。
2. `npm run db:validate` で検証する。
3. `src/db/recipes/version.ts` の `RECIPES_DB_VERSION` を上げる。生成される DB の `PRAGMA user_version` と同じ値で、ずれは `src/db/schema.test.ts` が落とします。
4. `npm run db:recipes` で DB を作り直し、`npm test` を通す。

端末は新しい版の `recipes-<版>.db` を展開して古い版を消します。仕組みは [data-layer.md](data-layer.md#recipesdb)。

## 配信(Cloudflare R2)

- アプリは起動時に `src/config.ts` の `recipesManifestUrl`(`manifest.json` の URL)を見ます。いまは R2 の公開ドメインの URL が入っており、空に戻すと更新を呼ばず同梱 DB だけで動きます。
- main への push ごとに `scripts/recipes-cd.sh` が呼ばれます(`.github/atomaton/config.yaml` の `deploy.on_merge` の `recipes`)。`recipes/` に変更が無ければ何もしません。変更があって `RECIPES_DB_VERSION` が上がっていなければ失敗して、版上げを促します。
- 配信先が未設定なら、変更も版も見ずに初回の配信を行います。`recipes-cd.sh --republish`(手動実行の `recipes-republish`)は、変更と版の確認を飛ばして、いまの版を上げ直します。
- 配信先の公開ドメインは R2 の API から取ります。`recipesManifestUrl` が設定済みで食い違うときは配信を止めます(CD は `src/config.ts` を書き換えられません)。

バケットの用意とトークンなどの手順は [r2-setup.md](r2-setup.md) にあります。
