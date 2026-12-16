#!/usr/bin/env bash
# ストア提出の CD(EAS Build のローカルビルド → EAS Submit)。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる。ジョブはプラットフォームごとに分かれていて(stores-android は
# ubuntu-24.04、stores-ios は xcode-27)、EAS_STORE_PLATFORM が 1 つだけ渡る。
#
# 流れ: この版がすでにストアへ出ていれば何もしない → EAS プロジェクトにリンク
# (eas init。projectId はコミットしていないので毎回リンクする)→ `eas build --local`
# でこのランナー上に AAB / IPA を作る → `eas submit --path` でその成果物を提出する
# → 提出した版をタグに残す。
#
# クラウドビルドを使わないので Expo のビルド枠を消費しない。代わりにビルドの道具は
# ランナーのイメージから来る: ubuntu-24.04 は Android SDK・NDK・Java 17、xcode-27 は
# Xcode 27・CocoaPods・fastlane。クラウドより遅い(依存の取得からやり直す)ので、
# timeout_minutes は config.yaml 側で大きく取ってある。
#
# ## 版の記録(gate)
#
# `eas build --local` は EAS のサーバーにビルドの記録を作らない(eas-cli 28.2.0 は
# --local のとき createBuild を送らず、ジョブをそのままローカルで走らせる)。だから
# 以前の gate(`eas build:list --status finished`)は、この移行のあと何も見つけられず、
# push のたびにビルドと提出を繰り返す——同じ版を出すたびに versionCode だけが増える。
# Expo 側に残るのは「最後に使った versionCode」だけで、それがどの expo.version の
# ものかは CLI から読めない(`eas build:version:get` は buildVersion しか返さず、
# `submit:list` の提出記録は版を持たない)。そこで提出した版は git のタグ
# `store-<platform>-v<version>` として残し、次の push はそのタグを見る。
#
# - 記録するのは提出の登録が済んだあとだけ。途中で落ちた実行(キューの待ちで打ち
#   切られた場合を含む)は何も残さず、次の push が同じ版をもう一度試す。push の差分で
#   判定すると、deploy が詰まって取り消されたときに版上げが静かに飛ぶ(#120 / #121)。
# - main は PR 経由の ruleset で CD からコミットできないが、タグはその ruleset の外に
#   ある(`.github/atomaton/rulesets/main.json` は target: branch)。ブランチを汚さずに
#   「この版は出した」を残せるのはここだけ。
# - 提出し直すときは app.json の expo.version を上げる(タグ名が版なので、版を上げれば
#   新しいタグが要る)。提出だけが落ちた版も、版を上げるまで再提出されない——落ちは
#   Expo ダッシュボードの Submissions ページで見る。
#
# ## versionCode
#
# eas.json の cli.appVersionSource は remote、production は autoIncrement。eas-cli は
# ビルドのたびに、そのプラットフォームの最新 versionCode を Expo から読み、次の値を
# 書き戻す(28.2.0 の resolveRemoteVersionCodeAsync)。read-modify-write なので、同じ
# プラットフォームのビルドを 2 本同時に走らせると同じ値を 2 本が取り、片方がストアに
# 弾かれる。Android と iOS は別のカウンタ(プラットフォームと applicationIdentifier で
# 引く)なので、stores-android と stores-ios を並列に走らせるのは安全。**versionCode を
# 上げる production のビルドを、同じプラットフォームで 2 本同時に走らせないこと(wave を
# 分ける)。** preview プロファイルは autoIncrement を持たないので採番しない
# (`scripts/eas-cd.sh` の android-preview は stores-android と同じ wave にいても競合
# しない)。
#
# 前提: environment.setup_commands(npm ci と npm run db:recipes)が先に走っていること。
# ローカルビルドの中でも `eas-build-post-install`(npm run db:recipes)が走る。iOS の
# 証明書とプロビジョニングプロファイル、Android のキーストアは EAS 側に置かれている
# 前提(初回の `eas build` を人がローカルで 1 回走らせて作る。docs/store-submission.md)。
set -euo pipefail

# 対象プラットフォーム。CI の各ジョブは 1 つだけ渡す(stores-android は android、
# stores-ios は ios)。未設定なら従来どおり両方を順に回す(手元で 1 本ずつ走らせない
# とき用。iOS をビルドするには macOS が要る)。
case "${EAS_STORE_PLATFORM:-}" in
  "") platforms=(android ios) ;;
  android | ios) platforms=("$EAS_STORE_PLATFORM") ;;
  *)
    echo "::error::EAS_STORE_PLATFORM は android か ios の 1 つを指定してください(未設定なら両方)。指定された値: ${EAS_STORE_PLATFORM}" >&2
    exit 1
    ;;
