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
# 証明書・プロビジョニングプロファイル、Android のキーストア)は Expo 側に置く。
# 割り当て済みの資格情報は eas-cli が再利用し、eas.json の submit プロファイルは
# 鍵のパスを 1 つも指さない(docs.expo.dev/submit/android: serviceAccountKeyPath を
# 書かなければ、アプリに割り当てたキーを使う。ASC API キーも dashboard の
# Credentials / `eas credentials` で Expo 側に割り当てる)。
#
# ただし iOS は、配布証明書・プロビジョニングプロファイル・App ID(com.yumaseno.konban)
# を eas-cli が作ろうとする段(Expo 側にまだ無いとき)で Apple の認証が要る。Expo 側
# Credentials への割り当ては「作成済みの資格情報の再利用」に効くだけで、作成の段には
# CI から ASC API キーが渡らないといけない(docs.expo.dev/build/building-on-ci の
# 「Provide an ASC API token for your Apple team」)。non-interactive の CI では
# eas-cli が EXPO_ASC_API_KEY_PATH / EXPO_ASC_KEY_ID / EXPO_ASC_ISSUER_ID の 3 つの
# 環境変数からしか取らず、1 つでも欠けると USER モードになってプロンプトで例外になる。
# issuer ID 付きのチームキーが要る(個別キーは拒否される)。Android はキーストアの
# 作成に Apple 認証が不要なので、ASC 変数は渡さない。
#
# ただし iOS は、`--non-interactive` の提出に ascAppId が要る。値は App Store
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

# バージョンの比較のために前のコミットが要る。deploy のチェックアウトは深さ 1 なので、
# 1 つだけ深くする。履歴ごと clone しているときは何もしない。
if ! git rev-parse --verify -q HEAD^ > /dev/null; then
  git fetch --no-tags --deepen=1 origin
fi

changed="$(git diff --name-only HEAD^ HEAD -- app.json)"
if [ -z "$changed" ]; then
  echo "::notice::app.json に変更が無いため、ストア提出は行いません。"
  exit 0
fi

previous="${RUNNER_TEMP:-/tmp}/app.previous.json"
git show "HEAD^:app.json" > "$previous"
old="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')).expo.version)" "$previous")"
new="$(node -e "console.log(require('./app.json').expo.version)")"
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

# iOS を扱うときだけ、ASC API キーを環境変数で渡す。Expo 側 Credentials への割り当ては
# 「作成済みの資格情報の再利用」で効くが、証明書・プロファイル・App ID の作成の段には
# CI からの ASC API キー(issuer ID 付きのチームキー)が要る(docs.expo.dev/build/
# building-on-ci の「Provide an ASC API token for your Apple team」)。Android は
# キーストアの作成に Apple 認証が不要なので、ASC 変数は渡さない。
# EXPO_APPLE_TEAM_ID / EXPO_APPLE_TEAM_TYPE も 2 つと同じ扱いで必須。ここでは export
# しない——ジョブの環境変数としてそのまま eas-cli に渡る。eas-cli は ASC キーを読んだ
# あと必ずチームを解決するので、2 つのどちらかが無いとプロンプトを出そうとして
# (stdin が TTY でない CI では)即座に落ちる。※個人アカウントでも必ず要る。
if [[ " ${platforms[*]} " == *" ios "* ]]; then
  # 1 つでも欠けていれば、何もせずに終わる(上の notice と同じ扱い)。Android の
  # ジョブには影響しない。
  missing=()
  for name in ASC_API_KEY_P8 ASC_API_KEY_ID ASC_API_KEY_ISSUER_ID EXPO_APPLE_TEAM_ID EXPO_APPLE_TEAM_TYPE; do
    if [ -z "${!name:-}" ]; then
      missing+=("$name")
    fi
  done
  if [ "${#missing[@]}" -gt 0 ]; then
    echo "::notice::iOS のビルドに要るシークレットが未設定(${missing[*]})のため、ビルドも提出も行いません。設定は README の「ストア提出」を見てください。"
    exit 0
  fi

  # 中身で受け取った p8 をファイルにする。eas-cli が読むのはパスなので(#104 で外した
  # 3 つの export と同じ形に戻す。外すと上の「作成の段」で USER モードになり、
  # non-interactive のままでは例外で落ちる)。
  key_dir="${RUNNER_TEMP:-/tmp}/eas-store-keys"
  mkdir -p "$key_dir"
  printf '%s\n' "$ASC_API_KEY_P8" > "$key_dir/asc-api-key.p8"
  export EXPO_ASC_API_KEY_PATH="$key_dir/asc-api-key.p8"
  export EXPO_ASC_KEY_ID="$ASC_API_KEY_ID"
  export EXPO_ASC_ISSUER_ID="$ASC_API_KEY_ISSUER_ID"
fi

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
