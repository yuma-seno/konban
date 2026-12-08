#!/bin/bash
# Cloudflare R2 自動化の実証スクリプト(トークンがあれば実行できる形)
# 使い方: bash verify.sh with CLOUDFLARE_ACCOUNT_ID / R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY
set -euo pipefail
: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID を設定}"
: "${R2_ACCESS_KEY_ID:?R2_ACCESS_KEY_ID を設定}"
: "${R2_SECRET_ACCESS_KEY:?R2_SECRET_ACCESS_KEY を設定}"

BUCKET=konban-recipes
ENDPOINT="https://$CLOUDFLARE_ACCOUNT_ID.r2.cloudflarestorage.com"

echo "== 1. バケット作成は wrangler(CLOUDFLARE_API_TOKEN で認証)"
echo "   npx wrangler r2 bucket create $BUCKET"

echo "== 2. r2.dev 公開の有効化"
echo "   npx wrangler r2 bucket dev-url enable $BUCKET --force"

echo "== 3. アップロード(S3 互換 API)の動作確認"
if command -v aws >/dev/null 2>&1; then
  aws --endpoint-url "$ENDPOINT" s3 ls "s3://$BUCKET/" --region auto \
    --aws-access-key-id "$R2_ACCESS_KEY_ID" \
    --aws-secret-access-key "$R2_SECRET_ACCESS_KEY"
else
  echo "aws cli が無いためスキップ(実環境では S3 SDK を使う)"
fi
