#!/usr/bin/env node
/**
 * POST /v1/sites/{siteId}/audits — Node.js 18+ (global fetch).
 */

const apiKey = process.env.CRAWLCAT_API_KEY;
const siteId = process.env.CRAWLCAT_SITE_ID;
const base = (process.env.CRAWLCAT_API_BASE ?? "https://api.crawl.cat/v1").replace(
  /\/$/,
  ""
);

if (!apiKey) {
  console.error("Set CRAWLCAT_API_KEY to your sd_live_ key");
  process.exit(1);
}
if (!siteId) {
  console.error("Set CRAWLCAT_SITE_ID to a site UUID from GET /v1/sites");
  process.exit(1);
}

const res = await fetch(`${base}/sites/${siteId}/audits`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: "{}",
});

const text = await res.text();
if (!res.ok) {
  console.error(text);
  process.exit(1);
}

console.log(JSON.stringify(JSON.parse(text), null, 2));
