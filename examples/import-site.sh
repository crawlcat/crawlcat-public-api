#!/usr/bin/env bash
set -euo pipefail

: "${CRAWLCAT_API_KEY:?Set CRAWLCAT_API_KEY to your sd_live_ key}"

BASE_URL="${CRAWLCAT_API_BASE:-https://api.crawl.cat/v1}"
SITE_URL="${CRAWLCAT_SITE_URL:-https://example.com}"

curl -sS "${BASE_URL}/sites" \
  -H "Authorization: Bearer ${CRAWLCAT_API_KEY}" \
  -H "Content-Type: application/json" \
  -d "{\"url\": \"${SITE_URL}\"}" | jq .
