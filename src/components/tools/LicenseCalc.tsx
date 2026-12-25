'use client';

import { useState } from 'react';
import { CURRENCIES, PLANS, TERMS, type Currency, type TermKey } from '@/lib/tools/m365';
import { Choice, Facts, Notes, Panel, TextField } from './ui';

const whole = (s: string, max = 100000) => Math.min(max, Math.max(0, Math.floor(Number(s.replace(/[^\d.]/g, '')) || 0)));

export default function LicenseCalc() {
  const [cur, setCur] = useState<Currency>('USD');
  const [term, setTerm] = useState<TermKey>('year');
  const [qty, setQty] = useState<Record<string, string>>({ basic: '20', standard: '30' });
  const [unused, setUnused] = useState('4');
  const [people, setPeople] = useState('50');
  const [needs, setNeeds] = useState({ apps: true, secure: false, copilot: false });
  const c = CURRENCIES[cur];
  const money = (x: number) => new Intl.NumberFormat(c.locale, { style: 'currency', currency: cur, maximumFractionDigits: x < 1000 && x % 1 ? 2 : 0 }).format(x);
  const rate = TERMS[term].rate;
  const users = PLANS.reduce((a, p) => a + (p.addon ? 0 : whole(qty[p.key] ?? '')), 0);
  const month = PLANS.reduce((a, p) => a + whole(qty[p.key] ?? '') * p.price[cur], 0) * rate;
  const avg = users ? month / users : 0;
  const idle = Math.min(users, whole(unused));
  const small = PLANS.filter((p) => p.business).reduce((a, p) => a + whole(qty[p.key] ?? ''), 0);

  const count = whole(people);
  const picks = PLANS.filter((p) => !p.addon && (!needs.apps || p.apps) && (!needs.secure || p.secure) && (count <= 300 || !p.business));
  const cost = (p: (typeof PLANS)[number]) => p.price[cur] + (needs.copilot && !p.copilot ? PLANS.find((x) => x.addon)!.price[cur] : 0);
  const best = picks.sort((a, b) => cost(a) - cost(b))[0];

  return (
    <div className="space-y-6">
      <Panel className="grid gap-7 lg:grid-cols-2">
        <Choice label="Price list" value={cur} set={setCur} options={[['USD', 'US dollar'], ['EUR', 'Euro'], ['GBP', 'Pound'], ['INR', 'Rupee']]} />
        <Choice label="How you pay" value={term} set={setTerm} options={[['year', 'Yearly, up front'], ['split', 'Yearly plan, monthly bill'], ['month', 'Month to month']]} />
      </Panel>

      <Panel>
        <h2 className="text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">Which plan do you need?</h2>
        <div className="mt-6 grid gap-7 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5">
            <TextField label="How many people?" value={people} set={setPeople} inputMode="numeric" maxLength={6} />
            <fieldset className="space-y-2.5">
              <legend className="mb-2 font-semibold">What do they need?</legend>
              {([['apps', 'Desktop Word, Excel and Outlook'], ['secure', 'Managed laptops and phones'], ['copilot', 'Full Copilot inside Office apps']] as const).map(([k, t]) => (
                <label key={k} className="flex cursor-pointer items-center gap-4 rounded-2xl bg-white px-5 py-4 font-medium shadow-[inset_0_0_0_1px_var(--color-line-2)]">
                  <input type="checkbox" checked={needs[k]} onChange={(e) => setNeeds((n) => ({ ...n, [k]: e.target.checked }))} className="size-5 accent-[#c8102e]" /> {t}
                </label>
              ))}
            </fieldset>
          </div>
          {best && <Facts rows={[
            ['Lowest-cost fit', `${best.name}${needs.copilot && !best.copilot ? ' plus Copilot' : ''}`],
            ['Per person, per month', money(cost(best) * rate)],
            [`For ${count.toLocaleString('en-US')} people, per year`, money(cost(best) * rate * count * 12)],
            ...(picks[1] ? [['Next option', `${picks[1].name}, ${money(cost(picks[1]) * rate)}`] as [string, string]] : []),
          ]} />}
        </div>
      </Panel>

      <Panel>
        <h2 className="text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">What are you paying now?</h2>
        <div className="mt-6 grid gap-7 lg:grid-cols-[1.15fr_1fr]">
          <ul className="space-y-2">
            {PLANS.map((p) => (
              <li key={p.key} className="flex items-center justify-between gap-4 rounded-2xl bg-white py-2 pl-5 pr-2">
                <label htmlFor={`q-${p.key}`}><span className="block font-semibold leading-snug">{p.name}</span><span className="text-sm text-fg-2 tabular-nums">{money(p.price[cur] * rate)} a month</span></label>
                <input id={`q-${p.key}`} value={qty[p.key] ?? ''} onChange={(e) => setQty((q) => ({ ...q, [p.key]: e.target.value }))} inputMode="numeric" placeholder="0" maxLength={6} className="h-12 w-24 shrink-0 rounded-xl bg-bg-2 px-4 text-right font-semibold tabular-nums" />
              </li>
            ))}
          </ul>
          <div className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <TextField label="Licenses nobody is using" value={unused} set={setUnused} inputMode="numeric" maxLength={6} hint="People who left, old shared accounts, trial seats." />
            <Facts rows={[['Total per month', money(month)], ['Total per year', money(month * 12)], ['Average per person', money(avg)], ['Wasted on unused, per year', money(idle * avg * 12)]]} />
            {small > 300 && <Notes notes={[{ level: 'warn', text: 'Each Business plan stops at 300 users. Larger teams mix in Enterprise plans.' }]} />}
          </div>
        </div>
      </Panel>
      <p className="text-fg-2">Microsoft list prices for {c.where}, checked on 25 December 2026, before tax. Yearly plans billed monthly cost about 5% more and month to month about 20% more. Your reseller&apos;s quote may differ.</p>
    </div>
  );
}
