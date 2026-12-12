#!/usr/bin/env bash
# ストア提出の CD(EAS Build + EAS Submit)。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる。deploy には「変更されたパスで絞る」書き方が無いので、絞り込みはここで
# 行う(recipes-cd.sh と同じ形)。
#
# 流れ: app.json の expo.version がすでにストアに提出済みかを EAS に問い合わせる →
# 提出済みならスキップ → EAS プロジェクトにリンク → 各プラットフォームで AAB / IPA を
# 作り(--wait で完了まで待つ)、`eas submit --no-wait` でストアへ登録する。
#
# 版の管理: eas.json の cli.appVersionSource は remote。versionCode と buildNumber は
# production.autoIncrement で Expo 側がビルドごとに上げるので、同じ expo.version で
# もう一度ビルドしても、ストアの versionCode 重複で弾かれない。ユーザー向けの版
# (expo.version)だけは、リリースのつもりで app.json を直す人が上げる——それが
# このスクリプトの gate。
#
# EXPO_TOKEN が未設定のあいだは、notice を出して何もせずに終わる(exit 0)。
# 毎回の merge push が赤くならないようにするため。あれば、失敗はそのまま
# ジョブの失敗になる——提出できていないことを黙って隠さない。
#
# 資格情報(Google のサービスアカウントキー、App Store Connect API キー、iOS の
# 証明書・プロビジョニングプロファイル、Android のキーストア)は Expo 側に置き、この
# スクリプトは 1 つも受け取らない。eas-cli は非対話モードでも、EAS 上に割り当てた ASC
# キーを自分で読んで Apple の認証に使う(AscApiKeyUtils の
# tryAuthenticateAppStoreWithEasAscApiKeyAsync が、キーの中身を GraphQL から、チーム
# ID をキーに紐づく AppleTeam から取り、チーム種別は配布方法から決める)。GitHub Secrets
# に同じキーを置いても二重に持つだけで、`eas credentials` では取り出せない
# (ダウンロードできるのは証明書とプロファイルだけ)。
#
# 例外が 1 つ: EXPO_APPLE_TEAM_ID。キーに Apple チームが紐づいていないと、eas-cli の
# authenticateWithApiKeyAsync が resolveAppleTeamAsync を通り、チーム ID を
# options.teamId → EXPO_APPLE_TEAM_ID → 問い合わせ の順に解決する(28.2.0 の
# build/credentials/ios/appstore/resolveCredentials.js の
# getAppleTeamIdFromEnvironmentOrOptionsAsync)。CI では入力が無いので、問い合わせに
# 進むと prompts.promptAsync が "Input is required, but stdin is not readable." を投げて
# ビルドが落ちる。この値があれば問い合わせない。効くのは Issuer ID ありのチームキーで
# 認証する経路だけで、個人キー(Issuer ID なし)は eas-cli が認証自体を飛ばす
# (「has no Issuer ID (individual key). Skipping authentication with Apple.」)。
# チーム種別の環境変数は要らない——配布方法から
# COMPANY_OR_ORGANIZATION が決まる(SetUpProvisioningProfile.getDerivedTeamTypeForAuthentication)。
# キーにチームが紐づいていればこの値は不要なので、未設定でもここでは止めない(下の notice)。
#
# ただし、Expo 側にまだ無い配布証明書を非対話で作ることは eas-cli がしない
# (SetUpDistributionCertificate.runNonInteractiveAsync が、無ければ落ちる)。初回の
# 資格情報(証明書・プロファイル・App ID)の作成だけは人が 1 回行う(README の
# 「ストア提出」)。Android のキーストアも同じ理由で初回は人の手。
#
# iOS の提出には、`--non-interactive` でも ascAppId が要る。値は App Store
# Connect でアプリを作るまで決まらないうえ環境変数で差し替えられないので、
# eas.json の submit.production.ios.ascAppId に人が入れる。入っていないと iOS の
# 提出だけが eas-cli のメッセージ(Set ascAppId in the submit profile (eas.json)
# or re-run this command in interactive mode.)で落ちる(README の「ストア提出」)。
#
# 前提: environment.setup_commands(npm ci と npm run db:recipes)が先に走っていること。
# ビルド本体は EAS のサーバーで走り、依存はそちらで入れる(eas-build-post-install が
# db:recipes を実行する)。iOS の証明書とプロビジョニングプロファイル、Android の
# キーストアは EAS 側に置かれている前提(初回の `eas build` を人がローカルで 1 回
# 走らせて作る。README の「ストア提出」)。
set -euo pipefail

# 対象プラットフォーム。CI の各ジョブは 1 つだけ渡す(stores-android は android、
# stores-ios は ios)。未設定なら従来どおり両方を順に回す。
case "${EAS_STORE_PLATFORM:-}" in
  "") platforms=(android ios) ;;
  android | ios) platforms=("$EAS_STORE_PLATFORM") ;;
  *)
    echo "::error::EAS_STORE_PLATFORM は android か ios の 1 つを指定してください(未設定なら両方)。指定された値: ${EAS_STORE_PLATFORM}" >&2
    exit 1
    ;;
