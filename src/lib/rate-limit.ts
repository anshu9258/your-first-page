// Minimal in-memory rate limiter, keyed by hashed IP.
//
// This is sufficient for a single-instance deployment. If you deploy to a
// multi-instance/serverless platform where each request can land on a
// different process (e.g. Vercel), replace this with a shared store such as
// Upstash Redis (@upstash/ratelimit) so limits are enforced globally.

const WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const existing = hits.get(key) ?? [];
  const withinWindow = existing.filter((ts) => now - ts < WINDOW_MS);

  if (withinWindow.length >= MAX_REQUESTS) {
    hits.set(key, withinWindow);
    return true;
  }

  withinWindow.push(now);
  hits.set(key, withinWindow);
  return false;
}

export async function hashIp(ip: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(ip);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
