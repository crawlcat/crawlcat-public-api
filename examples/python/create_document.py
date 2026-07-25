#!/usr/bin/env python3
"""POST /v1/documents — requires Python 3.9+ (stdlib only)."""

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
        "title": "API demo",
        "language": "en",
        "text": "Hello from the Speechdub API. This document appears in your library.",
    }
).encode()

req = urllib.request.Request(
    f"{BASE}/documents",
    data=body,
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "Idempotency-Key": f"demo-create-{int(time.time())}",
    },
)

try:
    with urllib.request.urlopen(req) as resp:
        print(json.dumps(json.load(resp), indent=2))
except urllib.error.HTTPError as e:
    print(e.read().decode(), file=sys.stderr)
    sys.exit(1)
