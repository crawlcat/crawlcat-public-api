#!/usr/bin/env node
/**
 * POST /v1/documents — Node.js 18+ (global fetch).
 */

const apiKey = process.env.SPEECHDUB_API_KEY;
const base = (process.env.SPEECHDUB_API_BASE ?? "https://api.speechdub.com/v1").replace(
  /\/$/,
  ""
);

if (!apiKey) {
  console.error("Set SPEECHDUB_API_KEY to your sd_live_ key");
  process.exit(1);
}

const res = await fetch(`${base}/documents`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    "Idempotency-Key": `demo-create-${Date.now()}`,
  },
  body: JSON.stringify({
    title: "API demo",
    language: "en",
    text: "Hello from the Speechdub API. This document appears in your library.",
  }),
});

const text = await res.text();
if (!res.ok) {
  console.error(text);
  process.exit(1);
}

console.log(JSON.stringify(JSON.parse(text), null, 2));
