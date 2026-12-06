# 配信と課金の環境設定手順書(本人がやること)

この手順書は「コンバン」でレシピ配信(Supabase)とサブスク課金(RevenueCat)を使えるようにするため、**画面で本人がやる作業**を一冊にまとめたものです。コードの変更とシークレットの値の取得以外はこの手順書にありません。書いてある URL は 2026年12月に実際に開いて確認したものです。画面の構成は変わることがあるので、名称が一致しないときは各章末の参照ページで現状を確認してください。

- Supabase の章:所要の目安は初回で1〜2時間。このあと「配信側 CD + manifestUrl 設定」の Issue が切れます。
- RevenueCat の章:所要の目安は半日〜1日(ストア側の契約が絡むため)。このあと「paywall と課金ゲート」の Issue が切れます。

## 0. どちらから始めるか(推奨)

1. **先に Supabase**。アカウントを作ってバケットとキーを取るだけで配信側が組み立てられる状態になり、手間が小さいため。
2. **次に RevenueCat**。App Store Connect と Google Play Console 側の契約・商品作りが手順の大半を占め、レビューや反映の待ち時間が発生するため、先に着手して待たせておくより先に Supabase を済ませる方が手詰まりが起きにくい。

二つは互いに依存しないので、順番を入れ替えても壊れません。

## 1. Supabase(レシピ配信の置き場所)

### 1-1. アカウントとプロジェクトの作成

1. https://supabase.com/dashboard を開き、GitHub アカウントなどでサインアップする(クレジットカード不要)。
2. 「New project」で新規プロジェクトを作る。名前は `konban` など分かりやすいものでよい。データベースのパスワードはこの場で一度だけ表示されるので控えておく。
3. リージョンは選択肢の中から東京(`ap-northeast-1`)など日本に近いものを選ぶ。

参照: https://supabase.com/docs/guides/platform/overview

### 1-2. Storage バケットの作成(公開読み取り)

レシピ DB はアプリが誰でも取れる必要があるので、公開バケットにします。

1. プロジェクトを開き、左サイドバーの「Storage」(URL は `https://supabase.com/dashboard/project/_/storage/buckets`)を開く。
2. 「New bucket」を押し、名前を入れる(例: `recipes`)。
3. 作成時に **Public bucket(公開読み取り)を ON** にして「Create」を押す。
4. このバケットに CI が `recipes-<版>.db` と `manifest.json` を置く。アップロードの実装は次の Issue(CD 側)で行い、手動で置く必要はない。試しに手動で置きたい場合は、バケットを開いて「Upload File」で置ける。

