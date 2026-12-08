# レシピ配信のセットアップ手順(最小版・Cloudflare R2)

レシピ配信のために Cloudflare R2 を用意します。**あなたがやることは下の 3 手順だけ**です。バケット作成・公開設定・ファイルのアップロードは、こちらがあなたの API トークンで認証して自動化します。

(Supabase は使いません。2026-12-08 に R2 への乗り換えを決定済み — 静的ファイル配信のみの用途で、IaC が完全に書けること、無料枠に自動停止ポリシーが無いことが理由です。)

RevenueCat(課金)は**今は何もしないでください**。リリース準備の段で改めて出します。

## 今やること(3 手順)

1. **アカウントを作り R2 を有効にする** — https://dash.cloudflare.com でサインアップし、「Storage & databases > R2」でサブスクリプションを追加する。無料枠(ストレージ 10 GB/月・下り転送無料)の範囲で使えますが、**カードの登録だけ必要**です。表示は https://developers.cloudflare.com/r2/get-started/
2. **R2 API トークンを発行する** — R2 の Overview ページで「Account Details > API Tokens > Manage」からトークンを作る。権限は「Object Read & Write」を選び、表示された **Access Key ID** と **Secret Access Key** をコピーする(Secret Access Key はこの一度きりの表示)。アカウント ID も同じ Overview ページに表示されます。参照: https://developers.cloudflare.com/r2/api/tokens/
3. **GitHub Secrets に入れる** — このリポジトリの Settings → Secrets and variables → Actions →「New repository secret」で、次の 3 つを入れる。
   - `CLOUDFLARE_ACCOUNT_ID`:アカウント ID(手順 2 のページに表示)
   - `R2_ACCESS_KEY_ID`:手順 2 の Access Key ID
   - `R2_SECRET_ACCESS_KEY`:手順 2 の Secret Access Key

以上で終わりです。以降はこちらでやります(次の「CD 配線」のサブ Issue で実装します)。

## 済んだらこちらがやること(自動化の内容)

トークンを受け取ったあと、こちらが次を自動で実行します。人の操作は要りません。

- **バケット作成**:`npx wrangler r2 bucket create konban-recipes`(名前は小文字・数字・ハイフンのみ)。参照: https://developers.cloudflare.com/r2/buckets/create-buckets/
- **公開設定**:`npx wrangler r2 bucket dev-url enable konban-recipes` で `https://pub-<id>.r2.dev` の公開 URL を有効にする。参照: https://developers.cloudflare.com/r2/buckets/public-buckets/
- **ファイルの配置**:CI が S3 互換 API で `recipes-<版>.db` と `manifest.json` をアップロードする(エンドポイントは `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`)。アプリは `manifest.json` の `dbUrl` を読む実装済みで、URL が R2 に差し替わるだけです。
- **将来の本番化**:r2.dev はレート制限付きの開発用 URL なので、公開前にカスタムドメインへ差し替えます。ドメインを Cloudflare に追加して `wrangler r2 bucket domain connect` で接続するだけです(ドメインが決まったときにやります)。

参照(料金・無料枠): https://developers.cloudflare.com/r2/pricing/

## リリース準備段でやること(RevenueCat・概要のみ)

課金はリリース準備の段まで不要です。そのときに詳細な手順書を改めて出すので、今は何もしないでください。そのときの流れは次のとおりです。

1. **Developer 登録**:App Store Connect と Google Play Console のアカウント(有料アプリ契約を含む)。
2. **サブスク商品作成**:月額(500〜800 円帯)+ 無料体験 7 日間を両ストアに作る。
3. **RevenueCat 連携**:RevenueCat のアカウント・プロジェクト作成 → 各ストアの接続情報を登録。
4. **キー**:公開 SDK キー(アプリに埋め込む)を取得。GitHub Secrets に必須のものは無い。