esac

version="$(node -e "console.log(JSON.parse(require('fs').readFileSync('app.json', 'utf8')).expo.version)")"

# トークンの確認。無ければ何もせずに終わる(下の notice と同じ扱い)。gate の問い合わせ
# (git のタグ)には要らないが、ビルドも提出も EXPO_TOKEN 無しでは通らない。
if [ -z "${EXPO_TOKEN:-}" ]; then
  echo "::notice::ストア提出に要るシークレット(EXPO_TOKEN)が未設定のため、ビルドも提出も行いません。設定は docs/store-submission.md を見てください。"
  exit 0
fi

# iOS を含むジョブでは、Apple チーム ID の解決に何が使われるかをログに残す。
# 未設定でもここでは止めない: ASC キーに Apple チームが紐づいていれば値は要らず、
# チームが付いているかどうかはこの環境からは分からない(止めると、正しく設定された
# リポジトリの提出まで飛ばしてしまう)。
case " ${platforms[*]} " in
  *" ios "*)
    if [ -n "${EXPO_APPLE_TEAM_ID:-}" ]; then
      echo "::notice::iOS のビルドと提出は Apple Team ID ${EXPO_APPLE_TEAM_ID} で行います(EXPO_APPLE_TEAM_ID)。"
    else
      echo "::notice::EXPO_APPLE_TEAM_ID が未設定です。Expo 側の ASC キー(Issuer ID ありのチームキー)に Apple チームが紐づいていれば不要です。ビルドが「Apple Team ID:」の入力待ちで落ちる場合は、このシークレットに Apple Developer の Team ID を設定してください。"
    fi
    ;;
esac

# 成果物の置き場。--local のビルドは URL を出さないので、submit に渡すファイルパスを
# 自分で決める。ジョブの外に持ち出す必要はない(提出は同じジョブの中で済む)。
artifacts="${RUNNER_TEMP:-/tmp}/eas-store"
mkdir -p "$artifacts"

# 対象の各プラットフォームで、提出済みかを確かめてから、このランナーで作って提出する。
for platform in "${platforms[@]}"; do
  # 提出済みの記録。タグはリモートにしか置かないので、浅いチェックアウトでも読める
  # ls-remote で見る(git tag は手元に無い)。
  release_tag="store-${platform}-v${version}"
  if [ -n "$(git ls-remote --tags origin "refs/tags/${release_tag}")" ]; then
    echo "::notice::バージョン ${version} は ${platform} として提出済み(${release_tag})なので、ビルドも提出もしません。提出し直すときは app.json の expo.version を上げてください(提出だけが落ちた版も、版を上げるまで再提出されません)。"
    continue
  fi
  echo "::notice::バージョン ${version} はまだストアに提出されていない(${platform})ので、このランナーでビルドして提出します。"

  # トークンの所有者をログに出す(どのアカウントでビルド・提出されるかの記録)。
  npx --yes eas-cli@28.2.0 whoami

  # projectId は app.json にコミットしていない(eas init が書くものを、deploy の
  # チェックアウトは持ち帰れない)。同じ slug のプロジェクトがあればそれにリンクする。
  # ビルドも提出もプロジェクトのリンクを要る。
  npx --yes eas-cli@28.2.0 init --non-interactive --force

  case "$platform" in
    android) artifact="$artifacts/konban-${version}.aab" ;;
    ios) artifact="$artifacts/konban-${version}.ipa" ;;
  esac

  # --local: EAS のサーバーではなく、このランナーでビルドする。--output の場所に
  # 成果物が残る(クラウドビルドのように URL は出ない)。versionCode と buildNumber は
  # この呼び出しの中で Expo 側から取って上がる(先頭の「versionCode」)。
  npx --yes eas-cli@28.2.0 build --platform "$platform" --profile production --non-interactive --local --output "$artifact"
  if [ ! -f "$artifact" ]; then
    echo "::error::ローカルビルドの成果物が ${artifact} にありません。--output の場所か、ビルドの成否を見てください。" >&2
    exit 1
  fi

  # 提出は --path でその成果物を指定する(--latest は EAS 上に記録されたビルドを指す
  # ので、ローカルビルドでは使えない)。--no-wait: 登録だけしてジョブは終わり、ストア
  # 側の処理と反映はジョブの外で進む。
  npx --yes eas-cli@28.2.0 submit --platform "$platform" --profile production --non-interactive --path "$artifact" --no-wait

  # 提出の登録が済んでから記録する。HEAD はこのジョブがビルドしたコミット。
  git push origin "HEAD:refs/tags/${release_tag}"
done
