# r/ClaudeAI

**Title:** A keyless MCP server for US public records (159 tools, SEC/FDA/sanctions/contracts) — free to add

**Body:**

I built a read-only MCP server called MORVS and made it keyless so Claude can use
it without any signup or auth header.

**Add it to Claude Desktop / claude.ai:** Settings → Connectors → Add custom
connector → `https://api.morvs.ai/mcp`

**Claude Code:**

```
/plugin marketplace add morvs-ai/morvs-plugins
/plugin install morvs@morvs
```

The plugin ships four skills that keep Claude honest: `public-records-research`
(resolve an entity, build a dated timeline, cite each record),
`compliance-screening` (sanctions/debarment checks with coverage caveats),
`market-signals` (insider activity, FINRA short data as dated evidence) and
`dataset-finder`.

What's behind it: 159 tools over 229 US datasets (~70.8M rows) — SEC filings, FDA
recalls, OFAC sanctions, SAM exclusions, HHS-OIG exclusions, DOJ and CFPB
enforcement, federal contracts, lobbying, FINRA, federal courts, plus 50 curated
accountability registers (drone registry, California data broker register, forced
labor, PFAS drinking water, ALPR, data breach notices…).

Things you can ask:
- "Summarize Pfizer's regulatory record from the last six months, citing each source."
- "Screen Acme Corp against public sanctions and debarment lists."
- "Find an open dataset on federal prison populations."

Try queries without installing anything: https://morvs.ai/api/mcp/ (click a preset,
it hits the live keyless REST API from your browser and shows the JSON + curl).

**Honest limits:** several indexes are partial local copies, so no match is not
clearance — verify on the official OFAC/SAM.gov/HHS-OIG lists. One dataset (USPTO
patents) is currently empty and eight slugs are stale since May 2026; the agent
reports freshness per dataset. Institution-level research, not legal advice.

Source and skills: https://github.com/morvs-ai/morvs-plugins (MIT).
Feedback on tool descriptions or response sizes is very welcome — that's what I'm
tuning next.
