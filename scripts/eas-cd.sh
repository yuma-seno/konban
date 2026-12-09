#!/usr/bin/env bash
# アプリビルドの CD(EAS Build)。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる。deploy には「変更されたパスで絞る」書き方が無いので、絞り込みはここで
# 行う(recipes-cd.sh と同じ形)。
#
# 流れ: app.json の expo.version が上がっていなければ何もしない → EAS プロジェクトに
# リンク(eas init。projectId はコミットしていないので毎回リンクする)→ EAS で
# Android の APK を作る(--wait で完了まで待ち、URL をログに出す)。
#
# 版の管理: eas.json の cli.appVersionSource は remote。versionCode は Expo 側で
# ビルドごとに上がるので、同じ端末へ上書きインストールできる。CI が版を上げた
# 変更をコミットする必要がない。ユーザー向けのバージョン(expo.version)だけは、
# リリースのつもりで app.json を直す人が上げる——それがこのスクリプトの gate。
#
# 前提: environment.setup_commands(npm ci と npm run db:recipes)が先に走っている
# こと。ビルド本体は EAS のサーバーで走り、依存はそちらで入れる
# (eas-build-post-install が db:recipes を実行する)。
set -euo pipefail

# 下の確認(バージョンの比較)のために前のコミットが要る。deploy のチェックアウトは
# 深さ 1 なので、1 つだけ深くする。履歴ごと clone しているときは何もしない。
if ! git rev-parse --verify -q HEAD^ > /dev/null; then
  git fetch --no-tags --deepen=1 origin
fi

changed="$(git diff --name-only HEAD^ HEAD -- app.json)"
if [ -z "$changed" ]; then
  echo "::notice::app.json に変更が無いため、ビルドは行いません。"
  exit 0
fi

previous="${RUNNER_TEMP:-/tmp}/app.previous.json"
git show "HEAD^:app.json" > "$previous"
old="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')).expo.version)" "$previous")"
new="$(node -e "console.log(require('./app.json').expo.version)")"
if [ "$old" = "$new" ]; then
  echo "::notice::アプリのバージョンが変わっていない(${old})ため、ビルドは行いません。"
  exit 0
fi
echo "::notice::アプリのバージョンが ${old} から ${new} に上がったので、EAS ビルドを行います。"

# トークンの所有者をログに出す(どのアカウントでビルドされるかの記録)。
npx --yes eas-cli@28.2.0 whoami

# projectId は app.json にコミットしていない(初回の eas init が書くものを、deploy の
# チェックアウトは持ち帰れない)。eas init は同じ slug のプロジェクトがあればそれに
# リンクするので、毎回呼んでよい(--force は確認を飛ばすだけ)。
npx --yes eas-cli@28.2.0 init --non-interactive --force

# 完了まで待つ(--wait)。APK の URL はこのジョブのログと Expo ダッシュボードに出る。
npx --yes eas-cli@28.2.0 build --platform android --profile preview --non-interactive --wait
