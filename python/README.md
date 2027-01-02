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

## Paid self-serve rails (every one has a free JSON preview first)

All previews are keyless and institution-level. Each paid rail is a one-time
charge, guest checkout, no account; the live counts and checkout URL are
printed in the preview JSON itself so nothing drifts:

| Preview (free) | What it shows | Paid rail |
|---|---|---|
| `https://api.morvs.ai/intake-pack?format=json` | Top past-window Washington AG breach notices, ranked by days past window × residents affected, source-linked | **$99** Statutory-Lapse Intake Pack — top-40 CSV `https://buy.stripe.com/aFa4gy0u54g4ccif23gfu1q` |
| `https://api.morvs.ai/intake-pack?tier=sprint&format=json` | The same ranking over the full past-window table (`totals.past_window`), plus undated notices listed separately at `?format=undated` | **$499** First-to-File Sprint — full table + 14-day lapse watch `https://buy.stripe.com/cNi9ASfoZeUIb8e4npgfu1r` |
| `https://api.morvs.ai/breach-trigger?format=json` | The newest Washington AG breach notices with discovery→notice days, statutory window, past-window flag | **$99** Breach Trigger Pack — 40 newest, SHA-256 sealed CSV `https://buy.stripe.com/5kQ28qccN3c0dgm4npgfu1n` |
| `https://api.morvs.ai/two-state-breach-clock?format=json` | One organization's stated discovery date compared across its Washington and Delaware AG notices | **$199** Two-State Breach Clock Dossier — full ranked table built to order `https://buy.stripe.com/cNi9ASccN9Ao3FMaLNgfu1g` |
| `https://api.morvs.ai/late-notice-pack?name=<org>&format=json` | One organization's Washington AG notice record: discovery→notice days, statutory window flag, residents affected, AG citation, first 16 hex of the seal | **$9** Late-Notice Evidence Pack — full 64-hex SHA-256 seal, one-page exhibit and verify URL `https://buy.stripe.com/bJecN46StbIwdgmbPRgfu1v` |
| `https://api.morvs.ai/broker-audit?names=<org1>,<org2>,<org3>&format=json` | Three-row preview of a book's dropped-column breach lag | **$99** up to 40 names `https://buy.stripe.com/8x2eVc90B4g4906aLNgfu1l` |
| `https://api.morvs.ai/gap-risk-audit` | Vendor-risk screen scope | **$249** Gap Risk Audit — up to 100 vendor names `https://buy.stripe.com/3cI14mfoZaEs3FM4npgfu15` |

Unpaid proof-first lookup (no email, no card): https://morvs.ai/proof/

## Links

- API docs: https://morvs.ai/api/mcp/
- Pricing: https://morvs.ai/pricing/ ($49/mo Pro API, $199–$499/mo Watchlist)
- Live browser demo: https://huggingface.co/spaces/emperor-mew/morvs-public-records
- Plugins / registry entry: https://github.com/morvs-ai/morvs-plugins

MIT licensed. Built by AI Analytics LLC.
