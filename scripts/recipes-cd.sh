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
# 配信先(src/config.ts の recipesManifestUrl)が未設定のときも飛ばす。初回の配信は
# この状態で main へのマージから走り、その実行が配信先を決める。
#
# 前提: 前段で environment.setup_commands(npm ci と npm run db:recipes)が走り、
# 配信物のもとになる assets/db/recipes.db ができていること。
set -euo pipefail

# 下の確認(recipes/ の変更と版の比較)を飛ばす理由。空なら確認する。
skip_gate=''
if [ "${1:-}" = "--republish" ]; then
  # 人が実走を確かめるときの入口。何度流しても同じ内容が上がるだけで害が無い。
  skip_gate='いまの版をそのまま上げ直します(変更と版の比較はしません)。'
else
  # 配信先がまだ決まっていない = 初回の配信。この実行が配信先を決めるので、変更も版も
  # 見ずに配信する。決まっていれば、通常の push は確認を通す(変更が無ければ何もしない)。
  manifest_url="$(node scripts/recipes-release.mjs manifest-url)"
  if [ -z "$manifest_url" ]; then
    skip_gate='配信先が未設定のため、変更の有無と版の比較を見ずに初回の配信を行います。'
  fi
fi

if [ -n "$skip_gate" ]; then
  echo "::notice::$skip_gate"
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

# 配信先はバケットの公開ドメイン(R2 の managed domain)を API から取る。バケットが
# 無ければそこで作られる(初回の配信はここでバケットができる)。`src/config.ts` の
# recipesManifestUrl が設定済みなら、そこから作った URL と一致するかまで見る。
# 未設定なら、入れるための URL をここで notice に出す。
base_url="$(node scripts/recipes-release.mjs base-url)"

node scripts/recipes-release.mjs build --base-url "$base_url"
# バケットが無い・トークンの権限が足りないときはここで失敗する。配信できていない
# ことを黙って隠さない。
node scripts/recipes-release.mjs upload
