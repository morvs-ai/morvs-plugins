# MORVS remote MCP connector — stdio bridge for Docker-based MCP clients and directory indexers.
# The server itself is hosted at https://api.morvs.ai/mcp (streamable HTTP, keyless).
# mcp-remote proxies stdio JSON-RPC to that endpoint so clients that only speak stdio
# (Glama introspection, Claude Desktop without HTTP connectors) can call all 159 tools.
FROM node:22-slim

RUN npm install -g mcp-remote@0.19.1 --no-fund --no-audit

ENTRYPOINT ["mcp-remote", "https://api.morvs.ai/mcp"]
