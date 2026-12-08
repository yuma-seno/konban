# Cloudflare R2 の初期セットアップ

レシピDB(`recipes-<版>.db` と `manifest.json`)の配信先を Cloudflare R2 にする。人がやるのは下の 3 手順で、シークレットが入った後のバケット作成は 4 つ目の節にまとめた。

IaC と CD が共通で使う値は次のとおり。変えない。

| 何 | 値 |
| --- | --- |
| バケット | `konban-recipes` |
| オブジェクトキー | `recipes-<版>.db`、`manifest.json`(`{version, dbUrl}`) |
| 公開 URL | `https://pub-<ID>.r2.dev`(r2.dev サブドメイン) |
| GitHub Secrets | `CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID` |

`manifest.json` の形は `src/db/recipes/update.ts` が読む。公開 URL はバケットを作るまで分からないので、`src/config.ts` の `recipesManifestUrl` は最後の手順で入れる。

## 1. Cloudflare アカウントを作り、R2 を有効にする

https://dash.cloudflare.com でアカウントを作る。ログインしたら **Storage & databases > R2 > Overview** を開き、表示されるチェックアウトを完了して R2 のサブスクリプションを追加する。無料枠の範囲で使う場合も、この登録は要る。

無料枠はストレージ 10 GB/月、Class A 100 万リクエスト/月、Class B 1000 万リクエスト/月で、下り転送は無料([料金](https://developers.cloudflare.com/r2/pricing/))。R2 の始め方は [R2 の始め方](https://developers.cloudflare.com/r2/get-started/) にある。

## 2. R2 を読み書きできる API トークンを発行し、アカウント ID を控える

[API トークン](https://dash.cloudflare.com/profile/api-tokens/)を開き、**Create token > Start from scratch** で作る。

- ポリシーは **Account** で、対象に自分のアカウントを入れる。
- 権限は **Workers R2 Storage: Edit**。Edit は読み取りを含み、`infra/r2/` の Terraform はこれでバケットを作り、状態を読む。
- 作成後に表示されるトークンを控える。表示はこの一度だけ。

アカウント ID は [アカウント ID の確認先](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/)の手順でコピーする(ダッシュボードの検索で `Copy account ID`、または **Workers & Pages** の **Account Details**)。

トークンの作り方は [API トークンの作り方](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)、権限の名前は [API トークンの権限一覧](https://developers.cloudflare.com/fundamentals/api/reference/permissions/) にある。

## 3. GitHub Secrets に 2 つ登録する

このリポジトリの **Settings > Secrets and variables > Actions > New repository secret** で、次の 2 つを入れる。

- `CLOUDFLARE_API_TOKEN`:手順 2 のトークン
- `CLOUDFLARE_ACCOUNT_ID`:手順 2 のアカウント ID

ここまでで、トークンとアカウント ID の準備は終わり。

## バケットの作成から先(シークレットが入った後の 1 回だけ)

バケットは `infra/r2/main.tf` に宣言してある。Terraform を選んだ理由はファイル先頭のコメントにある。シークレットを入れた人が、次のコマンドで 1 回だけ作る。状態ファイルは実行した人の手元に置き、リポジトリには入れない。

```sh
export CLOUDFLARE_API_TOKEN=...         # 手順 2 のトークン
export TF_VAR_cloudflare_account_id=... # 手順 2 のアカウント ID

terraform -chdir=infra/r2 init     # 初回は registry から provider を取る
terraform -chdir=infra/r2 apply
```

認証情報がなくても `terraform -chdir=infra/r2 init && terraform -chdir=infra/r2 validate` は通る。バケットがまだ無い間は、この 2 つで宣言の正しさを確かめる。

バケットができたら公開設定を有効にする。**R2 > konban-recipes > Settings > Public Development URL > Enable**([公開バケット](https://developers.cloudflare.com/r2/buckets/public-buckets/))。`https://pub-<ID>.r2.dev` が発行される。

その URL の末尾に `/manifest.json` を足したものを `src/config.ts` の `recipesManifestUrl` に入れる。空でなくなると、アプリは起動時に `manifest.json` を読み、`dbUrl` から `recipes-<版>.db` を取る(`src/db/recipes/update.ts`)。

配信は `curl -s https://pub-<ID>.r2.dev/manifest.json` が `{"version":N,"dbUrl":"..."}` を返すことで確かめられる。オブジェクトを置くのは CD の仕事なので、最初のアップロードが済むまでは 404 になる。

r2.dev はレート制限つきで、本番向けの URL ではない。固定費ゼロを優先して今はこれを使い、本番公開の段でカスタムドメインに差し替える。

## 課金(RevenueCat)

このドキュメントの対象外。課金はリリース準備の段で別に用意する。
