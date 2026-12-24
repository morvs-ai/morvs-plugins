# Directory submissions

Same payload everywhere. Server URL: `https://api.morvs.ai/mcp` (streamable HTTP,
keyless, read-only). Registry name: `io.github.morvs-ai/morvs`.

**Short description (≤120 chars, used by most directories):**

> Keyless, read-only US public records for AI agents: SEC, FDA, sanctions, contracts, 50 registers.

**Long description:**

> MORVS exposes 159 read-only MCP tools over 229 US public-record datasets (~70.8M
> indexed rows): SEC filings, FDA recalls, OFAC sanctions, SAM exclusions, HHS-OIG
> exclusions, DOJ and CFPB enforcement, federal contracts, lobbying, FINRA, federal
> courts, plus 50 curated accountability registers (drone registry, California data
> broker register, forced-labor register, PFAS drinking-water register, ALPR register,
> data breach notices, surveillance orders and more). Keyless streamable HTTP, no auth
> header. Every response carries provenance: record URL, access date and primary
> source. Institution-level research; no match is not clearance.

**Categories / tags:** `government`, `public-records`, `osint`, `compliance`, `sec`,
`fda`, `sanctions`, `open-data`, `research`

---

## 1. Official MCP Registry

`server.json` in the repo root is the source of truth. Publish with:

```bash
mcp-publisher publish
```

Verify after publish:

```bash
curl -s "https://registry.modelcontextprotocol.io/v0/servers?search=io.github.morvs-ai" | head -c 400
```

## 2. Smithery

```bash
npx -y @smithery/cli mcp add morvs --url https://api.morvs.ai/mcp
```

On `smithery.ai`, submit via "Add server" → remote HTTP → paste
`https://api.morvs.ai/mcp`, name `morvs`, use the short description above, repo
`https://github.com/morvs-ai/morvs-plugins`.

## 3. Glama

`glama.json` already declares the maintainer (`EmperorMew`). Submit the repo at
`https://glama.ai/mcp/servers/submit` with the GitHub URL
`https://github.com/morvs-ai/morvs-plugins`; Glama reads `server.json` and the
`remotes` entry.

## 4. PulseMCP

Submit at `https://www.pulsemcp.com/submit` with:
- Server URL: `https://api.morvs.ai/mcp`
- Repo: `https://github.com/morvs-ai/morvs-plugins`
- Docs: `https://morvs.ai/api/`
- Description: long description above.

## 5. `awesome-mcp-servers` pull request

Open a PR adding one line under the **Government / Public Data** section (alphabetical):

```markdown
- [morvs-ai/morvs-plugins](https://github.com/morvs-ai/morvs-plugins) — Keyless, read-only US public records for agents: SEC, FDA, sanctions, contracts and 50 accountability registers over streamable HTTP.
```

PR body:

> Adds MORVS, a keyless read-only MCP server (streamable HTTP at
> `https://api.morvs.ai/mcp`) exposing 159 tools over 229 US public-record datasets
> (~70.8M rows) with per-record provenance. Listed in the official MCP Registry as
> `io.github.morvs-ai/morvs`. No auth required to try it:
> `curl -s -X POST https://api.morvs.ai/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`

## 6. Other listings worth 5 minutes each

- `mcp.so` — submit repo URL
- `mcpservers.org` — submit repo URL
- `cursor.directory` — submit as remote HTTP server
- `Cline` / `Roo` MCP marketplace — repo URL
- Claude Desktop: Settings → Connectors → Add custom connector → `https://api.morvs.ai/mcp`

## Checklist per directory

- [ ] URL is `https://api.morvs.ai/mcp`, not a docs page
- [ ] Description matches the short description above (no pricing in the first line)
- [ ] License listed as MIT (plugin files) with data-terms link `https://api.morvs.ai/license`
- [ ] Repo link points at `morvs-ai/morvs-plugins`
- [ ] Verified live with `POST tools/list` before submitting
