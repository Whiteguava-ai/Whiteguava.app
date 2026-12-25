'use client';

import { useState } from 'react';
import { Choice, CodeLine, Panel, TextField } from './ui';

export default function DmarcMaker({ domain }: { domain: string }) {
  const [p, setP] = useState<'none' | 'quarantine' | 'reject'>('none');
  const [rua, setRua] = useState('');
  const [strict, setStrict] = useState<'r' | 's'>('r');
  const mail = rua.trim();
  const ok = !mail || /^[^\s@;,]+@[^\s@;,]+\.[^\s@;,]+$/.test(mail);
  const record = ['v=DMARC1', `p=${p}`, mail && ok && `rua=mailto:${mail}`, strict === 's' && 'adkim=s', strict === 's' && 'aspf=s'].filter(Boolean).join('; ');
  return (
    <Panel className="space-y-7">
      <h2 className="text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">DMARC record generator</h2>
      <div className="grid gap-7 lg:grid-cols-2">
        <Choice label="What should happen to fake email?" value={p} set={setP} options={[['none', 'Only watch'], ['quarantine', 'Send to spam'], ['reject', 'Refuse it']]} />
        <Choice label="How closely must names match?" value={strict} set={setStrict} options={[['r', 'Relaxed (normal)'], ['s', 'Strict']]} />
      </div>
      <TextField label="Where should reports go?" value={rua} set={setRua} placeholder={`dmarc@${domain || 'yourcompany.com'}`} maxLength={120} type="email" hint="Reports are XML files, so use a shared mailbox or a reporting service. Start with Only watch, fix what the reports show, then tighten." />
      {!ok && <p role="alert" className="font-medium text-red">That email address does not look right.</p>}
      <CodeLine label={`Add this as a TXT record named _dmarc${domain ? `.${domain}` : ''}`} text={record} />
    </Panel>
  );
}
