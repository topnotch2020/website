#!/usr/bin/env node
/**
 * Stops a website deploy that would ship with a missing or dead backend URL.
 * Runs before `vite build` in the `vercel-build` script (Vercel deploys only).
 * VITE_API_BASE_URL is the server origin WITHOUT /api/v1.
 */
const apiBase = (process.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

const fail = (msg) => {
  console.error(`\n[check-api-url] DEPLOY STOPPED: ${msg}`);
  console.error("[check-api-url] Fix VITE_API_BASE_URL in Vercel → Project → Settings → Environment Variables.\n");
  process.exit(1);
};

if (!apiBase) fail("VITE_API_BASE_URL is not set.");
if (!apiBase.startsWith("https://")) fail(`URL must use https: ${apiBase}`);
if (/\/api\/v1$/.test(apiBase)) fail(`URL must NOT end with /api/v1 (the code adds it): ${apiBase}`);

try {
  const res = await fetch(`${apiBase}/health`, {
    headers: { "ngrok-skip-browser-warning": "true" },
    signal: AbortSignal.timeout(20000),
  });
  const text = await res.text();
  let body = null;
  try {
    body = JSON.parse(text);
  } catch {}
  if (!res.ok || body?.status !== "UP") {
    fail(`${apiBase}/health answered HTTP ${res.status}: ${text.slice(0, 120).replace(/\s+/g, " ")}`);
  }
  console.log(`[check-api-url] OK: ${apiBase} is UP`);
} catch (err) {
  fail(`cannot reach ${apiBase}/health (${err.message})`);
}