参照: https://supabase.com/docs/guides/storage/buckets/creating-buckets
(バケットの概念と操作の全体は https://supabase.com/docs/guides/storage/quickstart )

### 1-3. CI から使う値の取得

GitHub Secrets に入れるのは次の 3 つです。**命名は本レポの CI 実装(次の Issue)と合わせる**ので、ここでは値の取り方を書きます。

| 入れるもの | 取り方 |
| --- | --- |
| プロジェクト URL(例: `SUPABASE_URL`) | プロジェクトの **Connect** ダイアログ(ダッシュボード上部、URL は `https://supabase.com/dashboard/project/_?showConnect=true`)に URL が表示されます |
| シークレット API キー(例: `SUPABASE_SECRET_KEY`) | **Settings > API Keys**(`https://supabase.com/dashboard/project/_/settings/api-keys/`)を開き、`sb_secret_` で始まるキーを確認(無ければ作成)。**Settings > API という独立ページは現状ありません。キーはすべてこのページにあります** |
| パーソナルアクセストークン(例: `SUPABASE_ACCESS_TOKEN`) | https://supabase.com/dashboard/account/tokens を開き「Generate new token」で発行。CI 用は権限を絞ったトークンが推奨(発行時にスコープを付けられる。絞ったトークンは `sbp_` で始まります) |

**注意(キー体系が変わっています)。** Supabase は `anon` / `service_role` という JWT 型の旧キーを **2027年始に廃止する**と公式に告知しています。今から作るなら `sb_publishable_`(公開用)と `sb_secret_`(秘密用)の新キーを使います。旧 `service_role` キーも現状は併存していて使えますが、新規の設定では新キーを使うのが推奨です。親スレッドで挙げられていた `SUPABASE_SERVICE_ROLE_KEY` の役割は、新キーでは `sb_secret_` キーが担います。

参照:
- キー全般: https://supabase.com/docs/guides/getting-started/api-keys
- パーソナルアクセストークン: https://supabase.com/docs/guides/platform/personal-access-tokens

### 1-4. GitHub Secrets に入れる

1. 本レポ(`yuma-seno/konban`)を開く。
2. **Settings → Secrets and variables → Actions** を開く。
3. 「New repository secret」を押し、Name(例: `SUPABASE_URL`)と Value を入れて「Add secret」。これを上の 3 つの値の分だけ繰り返す。

参照: https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions

### 1-5. 無料枠の範囲と注意

- Storage は無料枠で **1 GB**。レシピ DB(版ごとの `recipes-<版>.db`)は数 MB 級を想定しているので余裕があります。下り通信(egress)は月 5 GB まで。
- アクティブなプロジェクトは無料枠で **2 つまで**。
- **一時停止ポリシー。** 無料プランのプロジェクトは「直近 1 週間にデータベースへの利用リクエストが少ない」と自動で一時停止されます。停止の 1 週間前に警告メールが来ます。アプリが配信を受けていればアクセスが続くため停止しにくいですが、判定基準はデータベースへのリクエストであり、Storage のファイル配信だけでは止められない可能性があります。公開前に放置する場合は、ダッシュボードを開くなどの操作で警告メールに従うだけで回復できます。一時停止しても 1 年は復元できます。
- この書き込みは CI からだけ行い、コードや DB の書き込みを他からしない設計なら、無料枠の範囲で運用できます。

参照:
- 一時停止: https://supabase.com/docs/guides/platform/free-project-pausing
- 料金: https://supabase.com/pricing

## 2. RevenueCat(サブスク課金)

RevenueCat を使うことをここで固定します。理由は、iOS と Android のサブスクを自前のサーバーなしで統合管理でき、月次売上(USD・プラットフォーム手数料引き前)が **$2,500 未満の間は完全無料**で、固定費ほぼゼロの前提と一致すること、Expo 向けの公式 SDK と Paywall 機能が揃っていることです。他の選択肢(Superwall、Adapty など)は機能面でRevenueCatと同型で差が小さく、入れ替える判断材料は現状ありません。ネイティブ SDK の直実装は Apple / Google 両方の購入処理・レシート検証を自分で持つことになり、手間が大きく外れます。

### 2-1. アカウントとプロジェクトの作成

1. https://app.revenuecat.com/signup でアカウントを作る。クレジットカードは必須ではありません(任意)。
2. ダッシュボード(https://app.revenuecat.com )でプロジェクト一覧の「+ Create new project」から新規プロジェクトを作る。名前は `konban` など。
3. プロジェクトには最初から「Test Store」が付いていて、Apple / Google に接続する前に商品と購入フローを試せます(本手順では本番接続を主にします)。

参照: https://www.revenuecat.com/docs/projects/overview

### 2-2. Apple 側の準備(App Store Connect)

商品を作る前に契約面の前提があります。ここが最も手間です。

1. App Store Connect(https://appstoreconnect.apple.com )でアプリが作成済みであること。
2. **Paid Applications Agreement(有料アプリ契約)を最新の状態で締結していること**。「Business(ビジネス)」セクションで確認する。未締結だと IAP のテストができません。
3. 「Tax(税金)」「Banking(銀行)」タブを埋め、銀行口座のステータスが「Clear」になるまで進める。
4. 商品作成:「My Apps」→ アプリ → サイドバーの「Subscriptions」→「+」で **Subscription Group** を作る(例: `Premium`)。
5. グループ内に「+」で **Auto-Renewable Subscription** を作る。
   - Reference Name: 管理用の名前(例: `Premium 月額`)。
   - Product ID: 一度使うと削除しても再利用できないので、命名規則を最初に決める。このアプリでは `konban_premium_1m` を推奨します(1ヶ月のプレミアム)。
6. 期間を **1 month** に設定。
7. 「Subscription Prices」の「+」で価格を設定。既定の通貨で選ぶと全地域に自動換算されます。**月額 500〜800 円の帯に入る日本円の価格ポイントを選んでください**(具体的な段階は価格設定画面で確認できるので、そこで選びます)。
8. **無料体験**は同じページの「Introductory Offers」タブの「+」から設定する。種類は「Free Trial」、期間は 7 日間を推奨。

参照:
- 商品作成の全体: https://www.revenuecat.com/docs/getting-started/entitlements/ios-products
- 開発アカウントの初期設定全般: https://www.revenuecat.com/docs/platform-resources/apple-platform-resources/app-store-connect-setup-guide

### 2-3. Google 側の準備(Google Play Console)

1. Google Play Console(https://play.google.com/console )でアプリが作成済みで、**APK/AAB を 1 つ以上アップロードしていること**(クローズドテストトラックでよい)。商品はアプリのビルドがあると作れます。
2. 「Monetize with Play」→「Products」→「Subscriptions」で購読を作る。
   - Product ID: `konban_premium_1m`(iOS と同じで構いませんが、ストアごとに独立した ID 空間です)。
   - 表示名を入れる。
3. **Base plan(基本プラン)を追加**する。ユーザーは購読そのものではなく base plan を購入します。請求期間を 1 か月、自動更新を選び、価格を設定して **Activate** を忘れずに押す。
4. **無料体験**は base plan の「Add offer」から作る。オファーのフェーズで「Free trial」を選び、期間 7 日間を設定する。
5. 旧課金システム向けの「backwards compatible」設定は、RevenueCat の新 SDK を使うので不要です(ガイドに旧 SDK の場合のみ必要とあります)。

参照: https://www.revenuecat.com/docs/getting-started/entitlements/android-products

### 2-4. アプリを RevenueCat に接続(サービス資格情報)

RevenueCat のダッシュボードで、プロジェクトの「Apps」から各アプリを登録します。

**Apple:**
1. 「Apps」から Apple アプリを追加。入力するのは App 名、Bundle ID、**Shared Secret**、**In-App Purchase Key**。
2. Shared Secret は App Store Connect のアプリ情報ページで発行できる「App-specific shared secret」です。取得手順: https://www.revenuecat.com/docs/service-credentials/itunesconnect-app-specific-shared-secret
3. In-App Purchase Key は App Store Connect で発行するキーです。取得手順: https://www.revenuecat.com/docs/service-credentials/itunesconnect-app-specific-shared-secret/in-app-purchase-key-configuration
4. (推奨)App Store Connect API Key も登録すると、RevenueCat が Apple 側の商品を直接取り込めます。取得手順: https://www.revenuecat.com/docs/service-credentials/itunesconnect-app-specific-shared-secret/app-store-connect-api-key-configuration

**Google:**
1. 「Apps」から Google Play アプリを追加。入力するのは App 名、Package Name、**Service Credentials**。
2. Service Credentials は Google Cloud でのサービスアカウント作成を含む手順です。取得手順: https://www.revenuecat.com/docs/service-credentials/creating-play-service-credentials

接続の全体(どのプラットフォームに何を入れるかの一覧): https://www.revenuecat.com/docs/projects/connect-a-store

### 2-5. 商品の取り込みと Offering / Entitlement

1. ストア接続後、RevenueCat がストアの商品を**取り込み(import)**ます。手順: https://www.revenuecat.com/docs/offerings/products-overview
2. **Entitlement**(アプリ内の「使える状態」)を作り、商品を紐付ける。`premium`(プレミアム全機能)を 1 つで足ります。手順: https://www.revenuecat.com/docs/getting-started/entitlements
3. **Offering**(paywall に出す商品の束)を作り、取り込んだ商品を Package として入れる。手順: https://www.revenuecat.com/docs/offerings/overview
4. (省略可)RevenueCat のリモート Paywall を使うか、アプリ内で自前の paywall を作るかは、次の「paywall と課金ゲート」の Issue で決めます。Paywall 機能の資料: https://www.revenuecat.com/docs/tools/paywalls
5. 商品・Entitlement・Offering の設定画面全体の入口: https://www.revenuecat.com/docs/projects/configuring-products

### 2-6. GitHub Secrets に入れるもの(RevenueCat)

**現時点で必須のシークレットはありません。** RevenueCat のキーは 2 種類あります。

- **Public(SDK)API キー**: アプリごとに自動発行され、ダッシュボードの「API keys」で確認できます。アプリに埋め込む前提の公開キーで、**シークレットではありません**。GitHub Secrets に入れる必要はなく、次の Issue でコードやビルド設定に渡します。
- **Secret API キー**(`sk_` で始まる): サーバーや自動化用。顧客の削除や Entitlement の付与などができるので、GitHub Secrets には入れますが、**それを使う処理(CI やサーバー)ができるときに発行して入れる**のが順序です。ダッシュボードの「API keys」→「+ New secret API key」で発行します。

つまり、RevenueCat 側は 2-1〜2-5 を終えれば、GitHub Secrets の操作は特になしです。次の課金実装 Issue でサーバー側処理が必要になったら、上の手順で発行して `REVENUECAT_SECRET_API_KEY` などの名前で Settings → Secrets and variables → Actions に追加します。

参照(キー全般): https://www.revenuecat.com/docs/projects/authentication

### 2-7. 無料で使える範囲

- 月次売上(MTR・USD 換算・プラットフォーム手数料引き前)**$2,500 未満なら無料**。超えた月だけ売上の 1% が請求されます。
- 月額 500〜800 円のサブスク 1 本なら、MTR $2,500 は月間で数百人規模の有料会員まで無料で運用できます。
- 参照: https://www.revenuecat.com/pricing

## 3. これが終わると何が組めるか

| 章が終わった状態 | 次に切れる Issue |
| --- | --- |
| 1(Supabase)が済むと、バケットとキーが揃う | 「配信側 CD」:`recipes/*.yaml` → 版つき `recipes.db` を CI で作り、Storage に `recipes.db` と `manifest.json` を置く。アプリ側の `updateRecipesDb` は実装済み(`src/db/recipes/update.ts`)なので、`manifestUrl` の設定と接続で配信が動きます |
| 2(RevenueCat)が済むと、商品と Entitlement/Offering が揃う | 「paywall と課金ゲート」:Expo 用 SDK(https://www.revenuecat.com/docs/getting-started/installation/expo )の導入、Entitlement での機能ゲート、リモート Paywall か自前 paywall の実装 |

## 4. 参照リンク一覧(2026年12月時点で確認済み)

- Supabase ダッシュボード: https://supabase.com/dashboard
- Supabase API キー: https://supabase.com/docs/guides/getting-started/api-keys
- Supabase パーソナルアクセストークン: https://supabase.com/docs/guides/platform/personal-access-tokens
- Storage バケット作成: https://supabase.com/docs/guides/storage/buckets/creating-buckets
- Storage クイックスタート: https://supabase.com/docs/guides/storage/quickstart
- 無料プランの一時停止: https://supabase.com/docs/guides/platform/free-project-pausing
- Supabase 料金: https://supabase.com/pricing
- GitHub Secrets: https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions
- RevenueCat サインアップ: https://app.revenuecat.com/signup
- RevenueCat プロジェクト作成: https://www.revenuecat.com/docs/projects/overview
- RevenueCat ストア接続: https://www.revenuecat.com/docs/projects/connect-a-store
- App Store Connect 商品作成: https://www.revenuecat.com/docs/getting-started/entitlements/ios-products
- Google Play Console 商品作成: https://www.revenuecat.com/docs/getting-started/entitlements/android-products
- Apple shared secret: https://www.revenuecat.com/docs/service-credentials/itunesconnect-app-specific-shared-secret
- Apple in-app purchase key: https://www.revenuecat.com/docs/service-credentials/itunesconnect-app-specific-shared-secret/in-app-purchase-key-configuration
- App Store Connect API キー: https://www.revenuecat.com/docs/service-credentials/itunesconnect-app-specific-shared-secret/app-store-connect-api-key-configuration
- Google Play service credentials: https://www.revenuecat.com/docs/service-credentials/creating-play-service-credentials
- RevenueCat API キー: https://www.revenuecat.com/docs/projects/authentication
- 商品の取り込み: https://www.revenuecat.com/docs/offerings/products-overview
- Entitlements: https://www.revenuecat.com/docs/getting-started/entitlements
- Offerings: https://www.revenuecat.com/docs/offerings/overview
- Paywalls: https://www.revenuecat.com/docs/tools/paywalls
- Expo 向け SDK 導入: https://www.revenuecat.com/docs/getting-started/installation/expo
- RevenueCat 料金: https://www.revenuecat.com/pricing
