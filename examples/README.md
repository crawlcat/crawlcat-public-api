# API examples

Official sample calls for the [Crawlcat public API](https://api.crawl.cat/v1).

## Configuration

```bash
export CRAWLCAT_API_KEY="sd_live_..."
# optional:
export CRAWLCAT_API_BASE="https://api.crawl.cat/v1"
# local monorepo dev:
# export CRAWLCAT_API_BASE="http://localhost:3003/v1"
# required for start-audit examples:
export CRAWLCAT_SITE_ID="your-site-uuid"
# optional for import-site examples:
export CRAWLCAT_SITE_URL="https://example.com"
```

See [`_config.example.env`](_config.example.env).

## Get account (`GET /v1/me`)

| Language | Command |
|----------|---------|
| Shell | `./get-account.sh` |
| Python | `python3 python/get_account.py` |
| Ruby | `ruby ruby/get_account.rb` |
| PHP | `php php/get_account.php` |
| JavaScript (Node 18+) | `node javascript/get_account.mjs` |
| TypeScript | `npx tsx typescript/get_account.ts` |
| Go | `go run go/get_account.go` |
| Java 11+ | `cd java && javac GetAccount.java && java GetAccount` |

## Import a site (`POST /v1/sites`)

Optional `CRAWLCAT_SITE_URL` (default `https://example.com`). Counts toward your plan site limit.

| Language | Command |
|----------|---------|
| Shell | `./import-site.sh` |
| Python | `python3 python/import_site.py` |
| Ruby | `ruby ruby/import_site.rb` |
| PHP | `php php/import_site.php` |
| JavaScript (Node 18+) | `node javascript/import_site.mjs` |
| TypeScript | `npx tsx typescript/import_site.ts` |
| Go | `go run go/import_site.go` |
| Java 11+ | `cd java && javac ImportSite.java && java ImportSite` |

## Start an audit (`POST /v1/sites/{siteId}/audits`)

Requires `CRAWLCAT_SITE_ID` (UUID from `GET /v1/sites` or the app).

| Language | Command |
|----------|---------|
| Shell | `./start-audit.sh` |
| Python | `python3 python/start_audit.py` |
| Ruby | `ruby ruby/start_audit.rb` |
| PHP | `php php/start_audit.php` |
| JavaScript | `node javascript/start_audit.mjs` |
| TypeScript | `npx tsx typescript/start_audit.ts` |
| Go | `go run go/start_audit.go` |
| Java | `cd java && javac StartAudit.java && java StartAudit` |

## Useful links

| Resource | URL |
|----------|-----|
| API base URL | [api.crawl.cat/v1](https://api.crawl.cat/v1) |
| Health check | [api.crawl.cat/health](https://api.crawl.cat/health) |
| OpenAPI JSON | [api.crawl.cat/v1/openapi.json](https://api.crawl.cat/v1/openapi.json) |
| API overview (docs) | [docs.crawl.cat/api/api-overview](https://docs.crawl.cat/api/api-overview) |
| MCP server (docs) | [docs.crawl.cat/api/mcp-server](https://docs.crawl.cat/api/mcp-server) |
| What uses credits | [docs.crawl.cat/billing/what-uses-credits](https://docs.crawl.cat/billing/what-uses-credits) |
| Create API keys | [app.crawl.cat/settings/api](https://app.crawl.cat/settings/api) |
| Credit usage | [app.crawl.cat/settings/credit-usage](https://app.crawl.cat/settings/credit-usage) |
| Public API feature page | [crawl.cat/features/public-api](https://crawl.cat/features/public-api) |
| Code examples repo | [github.com/crawlcat/crawlcat-public-api](https://github.com/crawlcat/crawlcat-public-api) |
| Agent skills repo | [github.com/crawlcat/crawlcat-skills](https://github.com/crawlcat/crawlcat-skills) |
| App & API source | [github.com/crawlcat/crawlcat-app](https://github.com/crawlcat/crawlcat-app) |
| Discord | [discord.gg/knR7Xr94Mp](https://discord.gg/knR7Xr94Mp) |

Full link list: [README](../README.md#useful-links).

## Next steps

- Generate a typed client from [OpenAPI](https://api.crawl.cat/v1/openapi.json) for production use.
- Connect the [official MCP server](https://docs.crawl.cat/api/mcp-server) in Cursor or Claude Desktop.
- Read billing and limits in the [API overview](https://docs.crawl.cat/api/api-overview).
