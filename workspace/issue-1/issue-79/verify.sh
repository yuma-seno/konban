#!/bin/bash
# Supabase Management API 自動化の実証スクリプト(トークンがあれば実行できる形)
# 使い方: SUPABASE_ACCESS_TOKEN=sbp_... ./verify.sh
set -euo pipefail
API=https://api.supabase.com
H="Authorization: Bearer ${SUPABASE_ACCESS_TOKEN:?SUPABASE_ACCESS_TOKEN を設定}"

echo "== 1. organization の一覧(GET /v1/organizations)"
curl -sS "$API/v1/organizations" -H "$H"

echo; echo "== 2. プロジェクト作成(POST /v1/projects)"
read -rp "organization_slug: " ORG
read -rp "db_pass: " DBPASS
curl -sS -X POST "$API/v1/projects" -H "$H" -H 'Content-Type: application/json' \
  -d "{\"name\":\"konban\",\"organization_slug\":\"$ORG\",\"region\":\"ap-northeast-1\",\"db_pass\":\"$DBPASS\"}"

echo; echo "== 3. プロジェクト一覧(GET /v1/projects) — ref と status を確認"
curl -sS "$API/v1/projects" -H "$H"

echo; echo "== 4. API キーの取得(GET /v1/projects/:ref/api-keys?reveal=true)"
read -rp "project ref: " REF
curl -sS "$API/v1/projects/$REF/api-keys?reveal=true" -H "$H"

echo; echo "== 5. Storage バケット一覧(GET /v1/projects/:ref/storage/buckets)"
curl -sS "$API/v1/projects/$REF/storage/buckets" -H "$H"
