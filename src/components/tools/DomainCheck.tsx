'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, Search } from 'lucide-react';
import type { DkimResult, DmarcResult, MxResult, SpfNode, SpfResult } from '@/lib/tools/dns';
import DmarcMaker from './DmarcMaker';
import { CodeLine, Notes, Panel, TextField, go } from './ui';

type Kind = 'mx' | 'spf' | 'dmarc' | 'dkim';
type Result = { domain: string } & ((MxResult & { kind: 'mx' }) | (SpfResult & { kind: 'spf' }) | (DmarcResult & { kind: 'dmarc' }) | (DkimResult & { kind: 'dkim' }));
const PAGES: [Kind, string, string][] = [['dmarc', 'DMARC', '/tools/dmarc-checker'], ['spf', 'SPF', '/tools/spf-checker'], ['dkim', 'DKIM', '/tools/dkim-checker'], ['mx', 'MX', '/tools/mx-lookup']];

function Tree({ node }: { node: SpfNode }) {
  return (
    <li className="mt-4 border-l-2 border-line-2 pl-5">
      <p className="font-semibold">{node.domain} <span className="font-normal text-fg-2">{node.record ? `${node.lookups} lookup${node.lookups === 1 ? '' : 's'}` : 'no SPF record'}</span></p>
      {node.record && <code className="mt-1 block break-all font-mono text-sm leading-relaxed text-fg-2">{node.record}</code>}
      {node.children.length > 0 && <ul>{node.children.map((c) => <Tree key={c.domain} node={c} />)}</ul>}
    </li>
  );
}

const TAGS: Record<string, string> = { v: 'Version', p: 'Policy', sp: 'Policy for subdomains', np: 'Policy for unused subdomains', pct: 'Share of email covered', rua: 'Summary reports go to', ruf: 'Failure reports go to', adkim: 'DKIM matching', aspf: 'SPF matching', fo: 'When to send failure reports', ri: 'Report interval in seconds', rf: 'Failure report format', t: 'Testing mode', psd: 'Public suffix' };
const say = (tag: string, v: string) => ((tag === 'adkim' || tag === 'aspf') ? ({ r: 'Relaxed', s: 'Strict' }[v.toLowerCase()] ?? v) : tag === 'pct' ? `${v}%` : v.replace(/mailto:/g, ''));

