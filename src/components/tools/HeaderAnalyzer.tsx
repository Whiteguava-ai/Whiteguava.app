'use client';

import { useMemo, useState } from 'react';
import { parseHeaders } from '@/lib/tools/headers';
import { cn } from '@/lib/cn';
import { Notes, Panel } from './ui';
import { span } from './UptimeCalc';

const SAMPLE = `Received: from MA0PR01MB1234.INDPRD01.PROD.OUTLOOK.COM (2603:1096::1) by
 MA0PR01MB9876.INDPRD01.PROD.OUTLOOK.COM with HTTPS; Tue, 22 Dec 2026 09:14:31 +0000
Received: from MA1PEPF00001111.mail.protection.outlook.com (2603:1096::5) by
 MA0PR01MB1234.outlook.office365.com with Microsoft SMTP Server; Tue, 22 Dec 2026 09:14:29 +0000
Authentication-Results: spf=fail (sender IP is 203.0.113.44)
 smtp.mailfrom=billing-example.net; dkim=none (message not signed)
 header.d=none;dmarc=fail action=quarantine
 header.from=example.com;compauth=fail reason=000
Received: from mail.billing-example.net (203.0.113.44) by
 MA1PEPF00001111.mail.protection.outlook.com (10.167.241.1) with Microsoft SMTP
 Server; Tue, 22 Dec 2026 09:14:28 +0000
Received: from [198.51.100.7] (unknown [198.51.100.7])
 by mail.billing-example.net (Postfix) with ESMTPA id 4F1C2; Tue, 22 Dec 2026 09:02:10 +0000
From: "Accounts Team" <accounts@example.com>
Reply-To: accounts-team@billing-example.net
To: priya@example.org
Subject: Overdue invoice, please pay today
Date: Tue, 22 Dec 2026 09:02:08 +0000
Message-ID: <20261222090208.4F1C2@billing-example.net>
Return-Path: bounce@billing-example.net
X-Forefront-Antispam-Report: CIP:203.0.113.44;CTRY:NL;LANG:en;SCL:5;SFV:SPM;CAT:SPOOF;
X-Microsoft-Antispam: BCL:0;`;

export default function HeaderAnalyzer() {
  const [raw, setRaw] = useState('');
  const r = useMemo(() => (raw.trim() ? parseHeaders(raw) : null), [raw]);
  const worst = r ? Math.max(1, ...r.hops.map((h) => h.delay ?? 0)) : 1;
  return (
    <div className="space-y-6">
      <Panel>
        <label htmlFor="raw-headers" className="mb-2 block font-semibold">Paste the full email headers</label>
        <textarea id="raw-headers" value={raw} onChange={(e) => setRaw(e.target.value)} rows={8} spellCheck={false} maxLength={200000} placeholder={'Received: from ...\nAuthentication-Results: ...'} className="block w-full resize-y rounded-2xl bg-white p-5 font-mono text-[0.92rem] leading-relaxed shadow-[inset_0_0_0_1px_var(--color-line-2)]" />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setRaw(SAMPLE)} className="inline-flex h-12 items-center rounded-full bg-white px-5 font-semibold shadow-[inset_0_0_0_1px_var(--color-line-2)] hover:shadow-[inset_0_0_0_1px_var(--color-fg)]">Try a sample</button>
          {raw && <button type="button" onClick={() => setRaw('')} className="inline-flex h-12 items-center rounded-full px-5 font-semibold text-fg-2 hover:text-red">Clear</button>}
          <p className="text-fg-2">Everything stays in your browser. Nothing is sent to us.</p>
        </div>
      </Panel>
      {raw.trim() && !r && <p role="alert" className="font-medium text-red">We could not find any headers in that text. Copy the whole block, starting with lines like &quot;Received:&quot;.</p>}
      {r && (
        <div className="space-y-6" aria-live="polite">
          <Panel><h2 className="mb-6 text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.035em]">{r.subject || 'No subject found'}</h2><Notes notes={r.notes} /></Panel>
          <div className="grid gap-4 sm:grid-cols-3">
            {(['spf', 'dkim', 'dmarc'] as const).map((k) => {
              const v = r.auth[k];
              return <div key={k} className={cn('rounded-[2rem] p-7', v === 'pass' ? 'fill-dark on-dark' : v ? 'fill-red on-red' : 'bg-bg-2')}><p className="text-fg-2">{k.toUpperCase()}</p><p className="mt-1 text-[2.2rem] font-bold leading-none tracking-[-0.04em]">{v ? v[0].toUpperCase() + v.slice(1) : 'Not found'}</p></div>;
            })}
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {r.facts.map(([k, v]) => <div key={k} className="border-b border-line py-4"><dt className="text-fg-2">{k}</dt><dd className="mt-1 break-words font-semibold">{v}</dd></div>)}
          </dl>
          {r.hops.length > 0 && (
            <Panel>
              <h2 className="text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">The journey, server by server</h2>
              <p className="mt-2 text-fg-2">Total time: {r.total === null ? 'unknown' : span(r.total)}</p>
              <ol className="mt-6 space-y-3">
                {r.hops.map((h, i) => (
                  <li key={i} className="rounded-3xl bg-white p-5 md:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <p className="min-w-0 break-all font-semibold"><span className="mr-3 text-red tabular-nums">{i + 1}</span>{h.from || 'Sender'} <span className="font-normal text-fg-2">to</span> {h.by || 'unknown server'}</p>
                      <p className="font-semibold tabular-nums">{h.delay === null ? (i ? 'time unknown' : 'start') : h.delay < 0 ? 'clock differs' : span(h.delay)}</p>
                    </div>
                    {h.time && <p className="mt-1 text-fg-2">{h.time}{h.tls ? ', encrypted' : ''}</p>}
                    {h.delay !== null && h.delay > 0 && <span className="mt-3 block h-2 overflow-hidden rounded-full bg-bg-2"><span className="block h-full rounded-full bg-red" style={{ width: `${Math.max(2, (h.delay / worst) * 100)}%` }} /></span>}
                  </li>
                ))}
              </ol>
            </Panel>
          )}
        </div>
      )}
    </div>
  );
}
