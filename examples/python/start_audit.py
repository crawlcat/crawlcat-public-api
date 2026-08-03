#!/usr/bin/env python3
"""POST /v1/sites/{siteId}/audits — requires Python 3.9+ (stdlib only)."""

import json
import os
import sys
import urllib.error
import urllib.request

API_KEY = os.environ.get("CRAWLCAT_API_KEY")
SITE_ID = os.environ.get("CRAWLCAT_SITE_ID")
BASE = os.environ.get("CRAWLCAT_API_BASE", "https://api.crawl.cat/v1").rstrip("/")

if not API_KEY:
    sys.exit("Set CRAWLCAT_API_KEY to your sd_live_ key")
if not SITE_ID:
    sys.exit("Set CRAWLCAT_SITE_ID to a site UUID from GET /v1/sites")

req = urllib.request.Request(
    f"{BASE}/sites/{SITE_ID}/audits",
    data=b"{}",
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
)

try:
    with urllib.request.urlopen(req) as resp:
        print(json.dumps(json.load(resp), indent=2))
except urllib.error.HTTPError as e:
    print(e.read().decode(), file=sys.stderr)
    sys.exit(1)
