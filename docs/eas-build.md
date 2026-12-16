# EAS ビルド

実機に入れるビルドの種類と、CI がビルドを作る仕組み。ストアへの提出は [store-submission.md](store-submission.md)。

## プロファイル

`eas.json` の `build` に 3 つある。

| プロファイル | 配布 | Android | iOS |
| --- | --- | --- | --- |
| `development` | `internal`(`developmentClient: true`) | APK | シミュレータ向け |
| `preview` | `internal` | APK | シミュレータ向け |
| `production` | `store`(`autoIncrement: true`) | AAB(`app-bundle`) | ストア配布用(`simulator: false`) |

`submit.production` は Android がトラック `internal`、iOS が `ascAppId`(App Store Connect のアプリ ID)。`cli.appVersionSource` は `remote` で、versionCode と buildNumber は Expo 側が持つ。

`development` は開発クライアント(`expo-dev-client`)を前提にしているが、`package.json` の依存にはまだ入っていない。使うときに `npx expo install expo-dev-client` を 1 回走らせる。

手元から作る例(ビルドは EAS のサーバーで走る):

```sh
npx eas-cli@28 init                                        # 初回だけ。EAS プロジェクトを作る
npx eas-cli@28 build --platform android --profile preview
```

同梱レシピDB(`assets/db/recipes.db`)は生成物で Git に入らない。ビルドの中で `eas-build-post-install`(`package.json`。中身は `npm run db:recipes`)が作る。

## CI のビルド(CD)

CI は EAS のクラウドビルドを使わない。`.github/atomaton/config.yaml` の `deploy.on_merge` にある 3 つのジョブが、それぞれのランナーで `eas build --local` を走らせる(Expo のビルド枠を消費しない)。`app.json` の `expo.version` を上げて main に入れた push が引き金になる。

| ジョブ | ランナー | timeout | スクリプト | 結果 |
| --- | --- | --- | --- | --- |
| `android-preview` | `ubuntu-24.04` | 90 分 | `scripts/eas-cd.sh` | preview の APK を GitHub の Release(`preview-v<版>`)に添える |
| `stores-android` | `ubuntu-24.04` | 120 分 | `scripts/eas-store-cd.sh`(`EAS_STORE_PLATFORM=android`) | production の AAB を作り、`eas submit --path` で Play Console へ |
| `stores-ios` | `xcode-27` | 120 分 | `scripts/eas-store-cd.sh`(`EAS_STORE_PLATFORM=ios`) | production の IPA を作り、`eas submit --path` で TestFlight へ |

3 つは同じ wave で並列に走る。`EXPO_TOKEN` を全部が使い、`stores-ios` だけ `EXPO_APPLE_TEAM_ID` も使う([シークレット表](store-submission.md#シークレット))。

- **いつ走るか(`android-preview`)**: `scripts/gate-range.sh` が決めた 2 点の間で `app.json` の `expo.version` が上がっていたときだけ。上がっていなければ何もしない。APK は Releases のページから落として実機に入れる(`--local` のビルドは URL を出さない)。
- **いつ走るか(`stores-*`)**: その版が提出済みでないとき。判定は git のタグ `store-<platform>-v<版>` で、提出の登録が済んだあとにだけ付く。詳細は [store-submission.md](store-submission.md)。
- **versionCode**: `production` だけが `autoIncrement` を持つ。カウンタはプラットフォームごとに別なので、Android と iOS が並列でも競合しない。同じプラットフォームの production ビルドを 2 本同時に走らせると同じ値を読んで片方がストアに弾かれるので、増やすときは wave を分ける。
- **timeout の上限**: 120 分。`.github/workflows/release.yml` がデプロイ run を 180 分までしか待たないため、これより長くするとリリースがまだ走っているデプロイを失敗と報告する。
- **iOS のランナーが `xcode-27` の理由**: Expo SDK 58 の Swift パッケージが Swift 6.2(Xcode 26 以上)を要し、`macos-15` の既定の Xcode 16.4 では依存解決で落ちるため。
- **eas-cli の版**: スクリプトは `eas-cli@28.2.0` に固定している。
