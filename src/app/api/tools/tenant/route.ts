import { clientKey, isRateLimited } from '@/lib/rate-limit';
import { isSameOrigin } from '@/lib/ai/guard';
import { cleanDomain } from '@/lib/tools/domain';

const REGIONS: Record<string, string> = { NA: 'North America', EU: 'Europe', AS: 'Asia Pacific', OC: 'Oceania', SA: 'South America', AF: 'Africa', WW: 'Worldwide', USGov: 'US Government', USG: 'US Government' };

/** Reads Microsoft's public sign-in document for a domain. No sign-in, and nothing private is returned. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return Response.json({ error: 'Forbidden.' }, { status: 403 });
  if (isRateLimited(`tenant:${clientKey(request)}`, 20)) return Response.json({ error: 'That is a lot of lookups. Please wait a minute and try again.' }, { status: 429 });
  const body = (await request.json().catch(() => null)) as { domain?: unknown } | null;
  const domain = cleanDomain(body?.domain);
  if (!domain) return Response.json({ error: 'Enter a domain such as example.com.' }, { status: 400 });
  try {
    const res = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(domain)}/v2.0/.well-known/openid-configuration`, { signal: AbortSignal.timeout(6000), cache: 'no-store' });
    if (res.status === 400 || res.status === 404) return Response.json({ domain, found: false });
    if (!res.ok) throw new Error(String(res.status));
    const doc = (await res.json()) as { issuer?: string; tenant_region_scope?: string; tenant_region_sub_scope?: string; cloud_instance_name?: string };
    const id = doc.issuer?.match(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/i)?.[0];
    if (!id) return Response.json({ domain, found: false });
    const scope = doc.tenant_region_scope ?? '';
    return Response.json({ domain, found: true, id, region: REGIONS[scope] ?? scope, subRegion: doc.tenant_region_sub_scope ?? null, cloud: doc.cloud_instance_name ?? null, issuer: doc.issuer });
  } catch {
    return Response.json({ error: 'Microsoft did not answer in time. Please try again.' }, { status: 502 });
  }
}
