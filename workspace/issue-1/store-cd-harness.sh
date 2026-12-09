#!/usr/bin/env bash
# スタブで scripts/eas-store-cd.sh の gate を見る。リポジトリには入れない。
set -uo pipefail

repo=/home/runner/work/konban/konban
work=/tmp/store-cd-harness
rm -rf "$work"; mkdir -p "$work/bin" "$work/runner"

cat > "$work/bin/npx" <<'STUB'
#!/usr/bin/env bash
echo "npx $*" >> "$NPX_LOG"
exit "${NPX_EXIT:-0}"
STUB
chmod +x "$work/bin/npx"

pass=0; fail=0
check() { # name expected actual
  if [ "$2" = "$3" ]; then pass=$((pass+1)); echo "ok   $1 ($3)";
  else fail=$((fail+1)); echo "FAIL $1: expected [$2] got [$3]"; fi
}
has() { grep -q -- "$1" "$2" && echo yes || echo no; }

make_repo() { # dir app_prev app_next touched_file
  local dir="$work/$1" prev="$2" next="$3" touched="${4:-app.json}"
  rm -rf "$dir"; mkdir -p "$dir/scripts"
  cp "$repo/scripts/eas-store-cd.sh" "$dir/scripts/"
  printf '%s\n' "$prev" > "$dir/app.json"
  ( cd "$dir" \
    && git init -q . \
    && git add -A && git -c user.email=t@t -c user.name=t commit -qm base \
    && printf '%s\n' "$next" > "$touched" \
    && git add -A && git -c user.email=t@t -c user.name=t commit -qm next )
}

run() { # dir env...  -> exit code; stdout+stderr in $work/out.log, npx calls in $work/npx.log
  local dir="$1"; shift
  : > "$work/npx.log"
  ( cd "$dir" && env -u EXPO_TOKEN -u GOOGLE_SERVICE_ACCOUNT_KEY -u ASC_API_KEY_P8 -u ASC_API_KEY_ID \
      -u ASC_API_KEY_ISSUER_ID PATH="$work/bin:$PATH" NPX_LOG="$work/npx.log" RUNNER_TEMP="$work/runner" \
      "$@" bash scripts/eas-store-cd.sh ) > "$work/out.log" 2>&1
}

v1='{"expo":{"version":"1.0.0"}}'
v2='{"expo":{"version":"1.0.1"}}'

echo "== 1: app.json に変更が無い"
make_repo p1 "$v1" '{"x":1}' other.json
run "$work/p1"; rc=$?; check exit 0 "$rc"
check "npx 回数" 0 "$(wc -l < "$work/npx.log")"
check "notice(app.json に変更が無い)" yes "$(has 'app.json に変更が無い' "$work/out.log")"

echo "== 2: app.json は変わったが版が同じ"
make_repo p2 "$v1" '{"expo":{"version":"1.0.0"},"name":"konban"}' app.json
run "$work/p2"; rc=$?; check exit 0 "$rc"
check "npx 回数" 0 "$(wc -l < "$work/npx.log")"
check "notice(版が同じ)" yes "$(has 'バージョンが変わっていない' "$work/out.log")"

echo "== 3: 版上がり + EXPO_TOKEN なし"
make_repo p3 "$v1" "$v2"
run "$work/p3"; rc=$?; check exit 0 "$rc"
check "npx 回数" 0 "$(wc -l < "$work/npx.log")"
check "notice(EXPO_TOKEN)" yes "$(has 'EXPO_TOKEN' "$work/out.log")"

echo "== 3b: 旧シークレット 4 件だけあっても skip"
run "$work/p3" GOOGLE_SERVICE_ACCOUNT_KEY=x ASC_API_KEY_P8=x ASC_API_KEY_ID=x ASC_API_KEY_ISSUER_ID=x; rc=$?
check exit 0 "$rc"; check "npx 回数" 0 "$(wc -l < "$work/npx.log")"
check "notice(EXPO_TOKEN)" yes "$(has 'EXPO_TOKEN' "$work/out.log")"

echo "== 4: 版上がり + EXPO_TOKEN あり"
run "$work/p3" EXPO_TOKEN=tok; rc=$?; check exit 0 "$rc"
check "npx 回数" 6 "$(wc -l < "$work/npx.log")"
check "whoami" 1 "$(grep -c 'eas-cli@28.2.0 whoami' "$work/npx.log")"
check "init" 1 "$(grep -c 'eas-cli@28.2.0 init' "$work/npx.log")"
check "build" 2 "$(grep -c 'eas-cli@28.2.0 build --platform' "$work/npx.log")"
check "submit" 2 "$(grep -c 'eas-cli@28.2.0 submit --platform' "$work/npx.log")"
check "production プロファイル" 4 "$(grep -c -- '--profile production' "$work/npx.log")"
echo "--- npx の記録"; cat "$work/npx.log"

echo "== 5: EXPO_TOKEN あり + npx が失敗"
run "$work/p3" EXPO_TOKEN=tok NPX_EXIT=1; rc=$?; check exit 1 "$rc"

echo
echo "pass=$pass fail=$fail"
[ "$fail" -eq 0 ]
