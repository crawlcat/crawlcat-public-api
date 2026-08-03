#!/usr/bin/env bash
set -euo pipefail

: "${CRAWLCAT_API_KEY:?Set CRAWLCAT_API_KEY to your sd_live_ key}"

BASE_URL="${CRAWLCAT_API_BASE:-https://api.crawl.cat/v1}"

curl -sS "${BASE_URL}/me" \
  -H "Authorization: Bearer ${CRAWLCAT_API_KEY}" | jq .
