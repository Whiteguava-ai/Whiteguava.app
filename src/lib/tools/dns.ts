import { createPublicKey } from 'node:crypto';

/** DNS over HTTPS, so lookups also work where plain DNS is blocked. */
const TYPES = { A: 1, MX: 15, TXT: 16, CNAME: 5 } as const;
const RESOLVERS = ['https://cloudflare-dns.com/dns-query', 'https://dns.google/resolve'];

type Answer = { name: string; type: number; TTL: number; data: string };
export class DnsError extends Error {}

async function query(name: string, type: keyof typeof TYPES): Promise<{ exists: boolean; answers: Answer[] }> {
  for (const base of RESOLVERS) {
    try {
      const res = await fetch(`${base}?name=${encodeURIComponent(name)}&type=${type}`, { headers: { Accept: 'application/dns-json' }, signal: AbortSignal.timeout(4000), cache: 'no-store' });
      if (!res.ok) continue;
      const json = (await res.json()) as { Status: number; Answer?: Answer[] };
      if (json.Status !== 0 && json.Status !== 3) continue;
      return { exists: json.Status === 0, answers: (json.Answer ?? []).filter((a) => a.type === TYPES[type]) };
    } catch {
      // Try the next resolver.
    }
  }
  throw new DnsError(`No DNS answer for ${name}`);
}

/** Long TXT records arrive in quoted pieces that have to be joined. */
const text = (d: string) => (d.startsWith('"') ? [...d.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1].replace(/\\(.)/g, '$1')).join('') : d);
const txt = async (name: string) => (await query(name, 'TXT')).answers.map((a) => text(a.data));

export type Note = { level: 'good' | 'warn' | 'bad' | 'info'; text: string };

/* ---------- MX ---------- */
const PROVIDERS: [RegExp, string][] = [
  [/\.mail\.protection\.outlook\.com$|\.mx\.microsoft$/, 'Microsoft 365'],
  [/(^|\.)(aspmx.*\.google|googlemail|smtp\.google|google)\.com$/, 'Google Workspace'],
  [/\.zoho\.(com|in|eu|com\.au)$|\.zohomail\./, 'Zoho Mail'],
  [/\.pphosted\.com$|\.ppe-hosted\.com$/, 'Proofpoint'],
  [/\.mimecast\./, 'Mimecast'],
  [/\.barracudanetworks\.com$/, 'Barracuda'],
  [/\.iphmx\.com$/, 'Cisco Secure Email'],
  [/\.secureserver\.net$/, 'GoDaddy'],
  [/\.amazonaws\.com$/, 'Amazon SES'],
  [/\.protonmail\.ch$/, 'Proton Mail'],
  [/\.messagingengine\.com$/, 'Fastmail'],
  [/\.yahoodns\.net$/, 'Yahoo'],
  [/\.icloud\.com$/, 'iCloud Mail'],
  [/\.mailgun\.org$/, 'Mailgun'],
  [/\.titan\.email$/, 'Titan'],
  [/\.hostinger\.|\.hostinger$/, 'Hostinger'],
];

export async function checkMx(domain: string) {
  const { exists, answers } = await query(domain, 'MX');
  const notes: Note[] = [];
  if (!exists) return { exists, records: [], provider: null, notes: [{ level: 'bad', text: 'This domain does not exist in public DNS.' }] as Note[] };
  const rows = answers
    .map((a) => {
      const [priority, host] = a.data.split(/\s+/);
      return { priority: Number(priority), host: (host ?? '').replace(/\.$/, '').toLowerCase(), ttl: a.TTL };
    })
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 12);
  const refuses = rows.length === 1 && rows[0].host === '';
  const records = refuses ? [] : await Promise.all(rows.map(async (r) => ({ ...r, ips: (await query(r.host, 'A').catch(() => ({ answers: [] as Answer[] }))).answers.map((a) => a.data).slice(0, 4), provider: PROVIDERS.find(([re]) => re.test(r.host))?.[1] ?? null })));
  const provider = records.find((r) => r.provider)?.provider ?? null;
  if (refuses) notes.push({ level: 'info', text: 'This domain says it does not accept email (a null MX record).' });
  else if (!records.length) notes.push({ level: 'bad', text: 'No MX records found, so this domain cannot reliably receive email.' });
  else {
    notes.push({ level: 'good', text: `${records.length} mail server${records.length > 1 ? 's' : ''} found${provider ? `. Mail is handled by ${provider}` : ''}.` });
    const dead = records.filter((r) => !r.ips.length);
    if (dead.length) notes.push({ level: 'warn', text: `No IPv4 address found for ${dead.map((d) => d.host).join(', ')}.` });
    if (new Set(records.map((r) => r.provider ?? r.host.split('.').slice(-2).join('.'))).size > 1) notes.push({ level: 'warn', text: 'Mail servers from more than one provider are listed. Remove old ones, or some messages will go to the wrong place.' });
  }
  return { exists, records, provider, notes };
}

