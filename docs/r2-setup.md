# Cloudflare R2 の初期セットアップ

**いつ必要か:** レシピDBの配信を始める前に 1 回だけ。済んでいれば読まなくてよい。
**いまの状態:** 公開 URL は `src/config.ts` の `recipesManifestUrl` に入っている(セットアップ済み)。
**誰がやるか:** リポジトリの管理者(Cloudflare アカウントと GitHub Secrets を操作できる人)。エージェントや CI はやらない。

レシピDB(`recipes-<版>.db` と `manifest.json`)の配信先を Cloudflare R2 にする。人がやるのは下の 3 手順だけ。バケットの作成、公開 URL の有効化、オブジェクトのアップロードは CD(`scripts/recipes-cd.sh`)が行う。

CD が共通で使う値は次のとおり。変えない。

| 何 | 値 |
| --- | --- |
| バケット | `konban-recipes` |
| バケットの場所 | `apac`(`locationHint`。最初の作成でしか指定できず、あとから変えられない) |
| オブジェクトキー | `recipes-<版>.db`、`manifest.json`(`{version, dbUrl}`) |
| 公開 URL | `https://pub-<ID>.r2.dev`([r2.dev サブドメイン](https://developers.cloudflare.com/r2/buckets/public-buckets/)) |
| GitHub Secrets | `CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID` |

`manifest.json` の形は `src/db/recipes/update.ts` が読む。公開 URL はバケットを作るまで分からないので、`src/config.ts` の `recipesManifestUrl` は最初の配信のあとに入れる。

## 1. Cloudflare アカウントを作り、R2 を有効にする

https://dash.cloudflare.com でアカウントを作る。ログインしたら **Storage & databases > R2 > Overview** を開き、表示されるチェックアウトを完了して R2 のサブスクリプションを追加する。無料枠の範囲で使う場合も、この登録は要る。

無料枠はストレージ 10 GB/月、Class A 100 万リクエスト/月、Class B 1000 万リクエスト/月で、下り転送は無料([料金](https://developers.cloudflare.com/r2/pricing/))。R2 の始め方は [R2 の始め方](https://developers.cloudflare.com/r2/get-started/) にある。

## 2. R2 を読み書きできる API トークンを発行し、アカウント ID を控える

[API トークン](https://dash.cloudflare.com/profile/api-tokens/)を開き、**Create token > Start from scratch** で作る。

- ポリシーは **Account** で、対象に自分のアカウントを入れる。
- 権限は **Workers R2 Storage: Edit**。Edit は読み取りを含み、バケットの作成、公開ドメインの有効化、オブジェクトの PUT をこれで行う。
- 作成後に表示されるトークンを控える。表示はこの一度だけ。

アカウント ID は [アカウント ID の確認先](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/)の手順でコピーする(ダッシュボードの検索で `Copy account ID`、または **Workers & Pages** の **Account Details**)。

トークンの作り方は [API トークンの作り方](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)、権限の名前は [API トークンの権限一覧](https://developers.cloudflare.com/fundamentals/api/reference/permissions/) にある。

## 3. GitHub Secrets に 2 つ登録する

このリポジトリの **Settings > Secrets and variables > Actions > New repository secret** で、次の 2 つを入れる。

- `CLOUDFLARE_API_TOKEN`:手順 2 のトークン
- `CLOUDFLARE_ACCOUNT_ID`:手順 2 のアカウント ID

ここまでで、トークンとアカウント ID の準備は終わり。バケットは最初の配信でできる。

## バケットの作成から先は CD がやる

バケットは配信スクリプトが作る。`scripts/recipes-cd.sh` は `node scripts/recipes-release.mjs base-url` を呼び、そこで次の順に進む。

1. `GET .../r2/buckets/konban-recipes/domains/managed` を読む
2. 404(バケットが無い)なら `POST .../r2/buckets` で `konban-recipes` を `locationHint: apac` 付きで作り、読み直す
3. 公開が無効なら `PUT .../domains/managed` に `{"enabled": true}` を送って有効にする
4. `build` が `recipes-<版>.db` と `manifest.json` を作り、`upload` が 2 つを PUT する

バケットを宣言するファイル(IaC)は置かない。deploy の run ごとに適用の状態が残らず、2 回目の適用が同名バケットで失敗するため。バケットの実在は上の 2 が保証する。PR #88 の「人がマージ後にやること」にあったバケット作成の手順(旧 2)は、これで廃止した。

`src/config.ts` の `recipesManifestUrl` が空のうちは、main へのマージの push そのものが初回の配信になる。`scripts/recipes-cd.sh` は配信先が未設定のとき、`recipes/` の変更と版の比較を見ずに配信する(その実行が配信先を決めるため)。シークレットを持つ deploy のジョブが、バケット作成 → 公開ドメインの有効化 → アップロードまでを一続きで行う。ログの notice に `https://pub-<ID>.r2.dev/manifest.json` が出るので、その URL を `src/config.ts` の `recipesManifestUrl` に入れる。空でなくなると、アプリは起動時に `manifest.json` を読み、`dbUrl` から `recipes-<版>.db` を取る(`src/db/recipes/update.ts`)。

手動の `recipes-republish`(Actions > Atomaton Deploy > Run workflow、`gh workflow run atomaton-deploy.yml -f target=recipes-republish`)は、変更も版の比較も見ずにいまの版を上げ直す入口として残る。`recipesManifestUrl` が設定されたあとは、`recipes/` を変えない push では何も上がらない。

配信は `curl -s https://pub-<ID>.r2.dev/manifest.json` が `{"version":N,"dbUrl":"..."}` を返すことで確かめられる。

確かめられていないのは 2 つ。バケット作成の API がこのトークンの権限で通るか、既にあるバケットへの作成がどの形で返るか(409 とエラーコードを想定している)。作成が失敗したときは、スクリプトが状態コードと応答の body をログに出す。読み直しが通ればそのまま配信を続けるので、応答の形が想定と違っても初回は止まらない。場所は best-effort で、`apac` が保証されるわけではない。実際の値は作成の応答(`result.location`)にログとして出る。

r2.dev はレート制限つきで、本番向けの URL ではない。固定費ゼロを優先して今はこれを使い、本番公開の段でカスタムドメインに差し替える。

## 課金(RevenueCat)

未導入。`package.json` に RevenueCat の SDK(`react-native-purchases`)は入っておらず、R2 の配信とは関係しない。課金を入れるときに別のページで書く。
