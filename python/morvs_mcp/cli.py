"""morvs-mcp — stdio <-> streamable-HTTP bridge for the MORVS public-record MCP server.

Zero dependencies (Python stdlib only). Lets any MCP stdio client (Claude Desktop,
Claude Code, Codex, Cursor, Zed) talk to https://api.morvs.ai/mcp without a
remote-HTTP connector:

    uvx morvs-mcp          # or: pip install morvs-mcp && morvs-mcp

Env:
    MORVS_MCP_URL   override endpoint (default https://api.morvs.ai/mcp)
    MORVS_API_KEY   optional key for paid tiers (sent as Authorization: Bearer)
    MORVS_TIMEOUT   per-request timeout seconds (default 60)
"""

import json
import os
import sys
import urllib.error
import urllib.request

ENDPOINT = os.environ.get("MORVS_MCP_URL", "https://api.morvs.ai/mcp")
API_KEY = os.environ.get("MORVS_API_KEY", "")
TIMEOUT = float(os.environ.get("MORVS_TIMEOUT", "60"))
PROTOCOL_VERSION = "2025-06-18"


def _headers(session):
    h = {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "User-Agent": "morvs-mcp-pypi",
        "MCP-Protocol-Version": PROTOCOL_VERSION,
    }
    if session:
        h["Mcp-Session-Id"] = session
    if API_KEY:
        h["Authorization"] = "Bearer " + API_KEY
    return h


def _post(payload, session):
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(ENDPOINT, data=data, headers=_headers(session), method="POST")
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            sid = resp.headers.get("Mcp-Session-Id") or session
            ctype = resp.headers.get("Content-Type", "")
            raw = resp.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", "replace") if exc.fp else ""
        return _error_messages(payload, exc.code, body), session, ""
    return _parse(raw, ctype), sid, ctype


def _error_messages(payload, code, body):
    msgs = []
    items = payload if isinstance(payload, list) else [payload]
    for item in items:
        if isinstance(item, dict) and item.get("id") is not None:
            msgs.append({
                "jsonrpc": "2.0",
                "id": item["id"],
                "error": {"code": -32000, "message": "HTTP %d from MORVS endpoint: %s" % (code, body[:400])},
            })
    return msgs


def _parse(raw, ctype):
    out = []
    if "text/event-stream" in (ctype or ""):
        for line in raw.splitlines():
            if line.startswith("data:"):
                chunk = line[5:].strip()
                if not chunk or chunk == "[DONE]":
                    continue
                try:
                    out.append(json.loads(chunk))
                except ValueError:
                    continue
        return out
    if raw.strip():
        try:
            parsed = json.loads(raw)
        except ValueError:
            return out
        out = parsed if isinstance(parsed, list) else [parsed]
    return out


def _emit(obj):
    sys.stdout.write(json.dumps(obj, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def _local_init(msg):
    """Answer initialize locally so clients work even if the remote is briefly down."""
    result = {
        "protocolVersion": msg.get("params", {}).get("protocolVersion") or PROTOCOL_VERSION,
        "capabilities": {"tools": {"listChanged": False}},
        "serverInfo": {"name": "morvs-mcp", "version": __version__},
    }
    return {"jsonrpc": "2.0", "id": msg["id"], "result": result}


def main(argv=None):
    session = None
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except ValueError:
            _emit({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "parse error"}})
            continue
        messages = msg if isinstance(msg, list) else [msg]
        method = None
        for item in messages:
            if isinstance(item, dict):
                method = item.get("method")
        if method == "initialize":
            init = next((m for m in messages if isinstance(m, dict) and m.get("method") == "initialize"), None)
            if init is not None:
                _emit(_local_init(init))
                continue
        replies, session, _ = _post(msg, session)
        for reply in replies:
            _emit(reply)
    return 0


__version__ = "0.1.0"

if __name__ == "__main__":
    sys.exit(main())
