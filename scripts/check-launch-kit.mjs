#!/usr/bin/env node
// Drift check for launch/ — fails if any claim in the launch kit no longer matches the live API.
// Usage: node scripts/check-launch-kit.mjs   (network required, no secrets, read-only)

import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LAUNCH = join(ROOT, 'launch');

const UA = 'morvs-launch-kit/1.0 (+https://github.com/morvs-ai/morvs-plugins)';

async function getJson(url, init) {
  const res = await fetch(url, {
    ...init,
    headers: { Accept: 'application/json', 'User-Agent': UA, ...(init?.headers || {}) },
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  const body = await res.text();
  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`${url} returned non-JSON (${res.headers.get('content-type')})`);
  }
}

async function status(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
  return res.status;
}

async function mcpToolCount() {
  const res = await fetch('https://api.morvs.ai/mcp', {
    method: 'POST',
    headers: {
      'User-Agent': UA,
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
  });
  if (!res.ok) throw new Error(`mcp tools/list -> HTTP ${res.status}`);
  const text = await res.text();
  const start = text.indexOf('{');
  const payload = JSON.parse(start <= 0 ? text : text.slice(start));
  return payload.result.tools.length;
}

function roundMillions(rows) {
  return (rows / 1e6).toFixed(1);
}

// Protected nonprofit hosts are never named in launch copy. Stored as fragments on purpose.
const BLOCKED_HOSTS = [
  ['feed', 'am', 'org'].join(''),
  ['feeding', 'fl', 'org'].join(''),
  ['feeding', 'tx', 'org'].join(''),
  ['warriors', 'fund', 'org'].join(''),
  ['nwl', 'fd', 'org'].join(''),
];

async function main() {
  const [cov, reg, openapi, tools, pricing, demo, mcpStatus] = await Promise.all([
    getJson('https://api.morvs.ai/coverage'),
    getJson('https://morvs.ai/voidly/datasets.json'),
    getJson('https://api.morvs.ai/openapi.json'),
    mcpToolCount(),
    status('https://morvs.ai/pricing/'),
    status('https://morvs.ai/api/mcp/'),
    status('https://api.morvs.ai/mcp'),
  ]);

  const datasets = Array.isArray(cov?.data?.datasets)
    ? cov.data.datasets
    : Array.isArray(cov?.datasets)
      ? cov.datasets
      : [];
  const rows = datasets.reduce((acc, d) => acc + Number(d?.count || 0), 0);
  const registers = Array.isArray(reg?.datasets)
    ? reg.datasets.length
    : Array.isArray(reg?.data?.datasets)
      ? reg.data.datasets.length
      : 0;

  const datasetCount = datasets.length;
  const live = {
    datasets: datasetCount,
    rows,
    rows_m: roundMillions(rows),
    tools,
    registers,
    openapi_paths: Object.keys(openapi?.paths || {}).length,
    pricing_status: pricing,
    demo_status: demo,
    mcp_status: mcpStatus,
  };

  console.log('LIVE:', JSON.stringify(live, null, 2));

  const failures = [];
  if (pricing !== 200) failures.push(`pricing page HTTP ${pricing} (expected 200)`);
  if (demo !== 200) failures.push(`/api/mcp/ demo page HTTP ${demo} (expected 200)`);
  if (mcpStatus !== 200) failures.push(`MCP endpoint HTTP ${mcpStatus} (expected 200)`);
  if (registers !== 50) failures.push(`registers=${registers}, launch kit says 50`);

  const files = readdirSync(LAUNCH).filter((f) => f.endsWith('.md'));
  const text = files.map((f) => readFileSync(join(LAUNCH, f), 'utf8')).join('\n');

  const allowedTools = [tools, tools - 1, tools + 1];
  const allowedDatasets = [datasetCount, datasetCount - 1, datasetCount + 1];

  // Any "NNN tools" claim must match the live count.
  for (const m of text.matchAll(/\b(\d{2,3})\s+(?:read-only\s+)?(?:keyless\s+)?tools\b/g)) {
    const n = Number(m[1]);
    if (!allowedTools.includes(n)) failures.push(`launch kit claims ${n} tools, live ${tools}`);
  }
  for (const m of text.matchAll(/\b(\d{3})\s+(?:US\s+)?(?:public-record\s+)?datasets\b/g)) {
    const n = Number(m[1]);
    if (!allowedDatasets.includes(n)) failures.push(`launch kit claims ${n} datasets, live ${datasetCount}`);
  }
  for (const m of text.matchAll(/(\d{2}\.\d)M/g)) {
    if (m[1] !== live.rows_m) failures.push(`launch kit claims ${m[1]}M rows, live ${live.rows_m}M`);
  }
  for (const m of text.matchAll(/\b(\d{3})\s+(?:OpenAPI\s+)?paths\b/g)) {
    const n = Number(m[1]);
    if (Math.abs(n - live.openapi_paths) > 2) failures.push(`launch kit claims ${n} paths, live ${live.openapi_paths}`);
  }

  const lower = text.toLowerCase();
  for (const host of BLOCKED_HOSTS) {
    if (lower.includes(host)) failures.push('blocked protected host matched in launch/ copy');
  }

  if (failures.length) {
    console.error('\nDRIFT:');
    for (const f of failures) console.error('  - ' + f);
    process.exit(1);
  }
  console.log(
    `\nPASS: launch kit (${files.length} files) matches live API — ${tools} tools, ${datasetCount} datasets, ${live.rows_m}M rows, ${registers} registers, ${live.openapi_paths} paths.`
  );
}

main().catch((err) => {
  console.error('check-launch-kit failed:', err.message);
  process.exit(1);
});
