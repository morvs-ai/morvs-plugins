<p align="center"><img src="plugins/morvs/assets/logo-512.png" width="72" alt="MORVS mark" /></p>

<h1 align="center">MORVS for Claude and Codex</h1>

<p align="center">Source-linked US public records for AI agents. Keyless.</p>

<p align="center"><a href="https://morvs.ai/">morvs.ai</a> · <a href="https://morvs.ai/api/">API</a> · <a href="https://api.morvs.ai/openapi.json">OpenAPI</a> · <a href="https://morvs.ai/governance/corrections/">Corrections</a></p>

<p align="center"><a href="https://glama.ai/mcp/connectors/io.github.morvs-ai/morvs"><img src="https://glama.ai/mcp/connectors/io.github.morvs-ai/morvs/badges/score.svg" alt="MORVS MCP connector rated on Glama" /></a></p>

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

**Any MCP client** — streamable HTTP at `https://api.morvs.ai/mcp`, no API key. Listed in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.morvs-ai) as `io.github.morvs-ai/morvs`.

## Try it in 30 seconds (no install)

```bash
# list the tools
curl -s -X POST https://api.morvs.ai/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | head -c 300

# ask a question through the keyless REST API
curl -s 'https://api.morvs.ai/api/v1/resolve?q=Pfizer'
```

Prefer clicking to curling? The [live query demo](https://morvs.ai/api/mcp/) runs preset
questions against the keyless REST API and shows the JSON plus a copyable `curl`.
Free keyless tier stays free; paid tiers (Pro **$49/mo**, Watchlist **$199–$499/mo**) are at
[morvs.ai/pricing/](https://morvs.ai/pricing/).

Browse the [Glama MCP connector listing](https://glama.ai/mcp/connectors/io.github.morvs-ai/morvs) to see the
server's tool inventory and quality score, or open [Glama MCP Inspector](https://glama.ai/mcp/inspector) to
call the tools from a browser without installing anything.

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

## Directory submissions

Contributor-ready [directory submission packs](submission/) and a live tool smoke report accompany the plugin. Build the OpenAI upload ZIP with `bash scripts/build_openai_zip.sh`.
