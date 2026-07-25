#!/usr/bin/env bash
set -euo pipefail

: "${SPEECHDUB_API_KEY:?Set SPEECHDUB_API_KEY to your sd_live_ key}"

BASE_URL="${SPEECHDUB_API_BASE:-https://api.speechdub.com/v1}"

response="$(curl -sS "${BASE_URL}/audio/speech" \
  -H "Authorization: Bearer ${SPEECHDUB_API_KEY}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: demo-speech-$(date +%s)" \
  -d '{
    "input": "This is a short synthesis test.",
    "voice_id": "F1",
    "language": "en"
  }')"

echo "$response" | jq '{
  audio_format,
  voice_id,
  language,
  billed_credits,
  speech_marks_count: (.speech_marks | length),
  audio_bytes: (.audio_data | length)
}'
