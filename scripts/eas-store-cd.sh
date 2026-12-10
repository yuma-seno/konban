#!/usr/bin/env bash
# アプリのストア提出 CD(EAS Build の production + EAS Submit)。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる。deploy には「変更されたパスで絞る」書き方が無いので、絞り込みはここで
# 行う(scripts/eas-cd.sh と scripts/recipes-cd.sh と同じ形)。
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
# 証明書・プロビジョニングプロファイル、Android のキーストア)はすべて Expo 側に
# 置く。CI が受け取るのは EXPO_TOKEN だけで、eas.json の submit プロファイルは
# 鍵のパスを 1 つも指さない(docs.expo.dev/submit/android: serviceAccountKeyPath を
# 書かなければ、アプリに割り当てたキーを使う。ASC API キーも dashboard の
# Credentials / `eas credentials` で Expo 側に割り当てる)。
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

# トークンの所有者をログに出す(どのアカウントでビルド・提出されるかの記録)。
npx --yes eas-cli@28.2.0 whoami

# projectId は app.json にコミットしていない(eas init が書くものを、deploy の
# チェックアウトは持ち帰れない)。同じ slug のプロジェクトがあればそれにリンクする。
npx --yes eas-cli@28.2.0 init --non-interactive --force

# 各プラットフォームで、作ってから提出する。--wait でビルドの完了まで待ってから
# --latest で提出する(--latest が選ぶのは「そのプラットフォームで最新の
# distribution=store のビルド」なので、preview の APK は候補に入らない)。
for platform in android ios; do
  npx --yes eas-cli@28.2.0 build --platform "$platform" --profile production --non-interactive --wait
  npx --yes eas-cli@28.2.0 submit --platform "$platform" --profile production --latest --non-interactive
done
