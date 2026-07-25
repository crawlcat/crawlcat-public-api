#!/usr/bin/env python3
"""POST /v1/audio/speech — prints metadata, not full base64 audio."""

import json
import os
import sys
import time
import urllib.error
import urllib.request

API_KEY = os.environ.get("SPEECHDUB_API_KEY")
BASE = os.environ.get("SPEECHDUB_API_BASE", "https://api.speechdub.com/v1").rstrip("/")

if not API_KEY:
    sys.exit("Set SPEECHDUB_API_KEY to your sd_live_ key")

body = json.dumps(
    {
        "input": "This is a short synthesis test.",
        "voice_id": "F1",
        "language": "en",
    }
).encode()

req = urllib.request.Request(
    f"{BASE}/audio/speech",
    data=body,
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "Idempotency-Key": f"demo-speech-{int(time.time())}",
    },
)

try:
    with urllib.request.urlopen(req) as resp:
        data = json.load(resp)
        summary = {
            "audio_format": data.get("audio_format"),
            "voice_id": data.get("voice_id"),
            "language": data.get("language"),
            "billed_credits": data.get("billed_credits"),
            "speech_marks_count": len(data.get("speech_marks") or []),
            "audio_base64_chars": len(data.get("audio_data") or ""),
        }
        print(json.dumps(summary, indent=2))
except urllib.error.HTTPError as e:
    print(e.read().decode(), file=sys.stderr)
    sys.exit(1)
