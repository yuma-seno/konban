#!/usr/bin/env bash
# アプリビルドの CD(Android の preview APK)。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる。deploy には「変更されたパスで絞る」書き方が無いので、絞り込みはここで
# 行う(recipes-cd.sh と同じ形)。
#
# 流れ: app.json の expo.version が上がっていなければ何もしない → EAS プロジェクトに
# リンク(eas init。projectId はコミットしていないので毎回リンクする)→ このランナー上で
# `eas build --local` により APK を作る → その APK を GitHub の Release に添える。
#
# クラウドビルドを使わないので Expo のビルド枠を消費しない。代わりにビルドの道具は
# ランナーのイメージ(ubuntu-24.04 の Android SDK・NDK・Java 17)から来る。クラウドと
# 違って URL は出ないので、--local の成果物を Release に置いて、実機へ持っていける
# 場所を作る(Releases のページから APK を落としてインストールする)。
#
# 版の管理: eas.json の cli.appVersionSource は remote。versionCode は Expo 側で
# ビルドごとに上がるので、同じ端末へ上書きインストールできる。CI が版を上げた
# 変更をコミットする必要がない。ユーザー向けのバージョン(expo.version)だけは、
# リリースのつもりで app.json を直す人が上げる——それがこのスクリプトの gate。
# preview プロファイルは autoIncrement を持たないので、この呼び出しでは versionCode を
# 上げない(ストア提出のビルドだけが上げる)。
#
# 前提: environment.setup_commands(npm ci と npm run db:recipes)が先に走っていること。
# ビルドの中でも `eas-build-post-install`(npm run db:recipes)が走る。
set -euo pipefail

# 比べる 2 点は scripts/gate-range.sh が決める。HEAD^ HEAD を直に見ないのは、deploy の
# ジョブのチェックアウトが「ジョブが始まった時点」のブランチ先端を取るため(理由と
# 優先順はあのファイルの先頭)。app.json はその 2 点から読む——チェックアウトが進んだ
# ときに、別のコミットの版を比べないため。
. "$(dirname "$0")/gate-range.sh"

changed="$(git diff --name-only "$GATE_BEFORE" "$GATE_AFTER" -- app.json)"
if [ -z "$changed" ]; then
  echo "::notice::app.json に変更が無いため、ビルドは行いません。"
  exit 0
fi

previous="${RUNNER_TEMP:-/tmp}/app.previous.json"
current="${RUNNER_TEMP:-/tmp}/app.current.json"
git show "$GATE_BEFORE:app.json" > "$previous"
git show "$GATE_AFTER:app.json" > "$current"
old="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')).expo.version)" "$previous")"
new="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')).expo.version)" "$current")"
if [ "$old" = "$new" ]; then
  echo "::notice::アプリのバージョンが変わっていない(${old})ため、ビルドは行いません。"
  exit 0
fi
echo "::notice::アプリのバージョンが ${old} から ${new} に上がったので、このランナーで APK をビルドします。"

# トークンの所有者をログに出す(どのアカウントでビルドされるかの記録)。
npx --yes eas-cli@28.2.0 whoami

# projectId は app.json にコミットしていない(初回の eas init が書くものを、deploy の
# チェックアウトは持ち帰れない)。eas init は同じ slug のプロジェクトがあればそれに
# リンクするので、毎回呼んでよい(--force は確認を飛ばすだけ)。
npx --yes eas-cli@28.2.0 init --non-interactive --force

apk="${RUNNER_TEMP:-/tmp}/eas-preview/konban-${new}.apk"
mkdir -p "$(dirname "$apk")"
# --local: EAS のサーバーではなく、このランナーでビルドする。--output の場所に APK が
# 残る。クラウドビルドの完了を待つ --wait は要らない——--local は終わるまで前で走る。
npx --yes eas-cli@28.2.0 build --platform android --profile preview --non-interactive --local --output "$apk"
if [ ! -f "$apk" ]; then
  echo "::error::APK が ${apk} にありません。--output の場所か、ビルドの成否を見てください。" >&2
  exit 1
fi

# APK を人が取れる場所に置く。Releases の 1 ページが版ごとにできる(同じ版で流し直した
# ときは --clobber で差し替える)。GH_TOKEN は deploy のジョブが持っている。
release="preview-v${new}"
gh release view "$release" > /dev/null 2>&1 ||
  gh release create "$release" \
    --target "$(git rev-parse "$GATE_AFTER")" \
    --title "Android preview v${new}" \
    --notes "app.json の expo.version を ${old} から ${new} に上げた push で作った preview APK(eas build --local)。"
gh release upload "$release" "$apk" --clobber
echo "::notice::APK は ${GITHUB_SERVER_URL:-https://github.com}/${GITHUB_REPOSITORY:-}/releases/tag/${release} から落とせます。"
