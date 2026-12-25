import { SITE_URL } from '@/lib/site';

/**
 * Guardrails shared by every public AI route (`/api/ask`, `/api/scope`).
 * None of this is billed to the model itself, it's cheap, synchronous
 * checks that run *before* an OpenAI call, so a blocked request never
 * spends a token.
 */

/** Vercel sets these on each deployment, so private preview links work too. */
const PREVIEW_HOSTS = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL].filter((h): h is string => Boolean(h));
const ALLOWED_HOSTS = new Set([new URL(SITE_URL).host, 'localhost:3000', '127.0.0.1:3000', 'localhost:3200', ...PREVIEW_HOSTS]);

/**
 * Reject requests that didn't originate from a page on this site. Headers
 * can be spoofed by a determined caller, so this isn't real authentication,
 * it's a cheap filter that stops casual scraping, other sites embedding a
 * fetch to this endpoint, and API tools/browser extensions poking it
 * directly, without adding any login system to a public marketing feature.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const source = origin || referer;
  if (!source) return false;
  try {
    return ALLOWED_HOSTS.has(new URL(source).host);
  } catch {
    return false;
  }
}

/**
 * A hard, sitewide daily ceiling on top of the per-IP rate limit in
 * `rate-limit.ts`, a circuit breaker so a determined caller rotating IPs
 * (or a bug looping requests) can't run up an unbounded bill in one day.
 * In-memory: resets on deploy/restart in addition to the UTC-midnight
 * rollover, which is an acceptable trade for not needing a shared store for
 * a single small marketing site.
 */
const DAILY_BUDGET = 300;
const counters = new Map<string, { day: string; count: number }>();

/**
 * `bucket` keeps separately-priced features on separate ceilings: a live
 * voice call costs far more than a text answer, so `/api/live/session` uses
 * its own, much smaller bucket instead of eating the text features' budget.
 */
export function withinDailyBudget(bucket = 'text', limit = DAILY_BUDGET): boolean {
  const today = new Date().toISOString().slice(0, 10);
  const entry = counters.get(bucket);
  if (!entry || entry.day !== today) {
    counters.set(bucket, { day: today, count: 1 });
    return 1 <= limit;
  }
  entry.count += 1;
  return entry.count <= limit;
}
