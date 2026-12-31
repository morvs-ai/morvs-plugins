# Installing MORVS MCP in Cline

MORVS exposes **159 read-only tools** over US public records (SEC, FDA, DOJ, CFPB, OFAC, SAM, HHS OIG, NHTSA, EPA, USPTO, federal courts, lobbying, FINRA, plus 50 curated accountability registers). It is **keyless** — no API key, no signup, no local build.

Remote endpoint: `https://api.morvs.ai/mcp` (streamable HTTP, protocol `2025-06-18`)

## Option 1 — Remote server (recommended, nothing to install)

Add this to your Cline MCP settings (`cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "morvs": {
      "type": "streamableHttp",
      "url": "https://api.morvs.ai/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

Cline connects directly over HTTPS. No Node, Python, Docker or API key is required. All 159 tools appear in the tool list immediately.

## Option 2 — stdio bridge (for clients that only speak stdio)

Zero-dependency Python bridge that forwards stdio to the remote server:

```bash
pip install morvs-mcp   # or: uvx morvs-mcp
```

```json
{
  "mcpServers": {
    "morvs": {
      "command": "uvx",
      "args": ["morvs-mcp"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

If `uvx` is not available, use `"command": "morvs-mcp"` after `pip install morvs-mcp`.

## Option 3 — Docker (stdio)

```bash
docker build -t morvs-mcp https://github.com/morvs-ai/morvs-plugins.git
```

```json
{
  "mcpServers": {
    "morvs": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "morvs-mcp"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Verify the install

Ask Cline: *"Use morvs to look up Pfizer's recent FDA recalls and SEC filings."*

Or check the endpoint directly:

```bash
curl -s https://api.morvs.ai/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

You should get back a JSON-RPC result listing 159 tools (`search`, `dossier`, `company_profile`, `dataset_freshness`, `screen_all`, …).

## Notes for Cline users

- **Keyless by default.** Every tool works with no key. A paid key ([morvs.ai/pricing](https://morvs.ai/pricing/)) only raises rate limits and unlocks bulk exports / batch screening.
- **Citations are built in.** Tool output carries the record URL and primary source; ask Cline to cite them.
- **Coverage caveats matter.** Several indexes are partial local copies. No match is not clearance — verify sanctions and debarments on the official lists.
- **Institution-level only.** Don't use these tools to profile private individuals.

More: [README.md](./README.md) · [OpenAPI](https://api.morvs.ai/openapi.json) · [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.morvs-ai) as `io.github.morvs-ai/morvs`.

## Paid offers (optional — free tools stay keyless)

The free MCP tools never change. When a user needs a source-cited deliverable they can hand to counsel, an insurer or an auditor, MORVS sells one-time packs and audits. Live catalog: `https://morvs.ai/offers.json` (id, price_usd, deliverable, refund_policy, buy_url, page_url).

- **Missing Column Audit — $49 once.** Send the company list; get a CSV + one-page PDF of the regulator-confirmed breach-notice rows their export missed, each with source URL and retrieval timestamp, within one business day. Refunded in full if the audit proves fewer than five regulator-confirmed gaps. `https://morvs.ai/voidly/breach-notices/missing-column-audit/`
- **Delaware Notice-Clock Pack — $99 once.** Every Delaware AG breach notice with its lag against the 60-day resident window, HB 381 and HB 380 cited. Refunded if a cited source URL does not resolve within 7 days.
- **2027 Breach-Notice Deadline Bundle — $249 once.** Three packs in one order, delivered within one business day.
- **MORVS Data API Pro — $49 / month.** Cancel any time in Stripe; no contract. `https://morvs.ai/pricing/`

The `paid-offers` skill carries the full table and the attribution rule (`?client_reference_id=mcp_<offer_id>`). Never invent a discount or a guarantee — quote the price and the refund term together.
