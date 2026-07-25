#!/usr/bin/env npx tsx
/**
 * POST /v1/documents — run: npx tsx create_document.ts
 * (Node.js 18+; or compile with tsc and run with node)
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

type CreateDocumentResponse = {
  id: string;
  title: string;
  language: string;
};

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

const data = JSON.parse(text) as CreateDocumentResponse;
console.log(JSON.stringify(data, null, 2));
