#!/usr/bin/env bash
# deploy の gate が比べる 2 点を GATE_BEFORE / GATE_AFTER に入れる。source するのは
# scripts/eas-cd.sh、scripts/recipes-cd.sh、scripts/store-cd.sh。scripts/eas-store-cd.sh は
# gate を「すでにストアに提出済みの版か」に変えたため、push の差分を見ない(あのファイルの
# 「ここから gate」のコメント)。
#
# ## なぜ HEAD^ HEAD ではいけないか
#
# deploy のジョブは `ref: refs/heads/<branch>` を「ジョブが始まった時点」で解決して
# チェックアウトする。ジョブは宣言順に 1 つずつ走るので、先のジョブがビルドしている
# 間にブランチが進むと、後続のジョブの HEAD は配るはずだったコミットではなくなる。
# run 48813336776 では android-preview が 0.1.5 を 39 分かけてビルドしている間に別の
# merge(#116)が main に入り、後から始まった stores-ios は 60cd742 をチェックアウトして
# 「app.json に変更が無い」と判定した。配るはずだったのは 7538f29。
#
# ## 何を比べるか(優先順)
#
# 1. `ATOMATON_PUSH_BEFORE` / `ATOMATON_PUSH_AFTER` — Atomaton が dispatch した push の
#    両端。これが本来の答えで、push そのものを指す。
# 2. `GITHUB_SHA` — この run が作られた時点の ref の先端。run の作成時に決まり、後続の
#    ジョブが走るまでにブランチが進んでも動かない。deploy は workflow_dispatch で main に
#    対して作られるので、これが配るコミットになる。
# 3. `HEAD^ HEAD` — 手元で走らせたとき(GITHUB_SHA が無いとき)。
#
# **いまは 2 が答えになる。** deploy ジョブの env に 1 の 2 つは載っていない
# (.github/workflows/atomaton-deploy.yml は生成物で、`ATOMATON_PUSH_*` を持つのは
# plan-deploy の step だけ)。1 を使うには workflow の deploy ジョブの env に足す必要が
# あり、config.yaml の deploy エントリに書けるのは name / runs_on / commands / secrets
# だけなので、このリポジトリからは手が届かない。1 が届くようになれば、ここは
# 何も変えずに 1 を使う。
#
# ## 2 の限界
#
# 2 は「run を作った ref の先端」なので、配る ref がそれと違う構成
# (`branches: [develop]` のような)では、そのブランチの代わりに main の先端を比べる。
# deploy のジョブは配る ref をスクリプトに渡さないので、ここからは判別できない。
# そういう構成にするときは 1 の引き回しと一緒に考えること。
#
# ## コミットを手元に持ってくる
#
# チェックアウトは深さ 1 なので、2 のコミットは履歴に無いことがある(上の例では
# 60cd742 だけを持っていて、配るのはその親の 7538f29)。履歴を少しずつ深くして探す。
# SHA を直接 fetch しないのは、リポジトリ側がそれを許しているかを前提にしないため。
# 深くしても見つからなければ HEAD^ HEAD に落ち、warning でそう言う。
#
# なお、ここが決めるのは「比べる 2 点」だけで、ビルドが上げるツリーはチェックアウトした
# もののまま(eas-cli は作業ディレクトリを固めて送る)。チェックアウトが進んだときは、
# 判定した版と上げる版が同じコミットのものではない、という前提でログを読むこと。

# 1 回の fetch で深くするコミット数と、深くする回数の上限。
_DEPLOY_GATE_DEEPEN_STEP=10
_DEPLOY_GATE_DEEPEN_MAX=50

# そのコミットを手元に持ってくる。持ってこられなければ 1 を返す(呼び出し側が決める)。
_deploy_gate_fetch() {
  local target="$1"
  local deepened=0
  # rev-parse で確かめる。cat-file -e に "X^{commit}" を渡すと、X が存在しないときに
  # ^ が「X の親」として解決されて祖父母を見てしまう(X^ と同じ形になる)ので、
  # リビジョンの存在確認は rev-parse --verify -q で行う。
  while ! git rev-parse --verify -q "$target" > /dev/null 2>&1; do
    if [ "$deepened" -ge "$_DEPLOY_GATE_DEEPEN_MAX" ]; then
      return 1
    fi
    git fetch --no-tags "--deepen=${_DEPLOY_GATE_DEEPEN_STEP}" origin
    deepened=$((deepened + _DEPLOY_GATE_DEEPEN_STEP))
  done
  return 0
}

GATE_AFTER="${ATOMATON_PUSH_AFTER:-${GITHUB_SHA:-HEAD}}"
GATE_BEFORE="${ATOMATON_PUSH_BEFORE:-}"

if ! _deploy_gate_fetch "$GATE_AFTER"; then
  echo "::warning::配るコミット ${GATE_AFTER:0:7} がチェックアウトの履歴に無いため、HEAD^ HEAD で判定します。ブランチが進んでいる場合、この判定は配るコミットではなくチェックアウトしたコミットを見ます。"
  GATE_AFTER=HEAD
  GATE_BEFORE=''
fi

# push の始点が渡されていなければ、配るコミットの親を使う。
if [ -z "$GATE_BEFORE" ]; then
  GATE_BEFORE="${GATE_AFTER}^"
fi

if ! _deploy_gate_fetch "$GATE_BEFORE"; then
  echo "::error::gate の比較の起点 ${GATE_BEFORE} を取得できませんでした。deploy のチェックアウトの履歴を深くしても見つかりません。" >&2
  exit 1
fi

# チェックアウトと配るコミットが違うときは、何を比べたのかをログに残す(同じなら黙っている)。
_gate_after_sha="$(git rev-parse "$GATE_AFTER")"
_gate_head="$(git rev-parse HEAD)"
if [ "${_gate_after_sha}" != "${_gate_head}" ]; then
  echo "::notice::チェックアウトは ${_gate_head:0:7} だが、この run が配るコミットは ${_gate_after_sha:0:7}。gate は ${GATE_BEFORE:0:7}..${GATE_AFTER:0:7} で判定します。"
fi

unset _gate_after_sha _gate_head _DEPLOY_GATE_DEEPEN_STEP _DEPLOY_GATE_DEEPEN_MAX
unset -f _deploy_gate_fetch
