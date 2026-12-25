type Note = { level: 'good' | 'warn' | 'bad' | 'info'; text: string };
export type Hop = { from: string; by: string; time: string; at: number | null; delay: number | null; tls: boolean };

const address = (v?: string) => v?.match(/<([^<>\s]+@[^<>\s]+)>/)?.[1] ?? v?.match(/[^\s<>"',;]+@[^\s<>"',;]+/)?.[0] ?? '';
const domainOf = (a: string) => a.split('@')[1]?.toLowerCase().replace(/[>.]+$/, '') ?? '';
/** Close enough to compare owners: mail.example.com and example.com count as the same. */
const related = (a: string, b: string) => a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`);

/** Subjects often arrive encoded, for example =?UTF-8?B?...?= */
function decode(v: string) {
  return v.replace(/\?=\s+=\?/g, '?==?').replace(/=\?([^?]+)\?([bq])\?([^?]*)\?=/gi, (all, set: string, enc: string, data: string) => {
    try {
      const bin = enc.toLowerCase() === 'b' ? atob(data) : data.replace(/_/g, ' ').replace(/=([0-9a-f]{2})/gi, (_, h: string) => String.fromCharCode(parseInt(h, 16)));
      return new TextDecoder(set).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    } catch {
      return all;
    }
  });
}

export function parseHeaders(raw: string) {
  const list: [string, string][] = [];
  for (const line of raw.replace(/\r\n?/g, '\n').split('\n')) {
    const m = line.match(/^([A-Za-z][A-Za-z0-9-]*):\s?(.*)$/);
    if (m) list.push([m[1].toLowerCase(), m[2]]);
    else if (/^\s+\S/.test(line) && list.length) list[list.length - 1][1] += ` ${line.trim()}`;
    else if (!line.trim() && list.length > 3) break;
  }
  const get = (k: string) => list.find(([n]) => n === k)?.[1].trim();
  const received = list.filter(([n]) => n === 'received').map(([, v]) => v);
  if (!received.length && !get('from') && !get('authentication-results')) return null;

  const hops: Hop[] = received.reverse().map((v) => {
    const when = v.slice(v.lastIndexOf(';') + 1).trim();
    const at = v.includes(';') ? Date.parse(when.replace(/\s*\([^)]*\)\s*$/, '')) : NaN;
    return {
      from: v.match(/(?:^|\s)from\s+(\S+)/i)?.[1] ?? '',
      by: v.match(/\sby\s+(\S+)/i)?.[1] ?? v.match(/^by\s+(\S+)/i)?.[1] ?? '',
      time: Number.isNaN(at) ? '' : new Date(at).toUTCString(),
      at: Number.isNaN(at) ? null : at,
      delay: null,
      tls: /with\s+(ESMTPS|HTTPS|LMTPS)|TLS/i.test(v),
    };
  });
  hops.forEach((h, i) => {
    const before = hops[i - 1]?.at;
    if (i && h.at !== null && before != null) h.delay = (h.at - before) / 1000;
  });
  const timed = hops.filter((h) => h.at !== null);
  const total = timed.length > 1 ? Math.max(0, (timed[timed.length - 1].at! - timed[0].at!) / 1000) : null;

  const results = list.filter(([n]) => n === 'authentication-results' || n === 'arc-authentication-results').map(([, v]) => v);
  const main = list.filter(([n]) => n === 'authentication-results').map(([, v]) => v).join(' ; ') || results.join(' ; ');
  const pick = (k: string) => main.match(new RegExp(`(?:^|[\\s;])${k}=([a-z]+)`, 'i'))?.[1].toLowerCase() ?? '';
  const auth = { spf: pick('spf') || (get('received-spf')?.match(/^(\w+)/)?.[1].toLowerCase() ?? ''), dkim: pick('dkim'), dmarc: pick('dmarc') };

  const from = address(get('from'));
  const reply = address(get('reply-to'));
  const back = address(get('return-path')) || (main.match(/smtp\.mailfrom=([^\s;]+)/i)?.[1] ?? '');
  const spam = get('x-forefront-antispam-report') ?? '';
  const tag = (k: string) => spam.match(new RegExp(`(?:^|;)\\s*${k}:([^;]*)`))?.[1].trim() ?? '';
  const scl = tag('SCL') || get('x-ms-exchange-organization-scl') || '';
  const bcl = get('x-microsoft-antispam')?.match(/BCL:(\d+)/)?.[1] ?? '';

  const notes: Note[] = [];
  if (auth.dmarc === 'pass') notes.push({ level: 'good', text: `DMARC passed, so the sender really controls ${domainOf(from) || 'the From domain'}.` });
  else if (auth.dmarc && auth.dmarc !== 'none' && auth.dmarc !== 'bestguesspass') notes.push({ level: 'bad', text: `DMARC failed. This message may not really come from ${domainOf(from) || 'the address shown'}.` });
  else notes.push({ level: 'warn', text: 'No DMARC pass was recorded, so the From address is not proven.' });
  if (auth.spf && !['pass', 'none', 'neutral'].includes(auth.spf)) notes.push({ level: 'warn', text: 'SPF did not pass: the sending server is not on the domain owner’s list. Forwarded email often shows this too.' });
  if (auth.dkim && !['pass', 'none'].includes(auth.dkim)) notes.push({ level: 'warn', text: 'The DKIM signature did not check out. The message may have been changed on the way.' });
  if (reply && from && !related(domainOf(reply), domainOf(from))) notes.push({ level: 'bad', text: `Replies go to ${domainOf(reply)}, not to ${domainOf(from)}. This is common in payment fraud.` });
  if (back && from && !related(domainOf(back) || back.toLowerCase(), domainOf(from))) notes.push({ level: 'info', text: `The bounce address uses ${domainOf(back) || back}. Newsletters do this, and so do fakes, so read it with the DMARC result.` });
  const s = Number(scl);
  if (scl) notes.push(s >= 5 ? { level: 'warn', text: `Microsoft gave it a spam level of ${scl}, which sends it to Junk or quarantine.` } : { level: 'info', text: `Microsoft spam level: ${scl}. ${s === -1 ? 'It skipped spam filtering, for example because of a safe sender or a rule.' : 'It was not treated as spam.'}` });
  const slow = hops.filter((h) => (h.delay ?? 0) > 300);
  if (slow.length) notes.push({ level: 'warn', text: `${slow.length} step${slow.length > 1 ? 's' : ''} took more than five minutes. See the journey below.` });

  const facts = ([
    ['From', decode(get('from') ?? '')], ['To', decode(get('to') ?? '')], ['Reply-To', reply && reply !== from ? reply : ''], ['Bounce address', back],
    ['Date', get('date')], ['Message ID', get('message-id')], ['Sending IP', tag('CIP')], ['Sending country', tag('CTRY')],
    ['Microsoft category', tag('CAT')], ['Filter verdict', tag('SFV')], ['Bulk mail level', bcl],
  ] as [string, string | undefined][]).filter((x): x is [string, string] => Boolean(x[1]));
  return { subject: decode(get('subject') ?? ''), auth, notes, facts, hops, total };
}
