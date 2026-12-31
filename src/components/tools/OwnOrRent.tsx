'use client';

import { useState } from 'react';
import { Choice, Facts, Panel, TextField } from './ui';

const num = (s: string) => { const v = Number(s.replace(/[,\s₹]/g, '')); return s.trim() && Number.isFinite(v) && v >= 0 && v <= 1e9 ? v : null; };
const inr = (v: number) => `₹${Math.round(v).toLocaleString('en-IN')}`;

/** Months until paying once is cheaper than a monthly fee, or null if it never is. */
export function payback(rentMonth: number, setup: number, ownMonth: number) {
  if (rentMonth <= ownMonth) return null;
  return Math.ceil(setup / (rentMonth - ownMonth));
}

export default function OwnOrRent() {
  const [users, setUsers] = useState('20');
  const [fee, setFee] = useState('1400');
  const [setup, setSetup] = useState('300000');
  const [server, setServer] = useState('3000');
  const [support, setSupport] = useState('60000');
  const [years, setYears] = useState<'1' | '3' | '5'>('3');
  const [u, f, s, h, c] = [users, fee, setup, server, support].map(num);
  const ok = u !== null && f !== null && s !== null && h !== null && c !== null;
  const rent = ok ? u * f : 0;
  const own = ok ? h + c / 12 : 0;
  const months = Number(years) * 12;
  const [a, b] = [rent * months, ok ? s + own * months : 0];
  const back = ok ? payback(rent, s, own) : null;
  const term = years === '1' ? '1 year' : `${years} years`;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="space-y-6">
        <p className="text-fg-2">These are example numbers, not our prices. Type your own.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="People who need access" value={users} set={setUsers} inputMode="numeric" maxLength={7} />
          <TextField label="Fee for each person a month, ₹" value={fee} set={setFee} inputMode="decimal" maxLength={9} />
          <TextField label="One-time setup, ₹" value={setup} set={setSetup} inputMode="decimal" maxLength={12} />
          <TextField label="Server a month, ₹" value={server} set={setServer} inputMode="decimal" maxLength={10} />
          <TextField label="Support and changes a year, ₹" value={support} set={setSupport} inputMode="decimal" maxLength={12} />
        </div>
        <Choice label="Compare over" value={years} set={setYears} options={[['1', '1 year'], ['3', '3 years'], ['5', '5 years']]} />
        {!ok && <p role="alert" className="font-medium text-red">Fill every box with a number. Use 0 if there is no cost.</p>}
      </Panel>
      <Facts rows={!ok ? [['Result', 'Check the numbers']] : [
        [a === b ? 'Both cost the same' : a > b ? `Paying once saves over ${term}` : `Subscription saves over ${term}`, inr(Math.abs(a - b))],
        ['Subscription', inr(a)],
        ['Paying once, with server and support', inr(b)],
        ['Paying once becomes cheaper', back === null ? 'Never, with these numbers' : back === 0 ? 'From the first month' : `After ${back} ${back === 1 ? 'month' : 'months'}`],
      ]} />
    </div>
  );
}