/* ---------- SPF ---------- */
export type SpfNode = { domain: string; record: string | null; lookups: number; senders: string[]; children: SpfNode[] };

export async function checkSpf(domain: string) {
  let total = 0;
  let fetched = 0;
  const seen = new Set<string>();
  let doubled = false;
  const walk = async (d: string, depth: number): Promise<SpfNode> => {
    seen.add(d);
    fetched++;
    const found = (await txt(d).catch(() => [])).filter((r) => /^v=spf1(\s|$)/i.test(r));
    if (found.length > 1) doubled ||= depth === 0;
    const record = found[0] ?? null;
    const node: SpfNode = { domain: d, record, lookups: 0, senders: [], children: [] };
    if (!record) return node;
    const hasAll = /\s[+~?-]?all(\s|$)/i.test(record);
    for (const raw of record.split(/\s+/).slice(1)) {
      const part = raw.replace(/^[+~?-]/, '');
      const [, kind, , value = ''] = part.match(/^([a-z0-9]+)([:=](.*))?$/i) ?? part.match(/^(a|mx)(\/)(.*)$/i) ?? [];
      const k = kind?.toLowerCase();
      if (!k) continue;
      if (k === 'ip4' || k === 'ip6') node.senders.push(value);
      if (['include', 'a', 'mx', 'ptr', 'exists'].includes(k) || (k === 'redirect' && !hasAll)) {
        node.lookups++;
        total++;
      }
      if ((k === 'include' || (k === 'redirect' && !hasAll)) && value && !value.includes('%') && !seen.has(value.toLowerCase()) && depth < 6 && fetched < 24) node.children.push(await walk(value.toLowerCase(), depth + 1));
    }
    return node;
  };
  const tree = await walk(domain, 0);
  const notes: Note[] = [];
  const all = tree.record?.match(/\s([+~?-]?)all(\s|$)/i);
  if (!tree.record) notes.push({ level: 'bad', text: 'No SPF record found. Anyone can send email that looks like it came from this domain.' });
  else {
    if (doubled) notes.push({ level: 'bad', text: 'More than one SPF record found. Only one is allowed, so receivers will treat SPF as broken.' });
    if (total > 10) notes.push({ level: 'bad', text: `This record needs ${total} DNS lookups. The limit is 10, so SPF fails with a permanent error.` });
    else notes.push({ level: total > 8 ? 'warn' : 'good', text: `${total} of the 10 allowed DNS lookups used.` });
    const q = all ? all[1] || '+' : null;
    if (q === '-') notes.push({ level: 'good', text: 'Ends in -all: servers not on the list are rejected.' });
    else if (q === '~') notes.push({ level: 'good', text: 'Ends in ~all: servers not on the list are marked as suspicious. This is fine when DMARC is enforced.' });
    else if (q === '?') notes.push({ level: 'warn', text: 'Ends in ?all, which gives no protection. Use ~all or -all.' });
    else if (q === '+') notes.push({ level: 'bad', text: 'Ends in +all, which lets the whole internet send as you. Change it to ~all or -all.' });
    else if (!/redirect=/i.test(tree.record)) notes.push({ level: 'warn', text: 'The record has no "all" at the end, so unknown senders are not judged. Add ~all or -all.' });
    if (/\sptr[\s:]/i.test(`${tree.record} `)) notes.push({ level: 'warn', text: 'The record uses ptr, which is slow and no longer recommended.' });
  }
  return { tree, total, notes };
}

/* ---------- DMARC ---------- */
export async function checkDmarc(domain: string) {
  const labels = domain.split('.');
  let record: string | null = null;
  let at = domain;
  let count = 0;
  for (let i = 0; i <= labels.length - 2 && i < 5 && !record; i++) {
    at = labels.slice(i).join('.');
    const found = (await txt(`_dmarc.${at}`)).filter((r) => /^v=DMARC1\s*(;|$)/i.test(r));
    count = found.length;
    record = found[0] ?? null;
  }
  const notes: Note[] = [];
  const tags: Record<string, string> = {};
  if (!record) {
    notes.push({ level: 'bad', text: 'No DMARC record found. Receivers get no instruction on what to do with fake email from this domain.' });
    return { record, at: null, tags, notes };
  }
  for (const part of record.split(';')) {
    const i = part.indexOf('=');
    if (i > 0) tags[part.slice(0, i).trim().toLowerCase()] = part.slice(i + 1).trim();
  }
  if (count > 1) notes.push({ level: 'bad', text: 'More than one DMARC record found, so receivers will ignore all of them.' });
  if (at !== domain) notes.push({ level: 'info', text: `The policy is inherited from ${at}.` });
  const p = (at !== domain && tags.sp ? tags.sp : tags.p)?.toLowerCase();
  if (p === 'reject') notes.push({ level: 'good', text: 'Policy is reject: fake email from this domain is refused.' });
  else if (p === 'quarantine') notes.push({ level: 'good', text: 'Policy is quarantine: fake email goes to spam. Move to reject when your reports are clean.' });
  else if (p === 'none') notes.push({ level: 'warn', text: 'Policy is none: you can watch, but fake email is still delivered.' });
  else notes.push({ level: 'bad', text: 'The policy (p=) is missing or misspelled.' });
  if (tags.pct && tags.pct !== '100') notes.push({ level: 'warn', text: `Only ${tags.pct}% of failing email is covered by the policy.` });
  if (tags.rua) notes.push({ level: 'good', text: 'Summary reports are switched on.' });
  else notes.push({ level: 'warn', text: 'No report address (rua=), so you cannot see who is sending as you.' });
  return { record, at, tags, notes };
}

