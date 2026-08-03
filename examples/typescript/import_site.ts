#!/usr/bin/env npx tsx
/**
 * POST /v1/sites — run: npx tsx import_site.ts
 * (Node.js 18+; or compile with tsc and run with node)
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

type ImportSiteResponse = {
  site_id: string;
};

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

const data = JSON.parse(text) as ImportSiteResponse;
console.log(JSON.stringify(data, null, 2));
