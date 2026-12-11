#!/usr/bin/env bash
# アプリのストア提出 CD(EAS Build の production + EAS Submit)。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる。プラットフォームごとにジョブが分かれていて(stores-android と
# stores-ios)、それぞれが EAS_STORE_PLATFORM で 1 つのプラットフォームだけを
# ビルドして提出する。1 つのジョブで両方を --wait で順に待つとジョブの実行時間
# 上限(60分)に当たる——Android のビルド待ちで時間を使い切り、iOS に着手する
# 前に打ち切られた(run 48588539859)。EAS_STORE_PLATFORM が未設定のときは従来
# どおり両方(android ios)を順に回す。gate(版比較)と EXPO_TOKEN の確認は
# ジョブごとに重複して走るが、どちらも単一ジョブ内の判定なので問題ない。
#
# deploy には「変更されたパスで絞る」書き方が無いので、絞り込みはここで行う
# (scripts/eas-cd.sh と scripts/recipes-cd.sh と同じ形)。
#
# 流れ: gate(scripts/eas-cd.sh と同じ。app.json の差分 + expo.version の比較)を
# 通ったら、Android は AAB、iOS はストア向け IPA を EAS で作り、そのまま提出する。
# Android は Play Console の内部テストのトラック、iOS は App Store Connect
# (TestFlight)に届く。**公開はしない**——トラックの設定・テスターの招待・公開は
# ストアコンソールで人が行う(README の「ストア提出」)。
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

# ここから gate。scripts/eas-cd.sh と同じ判定なので、片方だけ直すと APK とストア
# 提出で「ビルドする版か」がずれる。両方そろえて直すこと。

# 比べる 2 点は scripts/gate-range.sh が決める(HEAD^ HEAD を直に見ない理由はあの
# ファイルの先頭)。app.json はその 2 点から読む。
. "$(dirname "$0")/gate-range.sh"

changed="$(git diff --name-only "$GATE_BEFORE" "$GATE_AFTER" -- app.json)"
if [ -z "$changed" ]; then
  echo "::notice::app.json に変更が無いため、ストア提出は行いません。"
  exit 0
fi

previous="${RUNNER_TEMP:-/tmp}/app.previous.json"
current="${RUNNER_TEMP:-/tmp}/app.current.json"
git show "$GATE_BEFORE:app.json" > "$previous"
git show "$GATE_AFTER:app.json" > "$current"
old="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')).expo.version)" "$previous")"
new="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')).expo.version)" "$current")"
if [ "$old" = "$new" ]; then
  echo "::notice::アプリのバージョンが変わっていない(${old})ため、ストア提出は行いません。"
  exit 0
fi
echo "::notice::アプリのバージョンが ${old} から ${new} に上がったので、ストア提出を行います。"

# ここまで gate。

# トークンの確認。無ければ何もせずに終わる(上の notice と同じ扱い)。
if [ -z "${EXPO_TOKEN:-}" ]; then
  echo "::notice::ストア提出に要るシークレット(EXPO_TOKEN)が未設定のため、ビルドも提出も行いません。設定は README の「ストア提出」を見てください。"
  exit 0
fi

# iOS の ASC キーもここには置かない。EAS の割り当てを eas-cli が自分で読む(上のコメント)。

# トークンの所有者をログに出す(どのアカウントでビルド・提出されるかの記録)。
npx --yes eas-cli@28.2.0 whoami

# projectId は app.json にコミットしていない(eas init が書くものを、deploy の
# チェックアウトは持ち帰れない)。同じ slug のプロジェクトがあればそれにリンクする。
npx --yes eas-cli@28.2.0 init --non-interactive --force

# 対象の各プラットフォームで、作ってから提出する。--wait でビルドの完了まで待ってから
# --latest で提出する(--latest が選ぶのは「そのプラットフォームで最新の
# distribution=store のビルド」なので、preview の APK は候補に入らない)。
for platform in "${platforms[@]}"; do
  npx --yes eas-cli@28.2.0 build --platform "$platform" --profile production --non-interactive --wait
  npx --yes eas-cli@28.2.0 submit --platform "$platform" --profile production --latest --non-interactive
done
