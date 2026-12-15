#!/usr/bin/env bash
# ストア用ページ(docs/)の CD。
#
# `.github/atomaton/config.yaml` の `deploy.on_merge` から、main への push ごとに
# 呼ばれる(手動実行は `deploy.on_demand` の `store-republish` から)。deploy には
# 「変更されたパスで絞る」書き方が無いので、絞り込みはここで行う。
# ワークフローファイルを足さないのは、エージェントの資格情報では
# `.github/workflows/**` を書けないため(config.yaml が deploy の置き場)。
#
# 流れ: docs/ も wrangler.jsonc も変わっていなければ何もしない → 変わっていれば Worker へ配る。
# ビルドは無い: wrangler.jsonc の `assets.directory` が docs/ を指していて、
# `wrangler deploy` はその木をそのまま上げる。
#
# `--republish` を付けると、変更の確認を飛ばしていまの版をそのまま上げ直す。
# 人が公開 URL を確かめるときの入口で、何度流しても同じ内容が上がるだけ。
#
# 前提: 前段で environment.setup_commands(npm ci)が走り、認証情報として
# CLOUDFLARE_API_TOKEN と CLOUDFLARE_ACCOUNT_ID が渡っていること。トークンには
# Workers Scripts の書き込み権限が要る(R2 の配信で使っているものと同じトークンなら、
# その権限が付いているかを最初の実行で確かめることになる)。
set -euo pipefail

if [ "${1:-}" = "--republish" ]; then
  echo "::notice::いまの版をそのまま上げ直します(docs/ の変更は見ません)。"
else
  # 比べる 2 点は scripts/gate-range.sh が決める(HEAD^ HEAD を直に見ない理由は
  # あのファイルの先頭)。
  . "$(dirname "$0")/gate-range.sh"

  # その 2 点の差分で絞る。代入を分けてあるのは、git が失敗したときに
  # 「変更なし」と区別なく飛ばさず、そのまま失敗させるため。
  # wrangler.jsonc も見る: Worker の設定だけが変わった push(初回の配信を含む)でも
  # 配らないと、設定を入れたのに Worker ができない。
  changed="$(git diff --name-only "$GATE_BEFORE" "$GATE_AFTER" -- docs wrangler.jsonc)"
  if [ -z "$changed" ]; then
    echo "::notice::docs/ と wrangler.jsonc に変更が無いため、配信は行いません。"
    exit 0
  fi
fi

# 上げられなかったときはここで失敗する。配信できていないことを黙って隠さない。
# 版を書いているのは、assets の解決規則が wrangler の版で変わりうるため
# (scripts/eas-cd.sh が eas-cli の版を書いているのと同じ理由)。
npx --yes wrangler@4.173.1 deploy
