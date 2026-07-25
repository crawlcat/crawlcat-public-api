# Speechdub API

Turn text into natural speech and manage listening documents from your own backend.

The **Speechdub public API** is a REST service at **`https://api.speechdub.com/v1`**. It uses the same voices, languages, and credit wallet as the [Speechdub app](https://app.speechdub.com).

This repository is the **GitHub developer hub**: overview, multi-language examples, and links to the Help Center. The API service itself is part of the [Speechdub application](https://github.com/speechdub/speechdub-app) monorepo (`apps/api`).

**Useful links:** [Live API](#live-api) · [Help Center](#help-center) · [App & account](#speechdub-app) · [Website](#website) · [Community](#community--support) · [Source code](#source-code--examples) · [Localized docs](#api-overview-in-other-languages)

## What you can build

- Import text into a user's **Speechdub library** (create, list, update, delete documents)
- **Synthesize speech** with Narrator, Questioner, and Expert voice presets
- Support **31 languages** with the same quality as in-app cloud playback
- Let users continue in the web app (edit, listen, export) after API import

Typical integrations: LMS read-aloud, accessibility layers, internal review tools, spoken previews in your product.

## Quick start

1. Create a [Speechdub account](https://app.speechdub.com/signup).
2. Open **[Settings → API](https://app.speechdub.com/settings/api)** and create an API key. Copy it once (`sd_live_…`).
3. Call the API with `Authorization: Bearer <your-key>`.

```bash
export SPEECHDUB_API_KEY="sd_live_your_key_here"

curl -sS "https://api.speechdub.com/v1/voices?gender=female" \
  -H "Authorization: Bearer $SPEECHDUB_API_KEY" | head -c 400
```

More examples: [`examples/`](examples/) (Shell, Python, Ruby, PHP, JavaScript, TypeScript, Go, Java).

## Authentication

| Header | Value |
|--------|--------|
| `Authorization` | `Bearer sd_live_…` |

Keys are created in the app. Only a **hash** is stored server-side; the full secret is shown **once** at creation. Revoked keys return `401`.

## Core endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/v1/documents` | List documents (pagination, search, archived filter) |
| `POST` | `/v1/documents` | Create a document from text |
| `GET` | `/v1/documents/{id}` | Read document + text |
| `PUT` | `/v1/documents/{id}` | Update title, text, or language |
| `DELETE` | `/v1/documents/{id}` | Delete a document |
| `POST` | `/v1/audio/speech` | Synthesize speech (JSON + base64 audio, speech marks) |
| `POST` | `/v1/audio/stream` | Stream WAV sentence by sentence |
| `POST` | `/v1/audio/stream/with-timestamps` | SSE with per-sentence audio and marks |
| `GET` | `/v1/voices` | Voice catalog |
| `GET` | `/v1/voices/{voice_id}` | One voice |

**OpenAPI (machine-readable contract):**  
[https://api.speechdub.com/v1/openapi.json](https://api.speechdub.com/v1/openapi.json)

Generate a client with your favorite OpenAPI toolchain.

## Idempotency

`POST /v1/documents` and `POST /v1/audio/speech` accept an optional header:

```http
Idempotency-Key: your-unique-key
```

Same key + same body within **24 hours** replays the first successful response instead of running twice. Use this after network timeouts.

Streaming audio routes do **not** support idempotency.

## Billing

All usage debits the account **credit wallet** (same as the app).

| Action | Credits |
|--------|---------|
| Create document via API | **0** (counts toward plan document quota) |
| Speech synthesis | **0.5 display credits** per started **30 seconds** of generated audio (wallet: 1 cent per started 30s) |

Speech requests **hold** an estimate before generation, then **settle** to measured duration. The response field `billed_credits` is in **wallet cents** (2 cents = 1 display credit). Insufficient balance returns **`402 payment_required`** before audio is generated.

Details: [What uses credits](https://docs.speechdub.com/billing/what-uses-credits) in the Help Center.

## Rate limits

Limits apply **per account**, not per API key:

- **120** requests / minute on `/v1/documents`
- **60** requests / minute on `/v1/audio/*`
- At most **3** parallel speech syntheses per account

Responses include standard rate-limit headers. **`429`** and **`503`** may include `Retry-After`.

## Useful links

### Live API

| Resource | URL |
|----------|-----|
| API base URL | [https://api.speechdub.com/v1](https://api.speechdub.com/v1) |
| Health check | [https://api.speechdub.com/health](https://api.speechdub.com/health) |
| OpenAPI 3.1 (JSON) | [https://api.speechdub.com/v1/openapi.json](https://api.speechdub.com/v1/openapi.json) |

### Help Center

| Resource | URL |
|----------|-----|
| Help Center home | [docs.speechdub.com](https://docs.speechdub.com) |
| API overview | [docs.speechdub.com/api/api-overview](https://docs.speechdub.com/api/api-overview) |
| Reference: documents | [docs.speechdub.com/api/documents](https://docs.speechdub.com/api/documents) |
| Reference: audio | [docs.speechdub.com/api/audio](https://docs.speechdub.com/api/audio) |
| Reference: voices | [docs.speechdub.com/api/voices](https://docs.speechdub.com/api/voices) |
| What uses credits | [docs.speechdub.com/billing/what-uses-credits](https://docs.speechdub.com/billing/what-uses-credits) |
| Credit wallet (feature) | [docs.speechdub.com/features/credit-wallet](https://docs.speechdub.com/features/credit-wallet) |
| Supported languages (31) | [docs.speechdub.com/import/supported-languages](https://docs.speechdub.com/import/supported-languages) |

The interactive reference on docs sends try-it-out requests through a proxy to the live API (use a test key with care).

### Speechdub app

| Resource | URL |
|----------|-----|
| Web app (home, library, listening) | [app.speechdub.com](https://app.speechdub.com) |
| Sign up | [app.speechdub.com/signup](https://app.speechdub.com/signup) |
| Log in | [app.speechdub.com/login](https://app.speechdub.com/login) |
| Create & manage API keys | [app.speechdub.com/settings/api](https://app.speechdub.com/settings/api) |
| Billing & plans | [app.speechdub.com/settings/billing](https://app.speechdub.com/settings/billing) |
| Credit usage history | [app.speechdub.com/settings/credit-usage](https://app.speechdub.com/settings/credit-usage) |
| Referral program | [app.speechdub.com/settings/referrals](https://app.speechdub.com/settings/referrals) |

### Website

| Resource | URL |
|----------|-----|
| Marketing site | [www.speechdub.com](https://www.speechdub.com) |
| Pricing | [www.speechdub.com/pricing](https://www.speechdub.com/pricing) |
| Public API feature page | [www.speechdub.com/features/public-api](https://www.speechdub.com/features/public-api) |
| Blog: API is live | [www.speechdub.com/blog/public-api-live](https://www.speechdub.com/blog/public-api-live) |
| Product features hub | [www.speechdub.com/features](https://www.speechdub.com/features) |
| Brand assets | [www.speechdub.com/media](https://www.speechdub.com/media) |

### Community & support

| Resource | URL |
|----------|-----|
| Discord | [discord.gg/uW8mDGyQ5A](https://discord.gg/uW8mDGyQ5A) |
| LinkedIn | [linkedin.com/company/speechdub](https://www.linkedin.com/company/speechdub) |

When you contact support, include the `X-Request-ID` header from the API response.

### Source code & examples

| Resource | URL |
|----------|-----|
| Code examples (this repo) | [`examples/`](examples/) |
| GitHub: API examples | [github.com/speechdub/speechdub-public-api](https://github.com/speechdub/speechdub-public-api) |
| GitHub: app + API service | [github.com/speechdub/speechdub-app](https://github.com/speechdub/speechdub-app) (see `apps/api`) |
| API service README (monorepo) | [speechdub-app `apps/api/README.md`](https://github.com/speechdub/speechdub-app/blob/main/apps/api/README.md) |

### API overview in other languages

Help Center API articles are available in **13 locales**. English uses no URL prefix; other locales use `/{locale}/`.

| Locale | API overview |
|--------|----------------|
| English | [docs.speechdub.com/api/api-overview](https://docs.speechdub.com/api/api-overview) |
| Français | [docs.speechdub.com/fr/api/api-overview](https://docs.speechdub.com/fr/api/api-overview) |
| Español | [docs.speechdub.com/es/api/api-overview](https://docs.speechdub.com/es/api/api-overview) |
| Deutsch | [docs.speechdub.com/de/api/api-overview](https://docs.speechdub.com/de/api/api-overview) |
| Italiano | [docs.speechdub.com/it/api/api-overview](https://docs.speechdub.com/it/api/api-overview) |
| Português | [docs.speechdub.com/pt/api/api-overview](https://docs.speechdub.com/pt/api/api-overview) |
| Nederlands | [docs.speechdub.com/nl/api/api-overview](https://docs.speechdub.com/nl/api/api-overview) |
| Polski | [docs.speechdub.com/pl/api/api-overview](https://docs.speechdub.com/pl/api/api-overview) |
| Svenska | [docs.speechdub.com/sv/api/api-overview](https://docs.speechdub.com/sv/api/api-overview) |
| Dansk | [docs.speechdub.com/da/api/api-overview](https://docs.speechdub.com/da/api/api-overview) |
| Norsk | [docs.speechdub.com/no/api/api-overview](https://docs.speechdub.com/no/api/api-overview) |
| Suomi | [docs.speechdub.com/fi/api/api-overview](https://docs.speechdub.com/fi/api/api-overview) |
| Čeština | [docs.speechdub.com/cs/api/api-overview](https://docs.speechdub.com/cs/api/api-overview) |

## Local development

The API runs from the main Speechdub monorepo (`speechdub-app`, package `@chatjs/api`). Clone that repo, set `DATABASE_URL`, start dependencies, then `bun dev:api`. Point examples at `SPEECHDUB_API_BASE=http://localhost:3003/v1`.

## License

Documentation and examples in this repository are provided under [Apache-2.0](LICENSE) unless noted otherwise.
