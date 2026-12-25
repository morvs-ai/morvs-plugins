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

## Links

- API docs: https://morvs.ai/api/mcp/
- Pricing: https://morvs.ai/pricing/ ($49/mo Pro API, $199–$499/mo Watchlist)
- Live browser demo: https://huggingface.co/spaces/emperor-mew/morvs-public-records
- Plugins / registry entry: https://github.com/morvs-ai/morvs-plugins

MIT licensed. Built by AI Analytics LLC.
