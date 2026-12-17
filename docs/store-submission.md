# ストア提出(クローズドテストまで)

CD がやるのは「ビルドしてストアへアップロードする」ところまで。ストア側のアプリ作成、トラックの設定、テスターの招待、審査への提出・公開は人がやる。ビルドの仕組みは [eas-build.md](eas-build.md)。ストア用の画像と文言は [store-assets/README.md](../store-assets/README.md) と [store-assets/store-copy.md](../store-assets/store-copy.md) にあり、ここには複製しない。

**提出の前に identity を確定する。** `app.json` の `ios.bundleIdentifier` と `android.package` は現在どちらも `com.yumaseno.konban`。ストアに上げたあとは変えられない(別のアプリとして扱われる)。

## 流れ

```mermaid
flowchart TD
    A["人: app.json の identity を確定する"] --> B["人: Play Console でアプリを作る"]
    A --> C["人: App Store Connect でアプリを作り ascAppId を eas.json に入れる"]
    B --> D["人: Google サービスアカウントキーを Expo に割り当てる"]
    C --> E["人: ASC API キーを Expo に割り当てる"]
    D --> F["人: 手元で eas build を 1 回(Android キーストア)"]
    E --> G["人: eas credentials と eas build で iOS 資格情報を 1 回作る"]
    F --> H["人: GitHub Secrets に EXPO_TOKEN を入れる"]
    G --> H
    H --> I["人: app.json の expo.version を上げて main にマージ"]
    I --> J["CD: stores-android と stores-ios が並列でビルドして提出"]
    J --> K["CD: 提出の登録後に git タグ store-platform-v版 を付ける"]
    K --> L["人: Play 内部テストと TestFlight でテスト"]
    L --> M["人: 製品版への昇格・審査への提出"]
```

## 人がやること(この順で)

