#!/usr/bin/env bash
# レシピ配信の CD。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる(手動実行は `deploy.on_demand` の `recipes-republish` から)。
# deploy には「変更されたパスで絞る」書き方が無いので、絞り込みはここで行う。
# ワークフローファイルを足さないのは、エージェントの資格情報では
# `.github/workflows/**` を書けないため(config.yaml が deploy の置き場)。
#
# 流れ: recipes/ が変わっていなければ何もしない → 版が上がったか確かめる
# (上がっていなければ失敗させて手での版上げを促す)→ 配信物を作って R2 へ上げる。
#
# `--republish` を付けると、上の 2 つの確認を飛ばしていまの版をそのまま上げ直す。
#
# 前提: 前段で environment.setup_commands(npm ci と npm run db:recipes)が走り、
# 配信物のもとになる assets/db/recipes.db ができていること。
set -euo pipefail

if [ "${1:-}" = "--republish" ]; then
  # 人が実走を確かめるときの入口。何度流しても同じ内容が上がるだけで害が無い。
  echo "::notice::いまの版をそのまま上げ直します(変更と版の比較はしません)。"
else
  # deploy のチェックアウトは深さ 1 で、前のコミットが無い。版と差分を比べるために
  # 1 つだけ深くする。履歴ごと clone しているときは何もしない。
  if ! git rev-parse --verify -q HEAD^ > /dev/null; then
    git fetch --no-tags --deepen=1 origin
  fi

  # 前のコミットとの差分で絞る。代入を分けてあるのは、git が失敗したときに
  # 「変更なし」と区別なく飛ばさず、そのまま失敗させるため。
  changed="$(git diff --name-only HEAD^ HEAD -- recipes)"
  if [ -z "$changed" ]; then
    echo "::notice::recipes/ に変更が無いため、配信は行いません。"
    exit 0
  fi

  previous_version="${RUNNER_TEMP:-/tmp}/recipes-version.previous.ts"
  git show "HEAD^:src/db/recipes/version.ts" > "$previous_version"
  node scripts/recipes-release.mjs check-version --previous-version-file "$previous_version"
fi

# 配信先(src/config.ts の recipesManifestUrl)が決まるまでは、上げ先が無い。
# バケットができるのは人の手順(designs/cloudflare-r2-setup.md)の後なので、
# それまでは赤くせずに飛ばす。版の確認はその間も毎回走る。
#
# 飛ばすのは「空(未設定)= 終了コード 2」のときだけ。設定はあるのに読めない・
# `.../manifest.json` を指していない・https でない(終了コード 1)は、配信できて
# いないのに緑になるので、飛ばさずに落とす。
manifest_url="$(node scripts/recipes-release.mjs manifest-url)" && manifest_status=0 || manifest_status=$?
if [ "$manifest_status" -eq 2 ]; then
  echo "::notice title=配信先が未設定::src/config.ts の recipesManifestUrl が空のため、配信は行いません。designs/cloudflare-r2-setup.md の最後の手順で公開 URL を入れてください。"
  exit 0
fi
if [ "$manifest_status" -ne 0 ]; then
  echo "::error::配信先(src/config.ts の recipesManifestUrl)が壊れているため、配信しませんでした。上のログの理由を見てください。"
  exit 1
fi

node scripts/recipes-release.mjs build --manifest-url "$manifest_url"
# シークレットが入るまではここで失敗する。配信されていないことを黙って隠さない。
node scripts/recipes-release.mjs upload
