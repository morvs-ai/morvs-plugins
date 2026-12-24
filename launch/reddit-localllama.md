# r/LocalLLaMA

**Title:** Keyless MCP server for US public records — 159 tools over ~70.8M rows, works with local models that speak MCP

**Body:**

If you run a local model with an MCP-capable client, here's a free, keyless server
you can point at it:

```
https://api.morvs.ai/mcp   (streamable HTTP, no auth header)
```

It's read-only and stateless per request, so it doesn't need a local runtime — the
heavy lifting is 229 US public-record datasets (~70.8M rows) behind a Worker.

```bash
curl -s -X POST https://api.morvs.ai/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | head -c 300
```

159 tools covering SEC filings, FDA recalls, OFAC sanctions, SAM exclusions,
HHS-OIG exclusions, DOJ/CFPB enforcement, federal contracts, lobbying, FINRA,
federal courts, plus 50 curated accountability registers (drone registry, California
data broker register, forced labor, PFAS drinking water, ALPR, data breach
notices, surveillance orders…). Each response carries the record URL, access date
and primary source, which matters a lot with small local models — it gives them
something concrete to cite instead of hallucinating.

There's also a browser demo if you want to see response shapes before wiring up a
client: https://morvs.ai/api/mcp/ (click a preset, it fetches the live keyless REST
API and shows timing + JSON + curl).

Notes for local-model users:
- Tool count is high (159). If your client struggles with big tool lists, the four
  bundled skills in the plugin narrow the agent to a handful of entry points.
- Some payloads are large; cap `limit` in tool arguments.
- No match is not clearance — the indexes are partial local copies, verify
  sanctions/debarment on the official OFAC/SAM.gov/HHS-OIG lists.
- One dataset (USPTO patents) is currently empty; eight slugs are stale since May
  2026 and `dataset_freshness` reports that honestly.

Skills + manifests: https://github.com/morvs-ai/morvs-plugins (MIT). If you test
it against a small local model and it fumbles the tool calls, tell me which model
and I'll adjust the descriptions — that's the feedback I need most.