1. `app.json` の identity を確定する。
2. [Google Play Developer アカウント](https://play.google.com/apps/publish/signup/)を作り、[Play Console](https://play.google.com/apps/publish/) でアプリを作る(Create app)。
3. Google の[サービスアカウントキー](https://expo.fyi/creating-google-service-account)を作り、Expo 側のアプリに割り当てる。ダッシュボードの Credentials → Android → Service credentials の「Google service account key for Expo Submit」、または `npx eas-cli@28 credentials --platform android` で production を選ぶ。`eas.json` に `serviceAccountKeyPath` は無いので、非対話の `eas submit` はこの割り当てたキーを使う([docs.expo.dev/submit/android](https://docs.expo.dev/submit/android/))。割り当て済みなら飛ばす。
4. [Apple Developer Program](https://developer.apple.com/account/) に加入し、[App Store Connect](https://appstoreconnect.apple.com/apps) でアプリを作る。そのアプリの Apple ID(数字。App Information → General Information)を `eas.json` の `submit.production.ios.ascAppId` に入れてコミットする([expo.fyi/asc-app-id](https://expo.fyi/asc-app-id))。環境変数では差し替えられない。無いと iOS の提出だけが落ちる。
5. [App Store Connect API キー](https://expo.fyi/creating-asc-api-key)を作り、Expo 側に割り当てる(`npx eas-cli@28 credentials --platform ios` で production、またはダッシュボードの Credentials → iOS)。割り当て済みなら飛ばす。
6. **資格情報を 1 回だけ人が作る。** CI の `--non-interactive` は、Expo 側に配布証明書や Android のキーストアが無いと止まる(iOS は `MissingCredentialsNonInteractiveError`)。以降の CI は Expo 側の資格情報を使う。

   ```sh
   npx eas-cli@28 credentials --platform ios                    # Build Credentials → production
   npx eas-cli@28 build --platform ios --profile production
   npx eas-cli@28 build --platform android --profile production
   ```
7. GitHub のリポジトリの Secrets に `EXPO_TOKEN` を入れる(下の表)。iOS の提出が「Apple Team ID:」の入力待ちで落ちるときだけ `EXPO_APPLE_TEAM_ID` も入れる。
8. `app.json` の `expo.version` を上げて main にマージする。その push で `stores-android` と `stores-ios` が走り、AAB が Play Console の内部テストへ、IPA が TestFlight へ届く。提出は `--no-wait` で登録するだけなので、ジョブが緑でもストア側の処理は続く(Apple は 10〜15 分)。結果は Expo ダッシュボードの Submissions ページで見る。
9. ストア側でテストする。Play Console は内部テストにテスターを招待する([クローズドテスト](https://support.google.com/googleplay/android-developer/answer/9845334))。App Store Connect は TestFlight で内部テストする([TestFlight](https://docs.expo.dev/submit/testflight/))。製品版への昇格と審査への提出は人の操作。

## CD がやること(`scripts/eas-store-cd.sh`)

- `EXPO_TOKEN` が無いと notice を出して何もせずに終わる(毎回のマージ push を赤くしないため)。あるときの失敗はジョブの失敗になる。
- 「この版をもう提出したか」を git のタグ `store-<platform>-v<版>` で見る。`eas build --local` は EAS にビルドの記録を作らないので `eas build:list` では分からない。タグは提出の登録が済んだあとにだけ付けるので、途中で落ちた実行や取り消された実行は何も残さず、次の push が同じ版をもう一度試す。main は ruleset で CD からコミットできないが、タグはその外なので付けられる。
- 提出し直す(同じ版を上げ直す)ときは `app.json` の `expo.version` を上げる。**提出だけが落ちた版も、版を上げるまで再提出されない。** 急ぐときは手元から `eas submit` を走らせる。
- 手順は `eas init --non-interactive --force` → `eas build --profile production --local --output <成果物>` → `eas submit --path <成果物> --no-wait` → タグを push。

## シークレット

GitHub の **Settings > Secrets and variables > Actions** に置く。値はここにもリポジトリにも書かない。

| 名前 | 使うもの | 中身 | 要る条件 |
| --- | --- | --- | --- |
| `EXPO_TOKEN` | `android-preview`、`stores-android`、`stores-ios`(`config.yaml`) | Expo のアクセストークン([expo.dev/settings/access-tokens](https://expo.dev/settings/access-tokens)) | ビルドと提出に必須。ストア提出のジョブは未設定なら何もせず終わる |
| `EXPO_APPLE_TEAM_ID` | `stores-ios` のみ | Apple の Team ID(10 文字。[developer.apple.com/account](https://developer.apple.com/account) の Membership details) | ASC キーが Issuer ID ありのチームキーで、キーに Apple チームが紐づいていないときだけ。未設定でも止まらない |
| `CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID` | `recipes`、`store` ジョブと `on_demand` の 2 つ | Cloudflare の API トークンとアカウント ID | ストア提出ではなく、レシピDBの配信と `site/` の公開用。[r2-setup.md](r2-setup.md) |

`GOOGLE_WEB_CLIENT_ID` と `GOOGLE_IOS_CLIENT_ID` はビルドの環境変数で、[google-signin.md](google-signin.md) にある。

次の資格情報は GitHub Secrets に置かない。Expo 側に割り当て、eas-cli が自分で読む。

- Google のサービスアカウントキー(`GOOGLE_SERVICE_ACCOUNT_KEY` のような名前では置かない)
- App Store Connect API キー(中身・Key ID・Issuer ID)。`eas credentials` でも取り出せない
- iOS の証明書とプロビジョニングプロファイル、Android のキーストア

`EXPO_APPLE_TEAM_ID` が効くのは Issuer ID ありのチームキーで認証する経路だけ。個人キー(Issuer ID なし)は eas-cli が Apple の認証自体を飛ばすので、この値では何も変わらない。

## プレビュー APK

`android-preview` の APK はストアに出ない。`scripts/eas-cd.sh` が GitHub の Release(`preview-v<版>`)に添えるので、Releases のページから落として実機に入れる。
