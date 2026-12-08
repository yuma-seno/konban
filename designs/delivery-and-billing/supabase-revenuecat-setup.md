# Supabase セットアップ手順(最小版)

レシピ配信のために Supabase を用意します。**あなたがやることは下の 3 手順だけ**です。プロジェクト作成・Storage バケット作成・キーの取得は、こちらが Supabase Management API(あなたのトークンで認証)で自動化します。

RevenueCat(課金)は**今は何もしないでください**。リリース準備の段で改めて出します(この文書の末尾に概要があります)。

## 今やること(3 手順)

1. **アカウントを作る** — https://supabase.com/dashboard でサインアップする(GitHub アカウントで可。クレジットカード不要)。
2. **Access Token を発行する** — https://supabase.com/dashboard/account/tokens を開き「Generate new token」。表示はこの一度きりなので、その場でコピーする。スコープを聞かれたら「Organization projects(Read and write)」「API Keys(Read)」「API Key Secrets(Read)」を付けると安全(付けずに発行しても動きます)。
3. **GitHub Secrets に入れる** — このリポジトリの Settings → Secrets and variables → Actions →「New repository secret」。Name は `SUPABASE_ACCESS_TOKEN`、Value は手順 2 のトークン。

以上で終わりです。以降はこちらでやります(次の「プロジェクト作成〜CD 配線」のサブ Issue で実装します)。

参照(トークン): https://supabase.com/docs/guides/platform/personal-access-tokens

## 済んだらこちらがやること(自動化の内容)

トークンを受け取ったあと、こちらが次を自動で実行します。人の操作は要りません。

- **プロジェクト作成**:`POST https://api.supabase.com/v1/projects`(リージョンは東京 `ap-northeast-1`)。組織がまだ無い場合は `POST /v1/organizations` で先に作る。データベースパスワードはこちらで生成する。
  参照: https://supabase.com/docs/reference/api/v1-create-a-project
- **プロジェクト URL の確定**:`https://<ref>.supabase.co`(ref は `GET /v1/projects` の応答から取る)。
- **キーの取得**:`GET https://api.supabase.com/v1/projects/<ref>/api-keys?reveal=true` で CI 用の秘密キー(`sb_secret_` で始まる)を取得する。無い場合は同じ API で作成する。このキーは GitHub 側でこちらが設定するので、あなたは扱わない。
  参照: https://supabase.com/docs/reference/api/v1-get-project-api-keys
- **Storage バケット作成**:Management API には作成エンドポイントが無いため、上で取得した秘密キーで Storage API を呼んで作る(公開読み取りの `recipes` バケット)。公式ドキュメントの作成手順(クライアントライブラリ)と同じもの。
  参照: https://supabase.com/docs/guides/storage/buckets/creating-buckets
- **ファイルの配置**:CI が `recipes-<版>.db` と `manifest.json` をバケットに置く(次のサブ Issue の CD 実装)。

無料枠で運用できます(Storage 1 GB・アクティブなプロジェクト 2 つまで。1 週間データベースへのアクセスが無いと自動停止されるが、警告メールが来てから復旧操作で戻せる)。
参照: https://supabase.com/docs/guides/platform/free-project-pausing

## リリース準備段でやること(RevenueCat・概要のみ)

課金はリリース準備の段まで不要です。そのときに詳細な手順書を改めて出すので、今は何もしないでください。そのときの流れは次のとおりです。

1. **Developer 登録**:App Store Connect と Google Play Console のアカウント(有料アプリ契約を含む)。
2. **サブスク商品作成**:月額(500〜800 円帯)+ 無料体験 7 日間を両ストアに作る。
3. **RevenueCat 連携**:RevenueCat のアカウント・プロジェクト作成 → 各ストアの接続情報を登録。
4. **キー**:公開 SDK キー(アプリに埋め込む)を取得。GitHub Secrets に必須のものは無い。