export default function DomainCheck({ kind }: { kind: Kind }) {
  const given = useSearchParams().get('domain') ?? '';
  const [domain, setDomain] = useState(given);
  const [selector, setSelector] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [r, setR] = useState<Result | null>(null);
  const ran = useRef('');

  const run = useCallback(async (d: string, sel: string) => {
    if (!d.trim()) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/tools/dns', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, domain: d, selector: sel }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setR(json);
      window.history.replaceState(null, '', `?domain=${encodeURIComponent(json.domain)}`);
      ran.current = json.domain;
    } catch (e) {
      setR(null);
      setError(e instanceof Error && e.message !== 'Failed to fetch' ? e.message : 'We could not run the check. Please try again.');
    } finally {
      setBusy(false);
    }
  }, [kind]);

  // A domain carried over from another check runs on arrival.
  useEffect(() => {
    if (!given || ran.current === given) return;
    ran.current = given;
    const t = setTimeout(() => run(given, ''), 0);
    return () => clearTimeout(t);
  }, [given, run]);

  return (
    <div className="space-y-6">
      <Panel>
        <form onSubmit={(e) => { e.preventDefault(); run(domain, selector); }} className="flex flex-col gap-4 md:flex-row md:items-end">
          <TextField label="Domain or email address" value={domain} set={setDomain} placeholder="yourcompany.com" maxLength={200} inputMode="url" className="flex-1" />
          {kind === 'dkim' && <TextField label="Selector (optional)" value={selector} set={setSelector} placeholder="selector1" maxLength={63} className="md:w-60" />}
          <button type="submit" disabled={busy || !domain.trim()} className={go}>{busy ? <Loader2 className="size-5 animate-spin" /> : <Search className="size-5" />} Check {PAGES.find(([k]) => k === kind)![1]}</button>
        </form>
        {error && <p role="alert" className="mt-5 font-medium text-red">{error}</p>}
      </Panel>

      {r && (
        <div className="swap space-y-6" key={`${r.kind}${r.domain}`} aria-live="polite">
          <Panel>
            <h2 className="mb-6 break-words text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.035em]">{r.domain}</h2>
            <Notes notes={r.notes} />
          </Panel>

          {r.kind === 'dmarc' && r.record && (
            <>
              <CodeLine label={`Record at _dmarc.${r.at}`} text={r.record} />
              <dl className="grid gap-x-10 sm:grid-cols-2">
                {Object.entries(r.tags).filter(([k]) => k !== 'v').map(([k, v]) => (
                  <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-line py-4"><dt className="text-fg-2">{TAGS[k] ?? k} <code className="font-mono text-sm">({k})</code></dt><dd className="break-all font-semibold">{say(k, v)}</dd></div>
                ))}
              </dl>
            </>
          )}

          {r.kind === 'spf' && r.tree.record && (
            <>
              <CodeLine label="Your SPF record" text={r.tree.record} />
              <Panel>
                <p className="font-semibold">DNS lookups used</p>
                <div className="mt-3 flex gap-1.5" role="img" aria-label={`${r.total} of 10 lookups used`}>
                  {Array.from({ length: Math.max(10, Math.min(r.total, 20)) }, (_, i) => <span key={i} className={`bar-grow h-9 flex-1 rounded-lg ${i < r.total ? (i < 10 ? 'bg-fg' : 'bg-red') : 'bg-white shadow-[inset_0_0_0_1px_var(--color-line-2)]'}`} style={{ '--d': `${i * 0.04}s` } as React.CSSProperties} />)}
                </div>
                <p className="mt-8 font-semibold">Everyone allowed to send for this domain</p>
                <ul><Tree node={r.tree} /></ul>
              </Panel>
            </>
          )}

          {r.kind === 'mx' && r.records.length > 0 && (
            <div className="overflow-x-auto rounded-3xl shadow-[inset_0_0_0_1px_var(--color-line)]" tabIndex={0} role="region" aria-label="Mail servers">
              <table className="w-full min-w-[40rem] text-left">
                <thead className="bg-bg-2"><tr>{['Priority', 'Mail server', 'Provider', 'IPv4 address'].map((h) => <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>)}</tr></thead>
                <tbody>{r.records.map((m) => <tr key={m.host} className="border-t border-line align-top"><td className="px-5 py-4 tabular-nums">{m.priority}</td><td className="break-all px-5 py-4 font-mono text-[0.95rem] font-semibold">{m.host}</td><td className="px-5 py-4">{m.provider ?? 'Not recognised'}</td><td className="px-5 py-4 font-mono text-[0.95rem]">{m.ips.join(', ') || 'None'}</td></tr>)}</tbody>
              </table>
            </div>
          )}

          {r.kind === 'dkim' && r.keys.map((k) => (
            <CodeLine key={k.selector} label={`${k.selector}._domainkey${k.sender ? `, used by ${k.sender}` : ''}${k.bits ? `, ${k.bits}-bit ${k.type.toUpperCase()}` : ''}`} text={k.record} />
          ))}

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-2 font-semibold">Check the rest of {r.domain}:</span>
            {PAGES.filter(([k]) => k !== kind).map(([k, name, href]) => (
              <Link key={k} href={`${href}?domain=${encodeURIComponent(r.domain)}`} className="group inline-flex h-12 items-center gap-2 rounded-full px-5 font-semibold shadow-[inset_0_0_0_1.5px_var(--color-line-2)] transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--color-fg)]">{name} <ArrowRight className="size-4 text-red transition-transform group-hover:translate-x-1" /></Link>
            ))}
          </div>
        </div>
      )}

      {kind === 'dmarc' && <DmarcMaker domain={r?.domain ?? ''} />}
    </div>
  );
}
