import { clientKey, isRateLimited } from '@/lib/rate-limit';
import { isSameOrigin } from '@/lib/ai/guard';
import { cleanDomain } from '@/lib/tools/domain';
import { checkDkim, checkDmarc, checkMx, checkSpf, DnsError } from '@/lib/tools/dns';

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return Response.json({ error: 'Forbidden.' }, { status: 403 });
  if (isRateLimited(`dns:${clientKey(request)}`, 30)) return Response.json({ error: 'That is a lot of checks. Please wait a minute and try again.' }, { status: 429 });
  const body = (await request.json().catch(() => null)) as { domain?: unknown; kind?: unknown; selector?: unknown } | null;
  const domain = cleanDomain(body?.domain);
  if (!domain) return Response.json({ error: 'Enter a domain such as example.com.' }, { status: 400 });
  const selector = String(body?.selector ?? '').trim().toLowerCase();
  if (selector && !/^[a-z0-9]([a-z0-9._-]{0,61}[a-z0-9])?$/.test(selector)) return Response.json({ error: 'That selector name is not valid.' }, { status: 400 });
  try {
    switch (body?.kind) {
      case 'mx': return Response.json({ domain, kind: 'mx', ...(await checkMx(domain)) });
      case 'spf': return Response.json({ domain, kind: 'spf', ...(await checkSpf(domain)) });
      case 'dmarc': return Response.json({ domain, kind: 'dmarc', ...(await checkDmarc(domain)) });
      case 'dkim': return Response.json({ domain, kind: 'dkim', ...(await checkDkim(domain, selector || undefined)) });
      default: return Response.json({ error: 'Unknown check.' }, { status: 400 });
    }
  } catch (err) {
    if (!(err instanceof DnsError)) console.error('[api/tools/dns]', err);
    return Response.json({ error: 'DNS did not answer in time. Please try again.' }, { status: 502 });
  }
}
