'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Choice, Facts, Panel, TextField, inputCls } from './ui';

const DAY = 86400;
const SPANS: [string, number][] = [['day', DAY], ['week', DAY * 7], ['month', DAY * 30.4375], ['quarter', DAY * 91.3125], ['year', DAY * 365.25]];

export function span(sec: number) {
  if (sec < 0.0005) return '0 seconds';
  if (sec < 60) return `${sec < 10 ? Number(sec.toFixed(2)) : Math.round(sec)} seconds`;
  const s = Math.round(sec);
  const out = [[Math.floor(s / DAY), 'd'], [Math.floor((s % DAY) / 3600), 'h'], [Math.floor((s % 3600) / 60), 'min'], [s % 60, 's']] as const;
  return out.filter(([v]) => v).slice(0, 3).map(([v, u]) => `${v} ${u}`).join(' ');
}
const pct = (s: string) => { const v = Number(s.replace(',', '.').replace('%', '')); return s.trim() && v >= 0 && v <= 100 ? v : null; };
const show = (v: number) => `${Number(v.toFixed(6))}%`;

export default function UptimeCalc() {
  const [text, setText] = useState('99.9');
  const [mins, setMins] = useState('45');
  const [per, setPer] = useState<'week' | 'month' | 'year'>('month');
  const [parts, setParts] = useState([{ name: 'Web app', sla: '99.95', copies: 1 }, { name: 'Database', sla: '99.99', copies: 1 }, { name: 'Single server', sla: '99.9', copies: 2 }]);
  const v = pct(text);
  const down = Number(mins);
  const total = SPANS.find(([k]) => k === per)![1];
  const got = mins.trim() && down >= 0 && down * 60 <= total ? 100 - (down * 60 * 100) / total : null;
  const valid = parts.every((p) => pct(p.sla) !== null);
  const all = valid ? parts.reduce((a, p) => a * (1 - (1 - pct(p.sla)! / 100) ** p.copies), 1) * 100 : null;
  const edit = (i: number, x: Partial<(typeof parts)[number]>) => setParts((a) => a.map((p, j) => (j === i ? { ...p, ...x } : p)));

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel className="space-y-6">
          <TextField label="Uptime promised (%)" value={text} set={setText} inputMode="decimal" maxLength={12} />
          <div className="flex flex-wrap gap-2">{['99', '99.5', '99.9', '99.95', '99.99', '99.999'].map((x) => <button key={x} type="button" onClick={() => setText(x)} className={`rounded-full px-5 py-3 font-medium tabular-nums transition-colors ${text === x ? 'bg-fg text-white' : 'bg-white shadow-[inset_0_0_0_1px_var(--color-line-2)] hover:shadow-[inset_0_0_0_1px_var(--color-fg)]'}`}>{x}%</button>)}</div>
          {v === null && <p role="alert" className="font-medium text-red">Enter a number from 0 to 100.</p>}
        </Panel>
        <Facts rows={v === null ? [['Downtime allowed each month', 'Not set']] : [['Downtime allowed each month', span((1 - v / 100) * SPANS[2][1])], ...SPANS.filter(([k]) => k !== 'month').map(([k, s]) => [`Each ${k}`, span((1 - v / 100) * s)] as [string, string])]} />
      </div>

      <Panel className="space-y-6">
        <h2 className="text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">Combined uptime of a whole system</h2>
        <p className="max-w-2xl text-fg-2">When every part must work, the promises multiply and the result is lower than the weakest part. Running two copies of a part raises it again.</p>
        <ul className="space-y-3">
          {parts.map((p, i) => (
            <li key={i} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-3xl bg-white p-3 sm:grid-cols-[1.5fr_1fr_1fr_auto]">
              <input aria-label="Part name" value={p.name} maxLength={40} onChange={(e) => edit(i, { name: e.target.value })} className={inputCls} />
              <button type="button" aria-label={`Remove ${p.name}`} disabled={parts.length === 1} onClick={() => setParts((a) => a.filter((_, j) => j !== i))} className="grid size-12 place-items-center rounded-full text-fg-2 hover:bg-bg-2 hover:text-red disabled:opacity-30 sm:order-last"><X className="size-5" /></button>
              <input aria-label={`Uptime of ${p.name} in percent`} value={p.sla} inputMode="decimal" maxLength={12} onChange={(e) => edit(i, { sla: e.target.value })} className={inputCls} />
              <select aria-label={`Copies of ${p.name}`} value={p.copies} onChange={(e) => edit(i, { copies: Number(e.target.value) })} className={inputCls}>{[1, 2, 3].map((c) => <option key={c} value={c}>{c} {c === 1 ? 'copy' : 'copies'}</option>)}</select>
            </li>
          ))}
        </ul>
        <button type="button" disabled={parts.length >= 10} onClick={() => setParts((a) => [...a, { name: `Part ${a.length + 1}`, sla: '99.9', copies: 1 }])} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold shadow-[inset_0_0_0_1px_var(--color-line-2)] hover:shadow-[inset_0_0_0_1px_var(--color-fg)]"><Plus className="size-4 text-red" /> Add a part</button>
        <Facts rows={all === null ? [['Combined uptime', 'Check the numbers']] : [['Combined uptime', show(all)], ['Downtime each month', span((1 - all / 100) * SPANS[2][1])], ['Downtime each year', span((1 - all / 100) * SPANS[4][1])]]} />
      </Panel>

      <Panel className="space-y-6">
        <h2 className="text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">What uptime did you really get?</h2>
        <div className="grid items-end gap-6 lg:grid-cols-3">
          <TextField label="Minutes of downtime" value={mins} set={setMins} inputMode="decimal" maxLength={8} />
          <Choice label="Over one" value={per} set={setPer} options={[['week', 'Week'], ['month', 'Month'], ['year', 'Year']]} />
          <p className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-none tracking-[-0.04em] text-red tabular-nums" aria-live="polite">{got === null ? 'Too long' : `${Number(got.toFixed(4))}%`}</p>
        </div>
      </Panel>
    </div>
  );
}