/* ---------- DKIM ---------- */
const SELECTORS = ['selector1', 'selector2', 'google', 'default', 'dkim', 'mail', 's1', 's2', 'k1', 'k2', 'k3', 'zoho', 'zmail', 'mandrill', 'mxvault', 'sig1', 'fm1', 'fm2', 'protonmail', 'smtp', 'email', 'key1', 'hs1', 'hs2', 'titan1', 'brevo1', 'mailjet'];
const SENDER: Record<string, string> = { selector1: 'Microsoft 365', selector2: 'Microsoft 365', google: 'Google Workspace', zoho: 'Zoho Mail', zmail: 'Zoho Mail', k1: 'Mailchimp', k2: 'Mailchimp', k3: 'Mailchimp', mandrill: 'Mailchimp Transactional', sig1: 'iCloud Mail', fm1: 'Fastmail', fm2: 'Fastmail', protonmail: 'Proton Mail', hs1: 'HubSpot', hs2: 'HubSpot', brevo1: 'Brevo', mailjet: 'Mailjet', titan1: 'Titan' };

export async function checkDkim(domain: string, selector?: string) {
  const list = selector ? [selector] : SELECTORS;
  const found = await Promise.all(
    list.map(async (s) => {
      const record = (await txt(`${s}._domainkey.${domain}`).catch(() => [])).find((r) => /(^|;)\s*p=/i.test(r));
      if (!record) return null;
      const key = record.match(/(?:^|;)\s*p=([^;]*)/i)?.[1].replace(/\s+/g, '') ?? '';
      const type = record.match(/(?:^|;)\s*k=([^;\s]*)/i)?.[1].toLowerCase() ?? 'rsa';
      let bits: number | null = null;
      if (key && type === 'rsa') {
        try {
          bits = createPublicKey({ key: Buffer.from(key, 'base64'), format: 'der', type: 'spki' }).asymmetricKeyDetails?.modulusLength ?? null;
        } catch {
          bits = null;
        }
      }
      return { selector: s, sender: SENDER[s] ?? null, type, bits, revoked: !key, testing: /(?:^|;)\s*t=[^;]*y/i.test(record), record: record.slice(0, 1200) };
    }),
  );
  const keys = found.filter((k): k is NonNullable<typeof k> => Boolean(k));
  const notes: Note[] = [];
  const live = keys.filter((k) => !k.revoked);
  if (!keys.length) notes.push(selector ? { level: 'bad', text: `No DKIM key at ${selector}._domainkey.${domain}.` } : { level: 'warn', text: `No key found under ${SELECTORS.length} common selector names. DKIM may still be on under another name: look for s= in the DKIM-Signature line of an email you sent, and enter it above.` });
  if (live.length) notes.push({ level: 'good', text: `${live.length} working DKIM key${live.length > 1 ? 's' : ''} found.` });
  for (const k of live) {
    if (k.bits && k.bits < 1024) notes.push({ level: 'bad', text: `${k.selector} uses a ${k.bits}-bit key, which can be broken. Replace it with 2048 bits.` });
    else if (k.bits && k.bits < 2048) notes.push({ level: 'warn', text: `${k.selector} uses a ${k.bits}-bit key. It works, but 2048 bits is the better choice today.` });
    if (k.testing) notes.push({ level: 'warn', text: `${k.selector} is marked as testing (t=y), so receivers may ignore it.` });
  }
  for (const k of keys.filter((x) => x.revoked)) notes.push({ level: 'info', text: `${k.selector} has been switched off (empty key).` });
  return { keys, notes };
}

export type MxResult = Awaited<ReturnType<typeof checkMx>>;
export type SpfResult = Awaited<ReturnType<typeof checkSpf>>;
export type DmarcResult = Awaited<ReturnType<typeof checkDmarc>>;
export type DkimResult = Awaited<ReturnType<typeof checkDkim>>;
