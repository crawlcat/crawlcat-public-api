#!/usr/bin/env bash
set -euo pipefail

: "${SPEECHDUB_API_KEY:?Set SPEECHDUB_API_KEY to your sd_live_ key}"

BASE_URL="${SPEECHDUB_API_BASE:-https://api.speechdub.com/v1}"

curl -sS "${BASE_URL}/documents" \
  -H "Authorization: Bearer ${SPEECHDUB_API_KEY}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: demo-create-$(date +%s)" \
  -d '{
    "title": "API demo",
    "language": "en",
    "text": "Hello from the Speechdub API. This document appears in your library."
  }' | jq .