esac

# ここから gate。eas-cd.sh(preview の APK)とは判定が違う。APK はストアに出ないので
# 「提出済みか」で判定できず、あちらは push の差分と版の比較のまま(scripts/gate-range.sh)。
# こちらは「この版がすでにストアに提出されているか」で判定する。merge が詰まって後続の
# deploy が push の差分を見られないとき(PR #120 の取り消し後の #121 のように)、差分方式
# は版上げを静かに飛ばす。提出済みかは Expo 側の状態で、リポジトリに state ファイルを
# 置く必要がない(main は PR 経由の ruleset で CD がコミットして戻せないため、そもそも
# 置けない)。
#
# 問い合わせ: `eas build:list --platform <p> --distribution store --app-version <版>
# --status finished --json`。appVersion はユーザー向けの版(expo.version)で、
# distribution=store はストア提出のために作ったビルドだけに付く(preview の APK は
# internal なので引っかからない)。--status finished が要る。ビルドは EAS のサーバーで
# 走るので、ジョブがビルド中に取り消されても errored / canceled の記録が EAS 側に残る。
# 状態で絞らないとその記録が「提出済み」と読まれ、その版は二度とビルドも提出もされない
# ——push 差分方式が静かに飛ばしていたのと同じ形を、別の入口で作ってしまう。
# 提出だけが落ちた版も、この問い合わせでは「ビルドが成功している」のでスキップされる。
# 再提出はせず、app.json の expo.version を上げてもらう(notion と README に書いてある)。
# 1 件でも見つかれば、この版はすでにストアに出ている。submit:list には版のフィルタが無い
# (eas-cli 28.2.0 の submit:list の flags は platform・status・limit・offset のみ)ので、
# ビルドの一覧のほうを見る。docs.expo.dev/eas/cli/ の `eas build:list`(--app-version、
# --distribution、--status)と docs.expo.dev/build-reference/app-versions/。

version="$(node -e "console.log(JSON.parse(require('fs').readFileSync('app.json', 'utf8')).expo.version)")"

# トークンの確認。無ければ何もせずに終わる(下の notice と同じ扱い)。提出済みかの
# 問い合わせにもトークンが要るので、gate の前に置く。
if [ -z "${EXPO_TOKEN:-}" ]; then
  echo "::notice::ストア提出に要るシークレット(EXPO_TOKEN)が未設定のため、ビルドも提出も行いません。設定は README の「ストア提出」を見てください。"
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

# トークンの所有者をログに出す(どのアカウントでビルド・提出されるかの記録)。
npx --yes eas-cli@28.2.0 whoami

# projectId は app.json にコミットしていない(eas init が書くものを、deploy の
# チェックアウトは持ち帰れない)。同じ slug のプロジェクトがあればそれにリンクする。
# 提出済みかの問い合わせにもプロジェクトのリンクが要るので、gate の判定の前に init する。
npx --yes eas-cli@28.2.0 init --non-interactive --force

# 対象の各プラットフォームで、提出済みかを確かめてから作って提出する。
for platform in "${platforms[@]}"; do
  submitted="$(npx --yes eas-cli@28.2.0 build:list \
    --platform "$platform" --distribution store --app-version "$version" --status finished --json --non-interactive \
    | node -e "
      let raw = '';
      process.stdin.on('data', (chunk) => { raw += chunk; });
      process.stdin.on('end', () => {
        // --json でも CLI の警告が stdout に混ざることがあるので、JSON の開始点を探す。
        // build:list の答えは配列なので [ を、(外部コマンドが object を返す場合に
        // 備えて) 無ければ { を探す。
        const start = raw.indexOf('[') >= 0 ? raw.indexOf('[') : raw.indexOf('{');
        if (start < 0) { console.log('no'); return; }
        try { console.log(JSON.parse(raw.slice(start)).length > 0 ? 'yes' : 'no'); }
        catch { console.log('no'); }
      });
    ")"

  if [ "$submitted" = "yes" ]; then
    echo "::notice::バージョン ${version} はストア向けのビルドが成功していて(${platform})、提出済みとしてスキップします。提出し直すときは app.json の expo.version を上げてください(提出だけが落ちた版も、版を上げるまで再提出されません)。"
    continue
  fi
  echo "::notice::バージョン ${version} はまだストアに提出されていない(${platform})ので、ビルドと提出を行います。"

  # --wait でビルドの完了まで待つ。提出自体は --no-wait で登録だけして終わる——
  # ビルドの処理とストア側の反映はストア側で進み、ジョブが待つべきものではない。
  # versionCode と buildNumber は eas.json の production.autoIncrement で Expo 側が
  # 自動で上げるので、同じ expo.version の再提出が重複で弾かれない。
  npx --yes eas-cli@28.2.0 build --platform "$platform" --profile production --non-interactive --wait
  npx --yes eas-cli@28.2.0 submit --platform "$platform" --profile production --latest --non-interactive --no-wait
done
