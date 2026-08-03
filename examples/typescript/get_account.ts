#!/usr/bin/env npx tsx
/**
 * GET /v1/me — run: npx tsx get_account.ts
 * (Node.js 18+; or compile with tsc and run with node)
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

type AccountResponse = {
  id: string;
  email: string;
  plan_id: string;
  wallet_cents: number;
  display_credits: number;
};

const res = await fetch(`${base}/me`, {
  headers: { Authorization: `Bearer ${apiKey}` },
});

const text = await res.text();
if (!res.ok) {
  console.error(text);
  process.exit(1);
}

const data = JSON.parse(text) as AccountResponse;
console.log(JSON.stringify(data, null, 2));
