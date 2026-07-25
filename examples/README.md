# API examples

Official sample calls for the [Speechdub public API](https://api.speechdub.com/v1).

## Configuration

```bash
export SPEECHDUB_API_KEY="sd_live_..."
# optional:
export SPEECHDUB_API_BASE="https://api.speechdub.com/v1"
# local monorepo dev:
# export SPEECHDUB_API_BASE="http://localhost:3003/v1"
```

See [`_config.example.env`](_config.example.env).

Each example uses an `Idempotency-Key` header so you can retry safely while testing.

## Create a document (`POST /v1/documents`)

| Language | Command |
|----------|---------|
| Shell | `./create-document.sh` |
| Python | `python3 python/create_document.py` |
| Ruby | `ruby ruby/create_document.rb` |
| PHP | `php php/create_document.php` |
| JavaScript (Node 18+) | `node javascript/create_document.mjs` |
| TypeScript | `npx tsx typescript/create_document.ts` |
| Go | `go run go/create_document.go` |
| Java 11+ | `cd java && javac CreateDocument.java && java CreateDocument` |

## Synthesize speech (`POST /v1/audio/speech`)

Prints billing metadata (and base64 length), not a playable file.

| Language | Command |
|----------|---------|
| Shell | `./synthesize-speech.sh` (needs `jq`) |
| Python | `python3 python/synthesize_speech.py` |
| Ruby | `ruby ruby/synthesize_speech.rb` |
| PHP | `php php/synthesize_speech.php` |
| JavaScript | `node javascript/synthesize_speech.mjs` |
| TypeScript | `npx tsx typescript/synthesize_speech.ts` |
| Go | `go run go/synthesize_speech.go` |
| Java | `cd java && javac SynthesizeSpeech.java && java SynthesizeSpeech` |

## Useful links

| Resource | URL |
|----------|-----|
| API base URL | [api.speechdub.com/v1](https://api.speechdub.com/v1) |
| Health check | [api.speechdub.com/health](https://api.speechdub.com/health) |
| OpenAPI JSON | [api.speechdub.com/v1/openapi.json](https://api.speechdub.com/v1/openapi.json) |
| API overview (docs) | [docs.speechdub.com/api/api-overview](https://docs.speechdub.com/api/api-overview) |
| Reference: documents | [docs.speechdub.com/api/documents](https://docs.speechdub.com/api/documents) |
| Reference: audio | [docs.speechdub.com/api/audio](https://docs.speechdub.com/api/audio) |
| Reference: voices | [docs.speechdub.com/api/voices](https://docs.speechdub.com/api/voices) |
| What uses credits | [docs.speechdub.com/billing/what-uses-credits](https://docs.speechdub.com/billing/what-uses-credits) |
| Create API keys | [app.speechdub.com/settings/api](https://app.speechdub.com/settings/api) |
| Credit usage | [app.speechdub.com/settings/credit-usage](https://app.speechdub.com/settings/credit-usage) |
| Public API feature page | [www.speechdub.com/features/public-api](https://www.speechdub.com/features/public-api) |
| Code examples repo | [github.com/speechdub/speechdub-public-api](https://github.com/speechdub/speechdub-public-api) |
| App & API source | [github.com/speechdub/speechdub-app](https://github.com/speechdub/speechdub-app) |
| Discord | [discord.gg/uW8mDGyQ5A](https://discord.gg/uW8mDGyQ5A) |

Full link list: [README](../README.md#useful-links).

## Next steps

- Generate a typed client from [OpenAPI](https://api.speechdub.com/v1/openapi.json) for production use.
- Read billing and limits in the [API overview](https://docs.speechdub.com/api/api-overview).
