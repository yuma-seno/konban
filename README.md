# コンバン

食事最適化アプリ「コンバン」の iOS / Android アプリです。

1ヶ月ぶんの献立を栄養の制約から組み立て、外食や自炊レスで崩れた日は残りの日程で
帳尻を合わせます。ユーザーに求めるのは記録ではなく、提案どおりに食べることだけです。
プロダクトの背景と要求仕様は [Issue #1](https://github.com/yuma-seno/konban/issues/1)
にあります。

## いまの状態

環境構築・基盤、レシピデータ、献立生成エンジン、買い物リスト抽出、レシピDBの差分更新
(受け取り側だけ)、Google サインインと Drive 同期のデータ層(`src/data/`。画面は
`openAppData()` からここだけを見る)が入っています。`app.db` に残るプロフィールと献立は
移行(#148)で読むだけです。画面と課金は未実装で、レシピDBの配信先(Cloudflare R2 の CD)
もまだ繋がっていません。

| 層 | 選択 |
| --- | --- |
| 言語 / UI | React Native + Expo + TypeScript |
| 画面遷移 | Expo Router(`src/app/` 配下のファイルが画面) |
| ローカルDB | expo-sqlite + Drizzle ORM |
| ユーザーデータの同期 | Drive の `appDataFolder` に JSON 1ファイル(平文。`src/data/`) |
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
使います。EAS のビルド設定は `eas.json` にあり、`production` プロファイルは
ストア提出の形です。ただし提出は、ストアのアカウントと `EXPO_TOKEN` が揃うまで
走りません(「[ストア提出](#ストア提出クローズドテストまで)」)。

## 主要コマンド

| コマンド | 何をするか |
| --- | --- |
| `npm start` | 開発サーバーを立てる(`db:recipes` も自動で走る) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint(`eslint-config-expo`) |
| `npm test` | 単体テスト(Vitest。`db:recipes` も自動で走る) |
| `npm run test:e2e` | 起動〜今日のホームの画面 e2e(実ブラウザ。`chromium` が要る。`npm test` にも含まれる) |
| `npm run export` | iOS / Android のバンドルを書き出す(`db:recipes` も自動で走る) |
| `npm run db:validate` | `recipes/*.yaml` の検証だけ走らせる |
| `npm run db:recipes` | YAML を検証し、`assets/db/recipes.sql` と `recipes.db` を作り直す |

CI は `.github/atomaton/config.yaml` の `checks` が回します(`setup_commands` で
`npm ci` と `npm run db:recipes` を先に実行)。

`npm test` には画面の e2e(`e2e/start-to-home.test.ts`)も入ります。画面の部品
(`src/onboarding/screens.tsx`、`src/ui/TodayView.tsx`)を react-native-web で束ねて
実際の chromium に描き、ボタンを押して次の画面が出ることを DOM で確かめるので、
ランナーに `chromium`(か `google-chrome`)が要ります。日本語のフォントは要りません
(文字は豆腐になるが、DOM の文字は変わらない)。

## 実機ビルド(EAS Build)

`eas.json` に 3 つのプロファイルがあります。

| プロファイル | 何が出るか |
| --- | --- |
| `development` | 開発クライアント入りの APK(dev server に繋いで触る) |
| `preview` | Android は APK(iOS はシミュレータ向け)。ストアを通さず実機に直接インストールできる |
| `production` | Android は AAB、iOS はストア配布の IPA。ストアに提出する形 |

```sh
npx eas-cli@28 build --platform android --profile preview
```

初回だけ `npx eas-cli@28 init` で EAS プロジェクトを作ります。手元で上のコマンドを
走らせるとビルドは EAS のサーバーで走りますが、**CI はクラウドビルドを使いません**:
`config.yaml` の `deploy.on_merge` にある 3 つのジョブが、それぞれのランナーで
`eas build --local` を実行し、ストア提出は `eas submit --path` でその成果物を渡します
(Expo のビルド枠を消費しません)。`app.json` の `expo.version` を上げた push で自動的に
走り(`scripts/eas-cd.sh` は push の差分と版の比較、`scripts/eas-store-cd.sh` は
「もうストアに提出した版か」で絞り込みます)、手動で `config.yaml` を編集する必要は
ありません。

| ジョブ | ランナー | 何をするか |
| --- | --- | --- |
| `android-preview` | `ubuntu-24.04` | Android の APK を作り、GitHub の Release(`preview-v<版>`)に添える。実機へ素早く入れるための入口 |
| `stores-android` | `ubuntu-24.04` | Android の AAB を作り、`eas submit --path` で Play Console へ上げる。`EXPO_TOKEN` が未設定のあいだは何もせずに終わる |
| `stores-ios` | `xcode-27` | iOS の IPA を作り、`eas submit --path` で TestFlight へ上げる。資格情報は Expo 側の割り当てを使う。`EXPO_TOKEN` が未設定のあいだは何もせずに終わる。`EXPO_APPLE_TEAM_ID` は ASC キーに Apple チームが紐づいていないときだけ要る(下の「シークレット」) |

`stores-android` と `stores-ios` を分けてあるのは、ローカルビルドが遅く、1 つのジョブで
2 本を順に回すとジョブの実行時間上限に近づくためです。3 つのジョブは同じ wave で
**並列に**走ります(versionCode が競合しない理由は下の「ストア提出」)。timeout は
ローカルビルド用に大きく取ってあります(`config.yaml`。90 / 120 / 120 分)。上限を 120 分
にしてあるのは、リリースの `.github/workflows/release.yml` がデプロイ run を 180 分まで
しか待たないためです。これより長くすると、まだ走っているデプロイをリリースが「失敗」と
報告します。

iOS のランナーが `xcode-27` なのは Xcode の版のためです。Expo SDK 58 の Swift パッケージは
`swift-tools-version: 6.2` を宣言していて、Swift 6.2 のツールチェーン(Xcode 26 以上)を
要します。`macos-15` の既定は Xcode 16.4(Swift 6.1)なので、依存解決で落ちます。

同梱レシピDB(`assets/db/recipes.db`)は生成物で `.gitignore` 済みのため、EAS には
アップロードされません。ビルドの中で `npm run db:recipes` を
`eas-build-post-install` が実行して作ります(`package.json`)。

`development` は `expo-dev-client` を前提にしています。まだ依存に入れていないので、
開発クライアントを使うときに `npx expo install expo-dev-client` を 1 回走らせてください。

## ストア提出(クローズドテストまで)

**提出の前に identity を確定してください。** `app.json` の `ios.bundleIdentifier` と
`android.package` は今は仮の `com.yumaseno.konban` です。ストアに上げたあとは
変えられません(別のアプリとして扱われます)。

CD がやるのは「ビルドしてストアへアップロードする」ところまでです。**ストア側の
アプリ作成は EAS がやりません。** 人が Play Console と App Store Connect で作り、
提出先のアプリが無いと提出の段で落ちます。トラックの設定・テスターの招待・公開も
同じく人の操作です。

`stores-android` と `stores-ios` の gate は「この版をもうストアへ出したか」です
(`scripts/eas-store-cd.sh`)。**`eas build --local` は EAS にビルドの記録を作らない**ので、
以前の問い合わせ(`eas build:list --distribution store --app-version <版>`)は何も
見つけられません。代わりに、提出の登録が済んだ版を git のタグ `store-<platform>-v<版>`
として残し、次の push はそのタグを見てスキップします。記録するのは提出が済んだあとだけ
なので、途中で落ちた実行やキューで打ち切られた実行は何も残さず、次の push が同じ版を
もう一度試します(push の差分で判定すると、deploy が詰まって取り消されたときに版上げが
静かに飛びます)。main は ruleset で CD からコミットできませんが、タグはその外なので
残せます。提出し直す(同じ版をもう一度上げる)ときは `app.json` の `expo.version` を
上げてください。**提出だけが落ちた版も、版を上げるまで再提出されません**(落ちは Expo
ダッシュボードの Submissions ページで見ます)。

`eas.json` の `production.autoIncrement` が `true` なので、versionCode と buildNumber は
ビルドごとに Expo 側が上がります(eas-cli がビルドのたびに最新値を読んで次の値を書き
戻します)。カウンタはプラットフォームごとに別なので、`stores-android` と `stores-ios` を
並列に走らせても競合しません。`android-preview` は preview プロファイルで `autoIncrement`
を持たないため採番しません(値を読むだけで、書き戻すのは版がまだ Expo 側に無い初回だけ
です)。だから同じ Android でも `stores-android` と同じ wave にいて安全です。versionCode を
上げる production のビルドを同じプラットフォームで 2 本同時に走らせると、2 本が同じ値を
読んで片方がストアに弾かれるので、`config.yaml` のストア提出は 1 プラットフォーム 1
エントリです(増やすときは wave を分けてください)。

`eas submit` は `--no-wait` で呼びます: 提出の登録だけしてジョブは終わり、ストア側の
反映(Apple の処理は 10〜15 分)はジョブの外で進みます。提出が落ちたときは Expo
ダッシュボードの Submissions ページにログが出ます(上のとおり、その版の再提出は版上げの
ときになるので、急ぐときは手元から `eas submit` を走らせる)。

`android-preview` の APK はストアに出ないので「提出済みか」で判定できず、push の差分と
版の比較のままです(`scripts/eas-cd.sh` が `scripts/gate-range.sh` を source する)。
`--local` のビルドは URL を出さないので、APK は GitHub の Release(`preview-v<版>`)に
添えます。Releases のページからダウンロードして実機に入れてください。

ストアの資格情報(Google のサービスアカウントキー、App Store Connect API キー、iOS の
証明書・プロビジョニングプロファイル、Android のキーストア)は **Expo 側**に置きます。
GitHub Secrets に置くのは Expo のアクセストークン(`EXPO_TOKEN`)と、iOS の Apple の
チーム ID(`EXPO_APPLE_TEAM_ID`)だけです。eas-cli は、
Expo 側に割り当てた ASC API キーを自分で読んで Apple の認証に使うので
(`AscApiKeyUtils.tryAuthenticateAppStoreWithEasAscApiKeyAsync`。キーの中身は GraphQL
から、チーム ID はキーに紐づく AppleTeam から取ります)、CI に ASC キーを
渡す必要はありません。**ASC キーは `eas credentials` でも取り出せません**
(ダウンロードできるのは証明書とプロファイルだけです)。

`EXPO_APPLE_TEAM_ID` だけは例外です。ASC キーに Apple チームが紐づいていないと、
eas-cli はチーム ID をキーから取れずに「Apple Team ID:」を問い合わせ、非対話の CI では
入力が無いのでビルドが落ちます(expo.dev のダッシュボードからキーを上げたときは、
チームキーに作り直してもチームが付かないことがありました)。この値があれば問い合わせ
ません。条件は下の「シークレット」に書いてあります。

### 人がやること(この順で)

1. `app.json` の identity を確定する。
2. [Google Play Developer アカウント](https://play.google.com/apps/publish/signup/)を作り、
   [Play Console](https://play.google.com/apps/publish/)でアプリを作る(Create app。
   アプリ名・デフォルトの言語・アプリ/ゲームの別・無料/有料を答える)。
3. Google の[サービスアカウントキー](https://expo.fyi/creating-google-service-account)を
   作り、Expo 側のアプリに割り当てる。ダッシュボードなら Credentials → Android →
   アプリの Application identifier → Service credentials の「Google service account key
   for Expo Submit」で Add、CLI なら `npx eas-cli@28 credentials --platform android` で
   production を選び、Google Service Account から Play Store Submissions 用のキーを
   設定する。`eas.json` に `serviceAccountKeyPath` を書かなければ、非対話の
   `eas submit --non-interactive` はこの割り当てたキーを使う
   ([docs.expo.dev/submit/android](https://docs.expo.dev/submit/android/))。
   割り当て済みならこの手順は飛ばす。
4. [Apple Developer Program](https://developer.apple.com/account/)に加入し、
   [App Store Connect](https://appstoreconnect.apple.com/apps)でアプリを作る(New App。
   プラットフォーム・名前・プライマリ言語・Bundle ID・SKU・ユーザーアクセスを答える)。
   そのアプリの **Apple ID**(数字。App Information → General Information)を
   `eas.json` の `submit.production.ios.ascAppId` に入れる
   ([expo.fyi/asc-app-id](https://expo.fyi/asc-app-id))。CI の `eas submit` はこれを読むので、
   無いと iOS の提出だけが eas-cli のメッセージで落ちる。**環境変数では差し替えられない**
   ので、値を決めてコミットする。
5. [App Store Connect API キー](https://expo.fyi/creating-asc-api-key)を作り、Expo 側に
   割り当てる(`npx eas-cli@28 credentials --platform ios` で production を選び、
   App Store Connect: Manage your API Key → 「Set up your project to use an API Key for
   Expo Submit」。ダッシュボードの Credentials → iOS からも同じ)。割り当て済みなら
   この手順は飛ばす。
6. **iOS の資格情報を 1 回だけ作る。** Expo 側にまだ無い配布証明書を非対話で作ることは
   eas-cli がしません(CI の `--non-interactive` では、証明書が無い時点で
   `MissingCredentialsNonInteractiveError` で止まります)。人が 1 回だけ Apple ID で
   ログインして作ります。App ID(`com.yumaseno.konban`)もここで Apple 側に登録されます。

   ```sh
   npx eas-cli@28 credentials --platform ios   # iOS → Build Credentials → production
   npx eas-cli@28 build --platform ios --profile production   # 動作確認を兼ねる
   ```

   Android のキーストアも同じ理由で 1 回だけ要ります
   (`npx eas-cli@28 build --platform android --profile production`)。以降の CI は、
   ここでできた資格情報を Expo 側から取って使います
   ([docs.expo.dev/build/building-on-ci](https://docs.expo.dev/build/building-on-ci/)の
   「Provide an ASC API token for your Apple team」は、資格情報の**修復**が要るときの
   話で、CI から新しく作ることはできません)。

7. リポジトリのシークレットに `EXPO_TOKEN` を入れる(下の表)。ASC キーは要りません。
   iOS の提出が「Apple Team ID:」の入力待ちで落ちるときだけ、Apple Developer の
   Team ID を `EXPO_APPLE_TEAM_ID` としても入れる。
8. `app.json` の `expo.version` を上げて main に merge する。その merge push で
   `stores-android` と `stores-ios` が走り、AAB が Play Console の内部テストへ、
   IPA が TestFlight へ届く。提出の登録は `--no-wait` で行われるので、ジョブが緑に
   なってもストア側の処理が続いている(Apple は 10〜15 分。Expo ダッシュボードの
   Submissions ページで結果を見る)。
9. ストア側でテストする。
   - Play Console: 内部テストにテスターを招待する
     ([クローズドテスト](https://support.google.com/googleplay/android-developer/answer/9845334))。
     製品版へ昇格させるのは人の操作。
   - App Store Connect: TestFlight で内部テストする。ビルドの処理に 10〜15 分かかる
     ([TestFlight](https://docs.expo.dev/submit/testflight/))。審査に出すのは人の操作。

### シークレット

| 名前 | 中身 |
| --- | --- |
| `EXPO_TOKEN` | Expo のアクセストークン([expo.dev/settings/access-tokens](https://expo.dev/settings/access-tokens)) |
| `EXPO_APPLE_TEAM_ID` | iOS の提出で使う Apple のチーム ID(10 文字。[developer.apple.com/account](https://developer.apple.com/account) の Membership details)。**ASC キーが Issuer ID ありのチームキーで、かつキーに Apple チームが紐づいていないときだけ**要る。`stores-ios` にだけ渡す |

`EXPO_TOKEN` が未設定のあいだは、ジョブは notice を出して何もせずに終わります(毎回の
merge push を赤くしないため)。あれば、失敗はそのままジョブの失敗になります。
`EXPO_APPLE_TEAM_ID` は未設定でもジョブを止めません(キーにチームが紐づいていれば不要な
ため)。未設定のときは notice を出し、設定されていればその値でビルドと提出を行うことを
ログに残します。

ASC API キー(中身・Key ID・Issuer ID)は GitHub Secrets に置きません。eas-cli が
Expo 側の割り当てから自分で読むためです(上と `scripts/eas-store-cd.sh` のコメント)。
`GOOGLE_SERVICE_ACCOUNT_KEY` も同じ理由で置きません。`eas.json` の submit プロファイルも
鍵のパスを指さないので、CI で空のパスを読んで提出が落ちることもありません。

Apple の **Team ID** だけは例外で `EXPO_APPLE_TEAM_ID` として渡します。これはキーの
中身ではなく、eas-cli が非対話でキーから解決できないときに問い合わせに代えて読む値です
(28.2.0 の `resolveAppleTeamAsync`: `options.teamId` → `EXPO_APPLE_TEAM_ID` →
「Apple Team ID:」の問い合わせ、の順)。**効くのは Issuer ID ありのチームキーで認証する
経路だけ**です。個人キー(Issuer ID なし)は eas-cli が Apple の認証自体を飛ばすので
(「has no Issuer ID (individual key). Skipping authentication with Apple.」)、この値では
変わりません。チーム種別(`EXPO_APPLE_TEAM_TYPE`)は要りません——配布方法から
`COMPANY_OR_ORGANIZATION` が決まります(`SetUpProvisioningProfile` の
`getDerivedTeamTypeForAuthentication`)。

`eas credentials` の「Credentials.json: Upload/Download」で降ってくるのは、配布証明書と
プロビジョニングプロファイルだけです。ASC API キーを取り出す操作は eas-cli にありません
(ダウンロードの対象にも入っていません)。eas-cli は Expo の GraphQL からキーの中身を
読んで使いますが、それはコマンドとして外に出る口ではありません。ASC キーが要るのは
Expo 側の資格情報を**修復**するときだけで、そのときは CI ではなく人の端末で
`EXPO_ASC_*` を渡して 1 回走らせます。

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
src/data/           データ層。同期する JSON 1ファイルと、画面が使う読み書き
src/db/             DB への接続
  app.db            ... 旧ユーザーデータ。src/db/app/ にスキーマ・マイグレーション。
                        画面はもう書かない(#148 の移行と、設定の削除だけが触る)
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

クエリは `src/db/app/driver.ts` の口を通すので、テスト(`node:sqlite`)でも
端末(expo-sqlite)でも、同じ Drizzle のクエリを本物の SQLite に対して流せます。

ユーザーデータの読み書きは `src/data/` が持ちます。画面が呼ぶのは `openAppData()` で、
プロフィール・献立・買い物・パントリーの関数(`profiles.ts` / `plans.ts` / `pantry.ts`)は
すべてそこを通ります。`app.db` に残っているプロフィールと献立を書く画面はありません。
エンジンの入力を組み立てる `src/db/app/planRequest.ts` は、保存してある形を受け取って
エンジンの入力にするだけで、DB には触れません。

サインインの実装は `src/data/device.ts` にあります。`@react-native-google-signin/google-signin`
を使う本物の実装(`googleSignInProvider`)が差し替え口に入っていて、development build
でない環境(vitest・Web・Expo Go)やクライアント ID が未設定のときは
`unavailableSignIn`(「この端末では使えない」を返す)に落ちます。そのあいだデータは端末の
キャッシュだけで動きます。`app.db` からの移行は決定文書(§4)の条件が揃ったときだけ
1回だけ走り、移行済みの印は文書とは別の `konban-meta.json` に置きます。

### Google サインインの設定(秘密値はリポジトリに入れない)

development build で Google サインインを有効にするには、Google Cloud で OAuth クライアント
を作り、クライアント ID を development build に渡します。**クライアント ID は公開値**
(秘密鍵ではない)ですが、環境ごとに違う値をリポジトリに固定しないため、`app.json` の
`extra` は空文字でコミットしてあり、build 時に環境変数から上書きします
(`app.config.js` が `GOOGLE_WEB_CLIENT_ID` / `GOOGLE_IOS_CLIENT_ID` を `extra` に写す)。

1. [Google Cloud Console](https://console.cloud.google.com/apis/credentials)で OAuth
   同意画面を作る(External、アプリ名・サポートメール)。
2. OAuth クライアント ID を 2 つ作る:
   - **Web アプリケーション**(Android のサインインで使うサーバーのクライアント ID。
     承認済みのリダイレクト URI は不要)。この値を `GOOGLE_WEB_CLIENT_ID` に渡す。
   - **iOS**(Bundle ID `com.yumaseno.konban`)。この値を `GOOGLE_IOS_CLIENT_ID` に渡す。
     同時に発行される **iOS の URL スキーム**(`com.googleusercontent.apps.<id>` で始まる
     反転値)を `ios.infoPlist` の `CFBundleURLSchemes` に足す —
     development build では `app.json` の `plugins` に
     `["expo-router"]` の代わりに
     `["expo-router", ["@react-native-google-signin/google-signin", { "iosUrlScheme": "<反転値>" }]]`
     を書くと config plugin が Info.plist に入れてくれる。
3. Android は OAuth クライアントを 1 つ作る(Application type: Android、パッケージ名
   `com.yumaseno.konban`、SHA-1 は `eas credentials` で出る開発用証明書のフィンガープリント)。
   このクライアント ID をコードに渡す必要はない(ネイティブ側がパッケージ名で解決する)。
4. 値の渡し方(build ごとに。変数名は `GOOGLE_WEB_CLIENT_ID` と `GOOGLE_IOS_CLIENT_ID`):
   - 手元:プロジェクト直下の `.env` に書く(Expo が build 時に読む。**コミットしない**)
     か、`GOOGLE_WEB_CLIENT_ID=... npx expo run:[ios|android]` のように渡す。
   - EAS:`eas secret:create --name GOOGLE_WEB_CLIENT_ID --value ...`(local ではなく
     environment 指定で)置くと、EAS のビルドジョブに環境変数として渡り、
     `app.config.js` が `extra` に写す。`eas.json` に値を書く必要はないし、
     **`EXPO_PUBLIC_` を付けない**(`EXPO_PUBLIC_` は JS バンドルへの埋め込み用で、
     この値はネイティブの configure に渡すものなので経路が違う)。
5. Drive への書き込みには `drive.appdata` の権限が要る。`src/data/device.ts` の
   `googleSignInProvider` が scope を 1 つだけ要求する(`DRIVE_APPDATA_SCOPE`)。同意画面に
   出るのはその 1 つだけなので、広げないこと。

実機での確認手順:

1. 設定を済ませ、`npx expo run:ios` / `npx expo run:android` で development build を作る。
   クライアント ID が届いていない(環境変数が無い)と、「Googleでつづける」を押したときに
   「この端末ではまだ Google サインインを使えません」が出ます — そのときは `.env` や
   EAS のシークレットの変数名(`GOOGLE_WEB_CLIENT_ID` / `GOOGLE_IOS_CLIENT_ID`)を確認してください。
2. ようこそ画面の「Googleでつづける」を押す → Google の同意画面が出る。承認すると
   画面が初回設定に進む。
3. 設定 → アカウントでサインイン状態が見える。サインアウトして、もう一度
   「Googleでつづける」で同意画面がもう出ることを確認する。
4. アプリを一度消して起動し直し、サインインの状態が消えていること(トークンは SecureStore、
   キャッシュは文書領域)と、「アカウントを作らずに始める」でサインインなしでも端末内で
   動くことを確認する。

## エージェント運用

このリポジトリは atomaton で動いています。設定とファイルの置き場所は
[`.github/atomaton/README.md`](.github/atomaton/README.md) を見てください。
