<p align="center"><img src="plugins/morvs/assets/logo-512.png" width="72" alt="MORVS mark" /></p>

<h1 align="center">MORVS for Claude and Codex</h1>

<p align="center">Source-linked US public records for AI agents. Keyless.</p>

<p align="center"><a href="https://morvs.ai/">morvs.ai</a> · <a href="https://morvs.ai/api/">API</a> · <a href="https://api.morvs.ai/openapi.json">OpenAPI</a> · <a href="https://morvs.ai/pricing/">Pricing</a> · <a href="https://huggingface.co/spaces/emperor-mew/morvs-public-records">Live demo</a> · <a href="https://morvs.ai/governance/corrections/">Corrections</a></p>

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-morvs-ai-morvs-plugins-b0fd1fa0/badge.svg)](https://www.tensorblock.co/mcp/servers/github-morvs-ai-morvs-plugins-b0fd1fa0)

[![MORVS MCP connector quality score on Glama](https://glama.ai/mcp/connectors/io.github.morvs-ai/morvs/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.morvs-ai/morvs)

This plugin connects Claude Code and Codex to the [MORVS](https://morvs.ai/) public-records server and teaches the agent to use it carefully. Ask about a US company's filings, recalls, enforcement actions, contracts, lobbying or lawsuits, screen a counterparty against public sanctions and debarment lists, or find an open dataset — and get answers that cite the record and its primary source.

## Install

**Claude Code**

```
/plugin marketplace add morvs-ai/morvs-plugins
/plugin install morvs@morvs
```

**Codex**

```bash
codex plugin marketplace add morvs-ai/morvs-plugins
codex plugin add morvs@morvs
```

**Claude Desktop and claude.ai** — Settings → Connectors → Add custom connector → `https://api.morvs.ai/mcp`

**Docker / stdio-only clients** — `docker build -t morvs-mcp .` then run `docker run -i --rm morvs-mcp`; it bridges stdio to `https://api.morvs.ai/mcp`.

**Try it in a browser first** — the [live demo](https://huggingface.co/spaces/emperor-mew/morvs-public-records) runs full-text search and 43-source screening against the production API with no install and no key.

**PyPI (stdio bridge, zero dependencies)** — `pip install morvs-mcp` then run `morvs-mcp` (or `uvx morvs-mcp` / `pipx run morvs-mcp`) from any MCP client's `command` config; it bridges stdio to `https://api.morvs.ai/mcp` and exposes all 159 tools. Package page: [pypi.org/project/morvs-mcp](https://pypi.org/project/morvs-mcp/) · source in [`python/`](./python).

**Any MCP client** — streamable HTTP at `https://api.morvs.ai/mcp`, no API key. Listed in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.morvs-ai) as `io.github.morvs-ai/morvs`.

## What you get

| Part | What it does |
|---|---|
| MCP server `morvs` | 159 read-only tools over SEC, FDA, DOJ, CFPB, OFAC, SAM, HHS OIG, NHTSA, EPA, USPTO, courts, lobbying, FINRA, the Drone Register, the California Data Broker Register, the U.S. Forced Labor Company Register, the PFAS Drinking-Water Register, the Government Data Demand Register, the License Plate Reader Register, the Federal Files Register, the Influence Register, the Surveillance Orders Register, the Judgment Fund Register, the Mass Lawsuit Register, the Forfeiture Money Register, the Self-Driving Crash Register, the Prediction Market Register, the China AI Register, the Election Equipment Register, the Data Breach Notice Register, the Sanctuary Records Register, the Police Grant Register, the Border Force Register, the Ukraine Money Register, the Pay-to-Play Register, the Foreign Agents Register, the Inaugural Donors Register, the Super PAC Donors Register and more |
| Skill `public-records-research` | Resolve an entity, build a dated timeline or dossier, cite each record |
| Skill `compliance-screening` | Sanctions, debarment and complaint checks with coverage caveats and official-list verification |
| Skill `market-signals` | Insider activity, FINRA short data and fails-to-deliver, as dated evidence |
| Skill `dataset-finder` | Pick the right dataset or keyless JSON endpoint and its reuse terms |
| Commands (Claude Code) | `/morvs:entity`, `/morvs:screen`, `/morvs:datasets` |

Try: *"Summarize Pfizer's regulatory record from the last six months"*, *"Screen Acme Corp against public sanctions and debarment lists"*, *"Find an open dataset on federal prison populations."*

## Plans

The keyless MCP server and every public register stay free. Paid tiers pay for scale — higher limits, bulk snapshots and monitoring — and are billed through Stripe at [morvs.ai/pricing](https://morvs.ai/pricing/).

| Tier | Price | What it adds |
|---|---|---|
| Public | $0 forever | All 50 accountability registers, keyless REST with attribution, this keyless MCP server (159 read-only tools) |
| Pro API | $49/mo · $490/yr | API key with higher rate limits, bulk CSV / NDJSON / Parquet snapshots, batch entity screening up to 1,000 entities, coverage metadata endpoint |
| Watchlist & Alerts | $199–$499/mo | Daily email and webhook alerts on watched companies and vendors, signed evidence bundles for compliance files |
| Late-Filer Sheet (one-time) | $59 | All 180 Washington and 8 Delaware 2026 AG breach notices filed past the statutory window, ranked with discovery-to-notice intervals and source URLs ([sample + buy](https://morvs.ai/voidly/breach-notices/late-2026/)) |

The tools in this plugin keep working without a key. A key raises limits and unlocks bulk exports; it is never required to read the public record.

## Free citable datasets

Free slices of the registers are mirrored on GitHub so journalists, analysts and other agents can cite and check them without an account:

- [morvs-ai/breach-notice-late-filers-2026](https://github.com/morvs-ai/breach-notice-late-filers-2026) — every 2026 Washington and Delaware AG breach notice measured against the state's own statutory window (WA: 180 of 210 notices filed past 30 days, median 91.5 days discovery → notice). Top-25 preview CSV, Delaware late-filer CSV, summary JSON with source SHA-256s, `CITATION.cff`. CC BY 4.0 with attribution. The full 2026 Washington + Delaware sheet is a $59 one-time download at [morvs.ai/voidly/breach-notices/late-2026](https://morvs.ai/voidly/breach-notices/late-2026/), and the historical all-year Washington sheet is at [morvs.ai/voidly/breach-notices/late-pack](https://morvs.ai/voidly/breach-notices/late-pack/); free name lookup at [morvs.ai/voidly/breach-notices/find](https://morvs.ai/voidly/breach-notices/find/).

Institution-level only, zero PII; every row links to the state's own record URL.

## Limits worth knowing

- Several indexes are partial local copies. **No match is not clearance**: verify sanctions, exclusions and debarments on the official lists (OFAC, SAM.gov, HHS OIG) before acting.
- Experimental tools (for example `screen_all`) return indicative scores, not determinations.
- Freshness varies by source; the agent checks `dataset_freshness` and states it.
- Market tools are informational, not investment advice. Nothing here is legal advice.
- Built for institution-level research. Some source filings name company officers or insiders as filed; the skills summarize at the issuer level and avoid personal details. Do not use it to profile private individuals.

## Data terms

The plugin files are MIT-licensed. Data reached through the server keeps its source's terms: US federal employee-authored works are generally public domain under 17 U.S.C. § 105; non-federal and SRO material retains its own terms. See [api.morvs.ai/license](https://api.morvs.ai/license). Cite the record URL, the access date and the primary source.

## Development

```bash
node scripts/validate.mjs   # manifests, skills, commands, and every tool name against the live server
```

Built by [MORVS](https://morvs.ai/) (operated by AI Analytics LLC). Report a data error through the [corrections policy](https://morvs.ai/governance/corrections/) or `info@morvs.ai`.

## Try it online

Browse the server's tools and read its Tool Definition Quality Score on the [Glama connector listing](https://glama.ai/mcp/connectors/io.github.morvs-ai/morvs), or test it in the browser with the [Glama MCP Inspector](https://glama.ai/mcp/inspector) against the hosted endpoint `https://api.morvs.ai/mcp` — no install required. (Glama indexes MORVS under its connector namespace `io.github.morvs-ai/morvs`; the `servers/` path returns 404.)

## Directory submissions

Contributor-ready [directory submission packs](submission/) and a live tool smoke report accompany the plugin. Build the OpenAI upload ZIP with `bash scripts/build_openai_zip.sh`.

## Paid offers (optional)

Free MCP tools stay keyless. For a source-cited deliverable a user can hand to counsel or an insurer, see the machine-readable catalog at https://morvs.ai/offers.json and the `paid-offers` skill.

**Impulse tier: Late-Notice Evidence Pack, $9 once** — one org, one SHA-256-sealed exhibit of the regulator-notified rows that arrived after the statutory clock (WA AG breach-notice lag). Preview the shape free, keyless: https://api.morvs.ai/late-notice-pack?name=Vagaro&format=json (the preview shows the seal digest but never the sealed payload). Buy the sealed pack: https://morvs.ai/breach-clock/

**Missing Column Audit, $49 once** — CSV + one-page PDF of the regulator-confirmed breach-notice rows an export missed, refunded in full if fewer than five confirmed gaps. https://morvs.ai/voidly/breach-notices/missing-column-audit/

**Vendor roster wedge: Gap Risk Audit, $249 once** — up to 100 vendor/supplier/insured names screened against CISA KEV + SEC Form 8-K Item 1.05 + 18 federal enforcement registers (124,447 records), ranked gap table plus a SHA-256 manifest, one business day, full refund if late. Free path: a 25-name screen at https://api.morvs.ai/vendor-exposure/audit and the top-5 sample at https://api.morvs.ai/gap-risk-audit
