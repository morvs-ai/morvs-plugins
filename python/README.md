# morvs-mcp

<!-- Official MCP Registry ownership marker — do not remove -->
mcp-name: io.github.morvs-ai/morvs

Keyless MCP server for **229 US public-record datasets** — SEC EDGAR, FDA, OFAC, OSHA, EPA, federal court dockets, CFPB, NHTSA, USAspending and more. Zero dependencies, stdlib only.

`morvs-mcp` is a thin stdio bridge to the remote streamable-HTTP MCP endpoint at `https://api.morvs.ai/mcp`, so any MCP stdio client works without a remote connector.

## Run

```bash
uvx morvs-mcp          # no install
# or
pip install morvs-mcp && morvs-mcp
```

## Configure your client

Claude Desktop / Claude Code / Cursor / Zed (`mcpServers` block):

```json
{
  "mcpServers": {
    "morvs": {
      "command": "uvx",
      "args": ["morvs-mcp"]
    }
  }
}
```

Paid tiers (higher limits, bulk snapshots, batch screening) take a key:

```json
{
  "mcpServers": {
    "morvs": {
      "command": "uvx",
      "args": ["morvs-mcp"],
      "env": { "MORVS_API_KEY": "mv_live_..." }
    }
  }
}
```

## Environment

| Variable | Default | Purpose |
|---|---|---|
| `MORVS_MCP_URL` | `https://api.morvs.ai/mcp` | Override endpoint |
| `MORVS_API_KEY` | *(unset)* | Bearer key for paid tiers |
| `MORVS_TIMEOUT` | `60` | Per-request timeout (seconds) |

## What you can ask it

- "Pull SEC EDGAR filings and OFAC designations for a ticker in one timeline."
- "Which federal contractors were debarred and also settled a False Claims Act case?"
- "List FDA recalls and OSHA severe injuries for a manufacturer."

Every row traces to a named public agency source. Institution-level only — no personal data.

## Local tool: `morvs_vendor_exposure` (no key, no remote round trip)

The stdio server adds one tool of its own on top of the 159 remote tools:
`morvs_vendor_exposure(name)` screens a vendor or product name against two
federal public-domain sources — the **CISA KEV catalog** and **SEC Form 8-K
Item 1.05** cyber-incident filers (last 730 days) — and returns matched rows
with source links. Discovery evidence only: a token match is **not** a
confirmed attribution.

```
{"name": "Conduent"}  ->  {"matched": true, "counts": {...}, "sec_item_105_filers": [...]}
```

A $25 operator-delivered dossier link is included on every response; the full
100-vendor screen is the $249 Gap Risk Audit at https://api.morvs.ai/gap-risk-audit.

## Local tool: `morvs_breach_screen` (no key, no remote round trip)

`morvs_breach_screen(org)` screens an organization name against the **Washington
Attorney General data-breach notification register** (institution-level, zero PII)
and returns a JSON verdict:

- `MATCH` — notice date, discovery date, **days of lag**, statutory window,
  residents affected, source record id and source URL.
- `NO_MATCH_IN_SCOPE` — nothing in this register for that name (not a clearance letter).
- Always: a `sha256` `screen_hash` over snapshot + query + register + rows + verdict,
  and the printed scope of what was **not** screened (other states, federal
  sanctions/debarment, CISA KEV, court dockets).

On a clean-in-scope result the response carries a **$299 sealed zero-match
attestation** checkout link (timestamped, hash-sealed so counsel or a carrier can
verify the screen was run and unchanged) and a **$1/mo** daily re-screen watch link.

```
{"org": "Vagaro"}  ->  {"verdict": "MATCH", "matches": [{... 59 days lag, 71,910 residents ...}]}
```

## Links

- API docs: https://morvs.ai/api/mcp/
- Pricing: https://morvs.ai/pricing/ ($49/mo Pro API, $199–$499/mo Watchlist)
- Live browser demo: https://huggingface.co/spaces/emperor-mew/morvs-public-records
- Plugins / registry entry: https://github.com/morvs-ai/morvs-plugins

MIT licensed. Built by AI Analytics LLC.
