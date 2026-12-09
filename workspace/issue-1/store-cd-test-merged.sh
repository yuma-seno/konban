#!/usr/bin/env bash
# scripts/eas-store-cd.sh の gate と「シークレット欠落時の skip」を、git と npx の
# スタブで確かめる。リポジトリの外(/tmp)で走らせる。
set -uo pipefail

repo=/tmp/atomaton-workspace/merged-head
work=/tmp/store-cd-test
rm -rf "$work"
mkdir -p "$work/bin" "$work/temp"
cd "$repo"

# --- スタブ ---
# git: rev-parse は成功、diff は $STUB_DIFF、show は $STUB_PREV を出す。
cat > "$work/bin/git" <<'EOF'
#!/usr/bin/env bash
case "$1" in
  rev-parse) exit 0 ;;
  diff) printf '%s' "${STUB_DIFF:-}" ;;
  show) cat "${STUB_PREV:?}" ;;
  *) echo "stub git: unexpected $*" >&2; exit 99 ;;
esac
EOF
# npx: 呼ばれた引数を記録し、渡された環境変数の指す先を控える。
cat > "$work/bin/npx" <<'EOF'
#!/usr/bin/env bash
echo "npx $*" >> "${STUB_LOG:?}"
case "$1 $3" in
  "--yes whoami") ;;
esac
printf '  GOOGLE_SERVICE_ACCOUNT_KEY_PATH=%s (%s)\n' "${GOOGLE_SERVICE_ACCOUNT_KEY_PATH:-<unset>}" \
  "$( [ -n "${GOOGLE_SERVICE_ACCOUNT_KEY_PATH:-}" ] && head -c 20 "$GOOGLE_SERVICE_ACCOUNT_KEY_PATH" 2>/dev/null || echo missing)" >> "${STUB_LOG:?}"
printf '  ASC_API_KEY_PATH=%s ASC_API_KEY_ID=%s ASC_API_KEY_ISSUER_ID=%s EXPO_ASC_KEY_ID=%s\n' \
  "${ASC_API_KEY_PATH:-<unset>}" "${ASC_API_KEY_ID:-<unset>}" "${ASC_API_KEY_ISSUER_ID:-<unset>}" "${EXPO_ASC_KEY_ID:-<unset>}" >> "${STUB_LOG:?}"
[ "${STUB_NPX_FAIL:-0}" = 1 ] && { echo "stub npx: failing on purpose" >&2; exit 1; }
exit 0
EOF
chmod +x "$work/bin/git" "$work/bin/npx"

# 前のコミットの app.json。版だけ差し替えて使う。
node -e "
const fs=require('fs');
const app=JSON.parse(fs.readFileSync('app.json','utf8'));
for (const v of ['0.1.1','0.1.0']) {
  app.expo.version = v;
  fs.writeFileSync('$work/temp/app.'+v+'.json', JSON.stringify(app,null,2));
}
"

run() { # name expect_status expect_log_lines diff prev secrets
  local name="$1" expect_status="$2" diff="$3" prev="$4" secrets="$5"
  local log="$work/temp/log.$name"
  : > "$log"
  local env_args=(PATH="$work/bin:$PATH" RUNNER_TEMP="$work/temp" STUB_LOG="$log" STUB_DIFF="$diff" STUB_PREV="$prev")
  if [ "$secrets" = partial ]; then
    env_args+=(
      EXPO_TOKEN=fake-token
      GOOGLE_SERVICE_ACCOUNT_KEY='{"type":"service_account"}'
      ASC_API_KEY_P8='-----BEGIN PRIVATE KEY-----stub-----END PRIVATE KEY-----'
      ASC_API_KEY_ID=AB32CZE81F
    )
  elif [ "$secrets" = fail ]; then
    env_args+=(
      EXPO_TOKEN=fake-token
      GOOGLE_SERVICE_ACCOUNT_KEY='{"type":"service_account"}'
      ASC_API_KEY_P8='-----BEGIN PRIVATE KEY-----stub-----END PRIVATE KEY-----'
      ASC_API_KEY_ID=AB32CZE81F
      ASC_API_KEY_ISSUER_ID=f9675cff-f45d-4116-bd2c-2372142cee09
      STUB_NPX_FAIL=1
    )
  elif [ "$secrets" = yes ]; then
    env_args+=(
      EXPO_TOKEN=fake-token
      GOOGLE_SERVICE_ACCOUNT_KEY='{"type":"service_account","project_id":"stub"}'
      ASC_API_KEY_P8='-----BEGIN PRIVATE KEY-----stub-----END PRIVATE KEY-----'
      ASC_API_KEY_ID=AB32CZE81F
      ASC_API_KEY_ISSUER_ID=f9675cff-f45d-4116-bd2c-2372142cee09
    )
  else
    env_args+=(EXPO_TOKEN= ASC_API_KEY_ID= ASC_API_KEY_ISSUER_ID=)
  fi
  local out
  out="$(env -i "${env_args[@]}" bash scripts/eas-store-cd.sh 2>&1)"
  local status=$?
  echo "=== $name: exit=$status (expected $expect_status)"
  echo "$out" | sed 's/^/    /'
  echo "    npx calls: $(grep -c '^npx ' "$log")"
  if [ -s "$log" ]; then sed 's/^/    /' "$log"; fi
  if [ "$status" != "$expect_status" ]; then
    echo "!!! $name: status mismatch"
    return 1
  fi
  return 0
}

fail=0
run no-change 0 "" "$work/temp/app.0.1.0.json" no || fail=1
run same-version 0 "app.json" "$work/temp/app.0.1.1.json" no || fail=1
run version-up-no-secrets 0 "app.json" "$work/temp/app.0.1.0.json" no || fail=1
run version-up-with-secrets 0 "app.json" "$work/temp/app.0.1.0.json" yes || fail=1
run version-up-partial-secrets 0 "app.json" "$work/temp/app.0.1.0.json" partial || fail=1
run version-up-npx-fails 1 "app.json" "$work/temp/app.0.1.0.json" fail || fail=1

echo
if [ "$fail" -eq 0 ]; then echo "ALL OK"; else echo "FAILED"; fi
