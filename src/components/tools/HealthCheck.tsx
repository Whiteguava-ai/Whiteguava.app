'use client';

import { useState } from 'react';
import { Facts, Notes, Panel } from './ui';

type A = 'yes' | 'no' | 'unsure';
/** Weight 3 is urgent. A "not sure" counts the same as "no", because nobody has checked. */
const ITEMS: { id: string; q: string; w: 1 | 2 | 3; fix: string }[] = [
  { id: 'mfa', w: 3, q: 'Does everyone use multi-factor sign-in, including owners?', fix: 'Turn on multi-factor sign-in for every person. Start with administrators and finance.' },
  { id: 'leavers', w: 3, q: 'Are accounts closed on the day somebody leaves?', fix: 'Block sign-in for former employees today, then write a one-page leaver checklist.' },
  { id: 'admins', w: 3, q: 'Do you have four or fewer global administrators?', fix: 'Reduce global administrators and give the others only the role they need.' },
  { id: 'daily', w: 2, q: 'Do administrators use a separate account for daily work?', fix: 'Give administrators a normal account for email and a separate one for admin work.' },
  { id: 'mail', w: 2, q: 'Does your domain have SPF, DKIM and DMARC?', fix: 'Set SPF, DKIM and DMARC. Our free checkers show what is missing.' },
  { id: 'devices', w: 2, q: 'Are all company laptops encrypted and updated?', fix: 'Check encryption and updates. Intune does this for many devices at once.' },
  { id: 'share', w: 2, q: 'Do you know which files can be opened by anyone with a link?', fix: 'Review "anyone" links in SharePoint and OneDrive, and close the old ones.' },
  { id: 'backup', w: 2, q: 'Can you recover a file deleted six months ago?', fix: 'Decide which mail and files need a real backup. Normal recovery ends after days or weeks.' },
  { id: 'restore', w: 1, q: 'Did somebody test a restore in the last three months?', fix: 'Restore one mailbox and one folder, and note how long it took.' },
  { id: 'seats', w: 1, q: 'Did you check for unused licences in the last three months?', fix: 'Export the licence list and mark people who left or never sign in.' },
  { id: 'renew', w: 1, q: 'Do you know the renewal date of every subscription?', fix: 'Write down each renewal date. Seats can be reduced only in the first seven days after it.' },
  { id: 'partner', w: 1, q: 'Do you know which outside companies have admin access?', fix: 'Look at partner relationships in the admin centre and remove old ones.' },
];
const OPTIONS: [A, string][] = [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']];

export function result(answers: Record<string, A>) {
  const total = ITEMS.reduce((s, i) => s + i.w, 0);
  const got = ITEMS.reduce((s, i) => s + (answers[i.id] === 'yes' ? i.w : 0), 0);
  const todo = ITEMS.filter((i) => answers[i.id] && answers[i.id] !== 'yes').sort((a, b) => b.w - a.w);
  return { score: Math.round((got * 100) / total), done: Object.keys(answers).length, todo };
}

export default function HealthCheck() {
  const [answers, setAnswers] = useState<Record<string, A>>({});
  const { score, done, todo } = result(answers);
  const all = done === ITEMS.length;
  const urgent = todo.filter((t) => t.w === 3).length;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
      <Panel>
        <ol className="space-y-7">
          {ITEMS.map((it, n) => (
            <li key={it.id}>
              <fieldset>
                <legend className="mb-3 text-lg font-semibold leading-snug"><span className="mr-2 text-red">{n + 1}</span>{it.q}</legend>
                <div className="flex flex-wrap gap-2">
                  {OPTIONS.map(([v, text]) => {
                    const on = answers[it.id] === v;
                    return (
                      <label key={v} className={`cursor-pointer rounded-full px-5 py-3 font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red ${on ? 'bg-[#17191d] text-white' : 'bg-white text-fg shadow-[inset_0_0_0_1px_var(--color-line-2)] hover:shadow-[inset_0_0_0_1px_var(--color-fg)]'}`}>
                        <input type="radio" name={it.id} checked={on} onChange={() => setAnswers((a) => ({ ...a, [it.id]: v }))} className="sr-only" />
                        {text}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>
      </Panel>
      <div className="space-y-6 lg:sticky lg:top-32">
        <Facts rows={all ? [['Your score', `${score} of 100`], ['Urgent things to fix', String(urgent)], ['Other things to fix', String(todo.length - urgent)]] : [['Answered', `${done} of ${ITEMS.length}`], ['Your score', 'Answer every question first']]} />
        {all && (
          <Panel>
            <h2 className="mb-5 text-2xl font-bold tracking-[-0.03em]">{todo.length ? 'Fix these, in this order' : 'Nothing urgent'}</h2>
            <Notes notes={todo.length ? todo.map((t) => ({ level: t.w === 3 ? 'bad' as const : t.w === 2 ? 'warn' as const : 'info' as const, text: t.fix })) : [{ level: 'good' as const, text: 'You have the basics. Do this check again in three months.' }]} />
          </Panel>
        )}
      </div>
    </div>
  );
}
