#!/usr/bin/env node
/**
 * GET /v1/me — Node.js 18+ (global fetch).
 */

const apiKey = process.env.CRAWLCAT_API_KEY;
const base = (process.env.CRAWLCAT_API_BASE ?? "https://api.crawl.cat/v1").replace(
  /\/$/,
  ""
);

if (!apiKey) {
  console.error("Set CRAWLCAT_API_KEY to your sd_live_ key");
  process.exit(1);
}

const res = await fetch(`${base}/me`, {
  headers: { Authorization: `Bearer ${apiKey}` },
});

const text = await res.text();
if (!res.ok) {
  console.error(text);
  process.exit(1);
}

console.log(JSON.stringify(JSON.parse(text), null, 2));
