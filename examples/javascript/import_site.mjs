#!/usr/bin/env node
/**
 * POST /v1/sites — Node.js 18+ (global fetch).
 */

const apiKey = process.env.CRAWLCAT_API_KEY;
const siteUrl = process.env.CRAWLCAT_SITE_URL ?? "https://example.com";
const base = (process.env.CRAWLCAT_API_BASE ?? "https://api.crawl.cat/v1").replace(
  /\/$/,
  ""
);

if (!apiKey) {
  console.error("Set CRAWLCAT_API_KEY to your sd_live_ key");
  process.exit(1);
}

const res = await fetch(`${base}/sites`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ url: siteUrl }),
});

const text = await res.text();
if (!res.ok) {
  console.error(text);
  process.exit(1);
}

console.log(JSON.stringify(JSON.parse(text), null, 2));
