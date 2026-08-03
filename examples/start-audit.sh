#!/usr/bin/env bash
set -euo pipefail

: "${CRAWLCAT_API_KEY:?Set CRAWLCAT_API_KEY to your sd_live_ key}"
: "${CRAWLCAT_SITE_ID:?Set CRAWLCAT_SITE_ID to a site UUID from GET /v1/sites}"

BASE_URL="${CRAWLCAT_API_BASE:-https://api.crawl.cat/v1}"

curl -sS -X POST "${BASE_URL}/sites/${CRAWLCAT_SITE_ID}/audits" \
  -H "Authorization: Bearer ${CRAWLCAT_API_KEY}" \
  -H "Content-Type: application/json" | jq .
