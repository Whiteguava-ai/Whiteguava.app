'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import { CLOUDS, describe, dotted, parseCidr, type Cloud } from '@/lib/tools/subnet';
import { Choice, CopyButton, Facts, Field, Panel, TextField, inputCls } from './ui';

const n = (x: number) => x.toLocaleString('en-US');

export default function SubnetCalc() {
  const [text, setText] = useState('10.0.0.0/22');
  const [cloud, setCloud] = useState<Cloud>('standard');
  const [split, setSplit] = useState(24);
  const p = parseCidr(text);
  const d = p && describe(p.ip, p.prefix, cloud);
  const c = CLOUDS[cloud];
  const to = p ? Math.max(split, Math.min(32, p.prefix + 1)) : split;
  const parts = p && p.prefix < 32 ? 2 ** (to - p.prefix) : 0;
  const shown = Math.min(parts, 64);
  const setPrefix = (x: number) => p && setText(`${dotted(p.ip)}/${x}`);
  const bits = p ? p.ip.toString(2).padStart(32, '0') : '';

  return (
    <div className="space-y-6">
      <Panel>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
          <TextField label="IP address and prefix" value={text} set={setText} placeholder="10.0.0.0/22" maxLength={40} hint="A mask works too: 192.168.1.0 255.255.255.0" />
          <Choice label="Where it will live" value={cloud} set={setCloud} options={[['standard', 'Any network'], ['azure', 'Azure'], ['aws', 'AWS'], ['gcp', 'Google Cloud']]} />
        </div>
        {!p && <p role="alert" className="mt-5 font-medium text-red">Enter an IPv4 address such as 10.0.0.0/22.</p>}
        {p && (
          <div className="mt-8">
            <p className="font-semibold">Click a bit to move the prefix. Red is the network, white is for hosts.</p>
            <div className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((o) => (
                <div key={o}>
                  <div className="flex gap-1">
                    {[...bits.slice(o * 8, o * 8 + 8)].map((b, i) => {
                      const at = o * 8 + i + 1;
                      return (
                        <button key={at} type="button" onClick={() => setPrefix(at)} aria-label={`Set prefix to /${at}`} aria-pressed={at === p.prefix} className={cn('h-11 min-w-0 flex-1 rounded-lg font-mono text-sm font-semibold transition-colors duration-300', at <= p.prefix ? 'bg-red text-white hover:bg-red-2' : 'bg-white text-fg-2 shadow-[inset_0_0_0_1px_var(--color-line-2)] hover:text-red')}>
                          {b}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-1.5 text-center font-mono text-sm text-fg-2">{dotted(p.ip).split('.')[o]}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Panel>

      {p && d && (
        <>
          {!d.allowed && <p role="alert" className="rounded-2xl bg-bg-2 px-6 py-5 font-medium text-red">{c.name} does not accept a /{p.prefix} subnet. Use a size from /{c.min} to /{c.max}.</p>}
          <div className="grid gap-6 lg:grid-cols-2">
            <Facts rows={[
              ['Addresses you can use', n(d.usable)],
              ['First usable', d.usable ? dotted(d.first) : 'None'],
              ['Last usable', d.usable ? dotted(d.end) : 'None'],
              ['Total addresses', n(d.size)],
              [cloud === 'standard' ? 'Set aside' : `Kept by ${c.name}`, n(d.size - d.usable)],
            ]} />
            <Panel>
              <dl>
                {([['Network address', `${dotted(d.network)}/${p.prefix}`], ['Broadcast address', dotted(d.last)], ['Subnet mask', dotted(d.mask)], ['Wildcard mask', dotted(d.wildcard)], ['Type', d.kind]] as const).map(([k, v]) => (
                  <div key={k} className="flex min-h-14 items-center justify-between gap-4 border-b border-line py-2 last:border-b-0">
                    <dt className="text-fg-2">{k}</dt>
                    <dd className="flex items-center gap-3 text-right font-mono font-semibold">{v}{k !== 'Type' && <CopyButton text={v} label="Copy" className="hidden sm:inline-flex" />}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </div>

          {p.prefix < 32 && (
            <Panel>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <Field label={`Split /${p.prefix} into smaller subnets`} className="w-full max-w-xs">
                  {(id) => (
                    <select id={id} value={to} onChange={(e) => setSplit(Number(e.target.value))} className={inputCls}>
                      {Array.from({ length: 32 - p.prefix }, (_, i) => p.prefix + 1 + i).map((x) => <option key={x} value={x}>/{x}: {n(2 ** (x - p.prefix))} subnets</option>)}
                    </select>
                  )}
                </Field>
                <CopyButton label={`Copy ${shown} subnets`} text={Array.from({ length: shown }, (_, i) => `${dotted(d.network + i * 2 ** (32 - to))}/${to}`).join('\n')} />
              </div>
              <div className="mt-6 max-h-[28rem] overflow-auto rounded-3xl bg-white shadow-[inset_0_0_0_1px_var(--color-line)]" tabIndex={0} role="region" aria-label="Subnets">
                <table className="w-full min-w-[34rem] text-left tabular-nums">
                  <thead className="sticky top-0 bg-white"><tr>{['Subnet', 'First usable', 'Last usable', 'Usable'].map((h) => <th key={h} scope="col" className="border-b border-line px-5 py-4 font-semibold">{h}</th>)}</tr></thead>
                  <tbody className="font-mono text-[0.95rem]">
                    {Array.from({ length: shown }, (_, i) => {
                      const s = describe(d.network + i * 2 ** (32 - to), to, cloud);
                      return <tr key={i} className="border-b border-line last:border-0"><td className="px-5 py-3 font-semibold">{dotted(s.network)}/{to}</td><td className="px-5 py-3">{s.usable ? dotted(s.first) : 'None'}</td><td className="px-5 py-3">{s.usable ? dotted(s.end) : 'None'}</td><td className="px-5 py-3">{n(s.usable)}</td></tr>;
                    })}
                  </tbody>
                </table>
              </div>
              {parts > shown && <p className="mt-4 text-fg-2">Showing the first {shown} of {n(parts)} subnets.</p>}
            </Panel>
          )}
        </>
      )}
    </div>
  );
}
