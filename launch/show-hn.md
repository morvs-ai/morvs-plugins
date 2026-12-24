# Show HN

**Title (68 chars):**

```
Show HN: MORVS – 159 keyless MCP tools over 70M US public-record rows
```

**URL:** `https://morvs.ai/api/mcp/`

**Body (first comment, post immediately after submitting):**

Hi HN — I run MORVS, a public-records data platform. We just finished turning our
index into a keyless MCP server, and I'd like feedback from people who actually
use agents for research.

What it is: 159 read-only MCP tools over 229 US public-record datasets (~70.8M
indexed rows) — SEC filings, FDA recalls, OFAC sanctions, SAM exclusions, HHS-OIG
exclusions, DOJ/CFPB enforcement, federal contracts, lobbying, FINRA, federal
courts, plus 50 curated accountability registers (drone registry, California data
broker register, forced-labor register, PFAS drinking-water register, ALPR
register, data breach notices, surveillance orders…).

Endpoint: `https://api.morvs.ai/mcp` (streamable HTTP, no auth header).
Live demo page with copy-paste curl: https://morvs.ai/api/mcp/
OpenAPI: https://api.morvs.ai/openapi.json
Registry: `io.github.morvs-ai/morvs`

```bash
curl -s -X POST https://api.morvs.ai/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | head -c 300
```

Design choices worth arguing about:

- **Keyless by default.** We rate-limit per IP instead of requiring a key, because
  agents can't complete a signup flow. Paid tiers (bulk snapshots, batch screening,
  watchlist alerts) exist for humans with a credit card.
- **Provenance on every record.** Each result carries the record URL, access date
  and primary source agency. The skills tell the agent to cite them.
- **Institution-level only.** Some filings name officers as filed; we summarize at
  the issuer level and avoid personal details on private individuals.
- **Honest staleness.** `dataset_freshness` reports the last refresh per dataset and
  the agent is instructed to state it. Right now one dataset (USPTO patents) is
  empty and eight slugs are stuck at a May 2026 refresh while upstream formats
  changed.

Known limits: several indexes are partial local copies, so no match is not
clearance — verify sanctions and debarments on the official OFAC / SAM.gov /
HHS-OIG lists. Not legal or investment advice.

Curious what breaks first: tool descriptions, response sizes, or the rate limit.
Happy to share exact endpoint shapes if anyone wants to build on it.
