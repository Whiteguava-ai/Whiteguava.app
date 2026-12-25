'use client';

import { useState } from 'react';
import { Loader2, Search } from 'lucide-react';
import { CodeLine, Notes, Panel, TextField, go } from './ui';

type Res = { domain: string; found: boolean; id?: string; region?: string; subRegion?: string | null; cloud?: string | null; issuer?: string };

export default function TenantLookup() {
  const [domain, setDomain] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [r, setR] = useState<Res | null>(null);
  async function run() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/tools/tenant', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ domain }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setR(json);
    } catch (e) {
      setR(null);
      setError(e instanceof Error && e.message !== 'Failed to fetch' ? e.message : 'We could not run the lookup. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-6">
      <Panel>
        <form onSubmit={(e) => { e.preventDefault(); run(); }} className="flex flex-col gap-4 md:flex-row md:items-end">
          <TextField label="Company domain or work email" value={domain} set={setDomain} placeholder="yourcompany.com" maxLength={200} inputMode="url" className="flex-1" />
          <button type="submit" disabled={busy || !domain.trim()} className={go}>{busy ? <Loader2 className="size-5 animate-spin" /> : <Search className="size-5" />} Find tenant ID</button>
        </form>
        {error && <p role="alert" className="mt-5 font-medium text-red">{error}</p>}
      </Panel>
      {r && (
        <div className="swap space-y-6" key={r.domain + r.id} aria-live="polite">
          {r.found && r.id ? (
            <>
              <CodeLine label={`Tenant ID for ${r.domain}`} text={r.id} />
              <dl className="grid gap-x-10 sm:grid-cols-2">
                {([['Sign-in region', r.region], ['Special cloud', r.subRegion], ['Sign-in service', r.cloud], ['Issuer', r.issuer]] as const).filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="border-b border-line py-4"><dt className="text-fg-2">{k}</dt><dd className="mt-1 break-all font-semibold">{v}</dd></div>
                ))}
              </dl>
            </>
          ) : (
            <Panel><Notes notes={[{ level: 'info', text: `${r.domain} is not connected to a Microsoft Entra tenant. The company may use another domain, or may not use Microsoft 365 or Azure.` }]} /></Panel>
          )}
        </div>
      )}
    </div>
  );
}
