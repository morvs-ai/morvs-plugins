# MORVS MCP Launch Kit

Everything needed to put the keyless MORVS public-records MCP server in front of AI
developers, OSINT researchers and compliance teams. Copy-paste ready, no secrets.

## Verified numbers (re-check with `node scripts/check-launch-kit.mjs` before posting)

| Claim | Live value | Source |
|---|---|---|
| MCP tools | **159** read-only, keyless | `POST https://api.morvs.ai/mcp` `tools/list` |
| Datasets | **229** | `https://api.morvs.ai/coverage` |
| Indexed rows | **~70.8M** | same |
| Accountability registers | **50** | `https://morvs.ai/voidly/datasets.json` |
| OpenAPI paths | **238** | `https://api.morvs.ai/openapi.json` |
| Endpoint | `https://api.morvs.ai/mcp` (streamable HTTP, no API key) | HTTP 200 |
| Live demo page | `https://morvs.ai/api/mcp/` | HTTP 200 |
| Pricing | Free keyless tier · Pro **$49/mo** or **$490/yr** · Watchlist **$199–$499/mo** | `https://morvs.ai/pricing/` |

## Honest caveats — always keep these in posts

- Several indexes are partial local copies. **No match is not clearance** — verify on
  OFAC, SAM.gov and HHS OIG official lists.
- One dataset (`uspto-patents`) is still empty; eight slugs last refreshed 2026-05-16
  while upstream formats change. Freshness is reported per dataset by
  `dataset_freshness`, and the agent is told to state it.
- Institution-level research. Company officers appear in source filings as filed;
  skills summarize at the issuer level. Not legal or investment advice.

## Posting order

1. **`directories.md`** — Smithery, Glama, PulseMCP, `awesome-mcp-servers` PR, MCP
   Registry re-publish. Lowest friction, compounding discovery. Do these first.
2. **`show-hn.md`** — Show HN, Tuesday–Thursday morning US time. Link the live demo
   page, not the pricing page.
3. **`reddit-claudeai.md`**, **`reddit-localllama.md`**, **`reddit-osint.md`** — one
   subreddit per day, respond to comments for the first 3 hours.
4. **`x-thread.md`** — 6-post thread using `dist/frames/scene-*.png`.

## Rules

- Never claim blanket clearance for third-party or SRO data: US federal employee
  works are generally public domain (17 U.S.C. § 105), everything else keeps its
  source terms (`https://api.morvs.ai/license`).
- Never lead with pricing. Lead with a record that answers a real question; pricing
  is one line at the bottom.
- Never mention or link any protected nonprofit domain.
- Re-run `node scripts/check-launch-kit.mjs` (network) before each post; it fails if a
  number in this folder drifts from the live API.

## Assets

- Demo frames: `dist/frames/scene-1.png` … `scene-5.png`
- Screen recording: `dist/morvs-plugin-demo-2026-10-09.mp4`
- Logo: `plugins/morvs/assets/logo-512.png`
- Tool smoke report: `submission/tool-smoke-2026-10-09.md`
