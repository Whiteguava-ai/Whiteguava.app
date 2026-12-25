'use client';

import { useId, useState } from 'react';

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

function Shell({ title, note, children, rows }: { title: string; note: string; children: React.ReactNode; rows: [string, string][] }) {
  return (
    <section className="rounded-[2rem] bg-bg-2 p-6 text-fg md:p-9" aria-label={title}>
      <p className="text-xl font-bold tracking-[-0.02em]">{title}</p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="space-y-5">{children}</div>
        <dl className="fill-red on-red self-start rounded-3xl p-6 md:p-7" aria-live="polite">
          {rows.map(([k, v], i) => (
            <div key={k} className={i ? 'mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-4 text-base' : ''}>
              <dt className="text-base text-fg-2">{k}</dt>
              <dd className={i ? 'font-semibold tabular-nums' : 'mt-1 text-[clamp(1.9rem,3vw,2.5rem)] font-bold leading-none tracking-[-0.035em] tabular-nums'}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-fg-2">{note}</p>
    </section>
  );
}

const field = 'mt-1.5 h-12 w-full rounded-2xl bg-white px-4 text-base outline-none shadow-[inset_0_0_0_1px_var(--color-line-2)] focus:shadow-[inset_0_0_0_2px_var(--color-red)]';

function Num({ label, value, set, max }: { label: string; value: number; set: (n: number) => void; max: number }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-base font-medium">{label}</label>
      <input id={id} type="number" inputMode="numeric" min={0} max={max} value={value} onChange={(e) => set(Math.min(max, Math.max(0, Math.floor(Number(e.target.value) || 0))))} className={field} />
    </div>
  );
}

const PLANS = [
  ['Business Basic', 170],
  ['Business Standard', 860],
  ['Business Premium', 1830],
  ['Standard with Copilot', 1955],
  ['Premium with Copilot', 2660],
] as const;

export function M365Calc() {
  const [n, setN] = useState<number[]>([20, 15, 0, 5, 0]);
  const total = n.reduce((sum, q, i) => sum + q * PLANS[i][1], 0);
  const users = n.reduce((a, b) => a + b, 0);
  return (
    <Shell
      title="Microsoft 365 cost calculator"
      note="Uses the annual-plan list prices on this page, December 2026. Your quote may differ."
      rows={[['Per month, with GST', inr(total * 1.18)], ['Per month, before GST', inr(total)], ['Per year, with GST', inr(total * 12 * 1.18)], ['Average per user, before GST', users ? inr(total / users) : '₹0']]}
    >
      {PLANS.map(([p, price], i) => <Num key={p} label={`${p} users (${inr(price)})`} value={n[i]} max={300} set={(v) => setN((a) => a.map((x, j) => (j === i ? v : x)))} />)}
      {users > 300 && <p role="alert" className="text-base font-medium text-red">Business plans stop at 300 users in total. You would need enterprise plans.</p>}
    </Shell>
  );
}

const CU_HOUR = 18.5818;
const CU_YEAR = 96810.9175;
const PRO = 1165;

export function FabricCalc() {
  const [cu, setCu] = useState(2);
  const [mode, setMode] = useState<'full' | 'work' | 'reserved'>('reserved');
  const [authors, setAuthors] = useState(2);
  const [viewers, setViewers] = useState(20);
  const id = useId();
  const cap = mode === 'reserved' ? (cu * CU_YEAR) / 12 : cu * CU_HOUR * (mode === 'full' ? 730 : 220);
  const pro = (authors + (cu >= 64 ? 0 : viewers)) * PRO;
  return (
    <Shell
      title="Microsoft Fabric cost calculator"
      note="Central India prices from Microsoft's public price list, December 2026, plus Power BI Pro at ₹1,165. Storage and GST are not included."
      rows={[['Total per month', inr(cap + pro)], ['Fabric capacity', inr(cap)], ['Power BI Pro licences', inr(pro)], ['Per year', inr((cap + pro) * 12)]]}
    >
      <div>
        <label htmlFor={`${id}c`} className="text-base font-medium">Capacity size</label>
        <select id={`${id}c`} value={cu} onChange={(e) => setCu(Number(e.target.value))} className={field}>
          {[2, 4, 8, 16, 32, 64].map((c) => <option key={c} value={c}>F{c}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}m`} className="text-base font-medium">How you pay</label>
        <select id={`${id}m`} value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className={field}>
          <option value="reserved">One-year reservation</option>
          <option value="full">Pay-as-you-go, always on</option>
          <option value="work">Pay-as-you-go, 10 hours, 22 days</option>
        </select>
      </div>
      <Num label="People who build reports" value={authors} set={setAuthors} max={5000} />
      <Num label="People who only view reports" value={viewers} set={setViewers} max={50000} />
    </Shell>
  );
}
