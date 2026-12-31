'use client';

import { track } from '@/lib/analytics';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowRight, Check, FileText, Upload } from 'lucide-react';
import { askState } from '@/components/ask/store';
import { Blank, Pills } from '@/components/brief/Brief';
import Slot from '@/components/thread/Slot';
import { cue } from '@/components/thread/cue';
import type { Role } from '@/data/roles';
import { cn } from '@/lib/cn';
import { resumeProblem } from '@/lib/resume';

const START = ['Right away', 'Within a month', '1 to 3 months', 'Later'];
const box = 'ask-field mt-3 block min-h-24 w-full resize-none rounded-[1.5rem] bg-white px-5 py-4 text-lg leading-relaxed shadow-[inset_0_0_0_1px_var(--color-line-2)] transition-shadow placeholder:text-fg-3 focus:shadow-[inset_0_0_0_2px_var(--color-red)]';

/** Drop a resume, finish a sentence, answer two questions. It is emailed to the team with the role as its subject. */
export default function Apply({ role }: { role: Pick<Role, 'slug' | 'title' | 'shape' | 'ask'> }) {
  const [file, setFile] = useState<File | null>(null);
  const [over, setOver] = useState(false);
  const [who, setWho] = useState({ name: '', email: '', phone: '', link: '' });
  const [answers, setAnswers] = useState<string[]>(role.ask.map(() => ''));
  const [note, setNote] = useState('');
  const [start, setStart] = useState('');
  const [agree, setAgree] = useState(false);
  const [trap, setTrap] = useState('');
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'open' | 'sending' | 'done'>('open');
  const [error, setError] = useState('');
  const root = useRef<HTMLElement>(null);
  const okName = who.name.trim().length > 1;
  const okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(who.email.trim());

  const take = (f?: File | null) => {
    if (!f) return;
    const bad = resumeProblem(f);
    setError(bad);
    if (bad) return;
    setFile(f);
    askState.pop = 1;
  };

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!file) return setError('Please add your resume.');
    if (!okName || !okMail) return setError(!okName ? 'Please add your name.' : 'Please check your email address.');
    if (!agree) return setError('Please tick the box so we may use your details.');
    setError('');
    setState('sending');
    const body = new FormData();
    Object.entries({ ...who, role: role.slug, start, note, website: trap, agree: 'yes' }).forEach(([k, v]) => body.set(k, v));
    answers.forEach((a, i) => body.set(`answer${i}`, a));
    body.set('resume', file);
    try {
      const res = await fetch('/api/apply', { method: 'POST', body });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      track('job_application', { role: role.slug });
      setState('done');
      requestAnimationFrame(() => root.current?.scrollIntoView({ behavior: 'instant' }));
    } catch (err) {
      setError(err instanceof TypeError ? 'We could not reach our server. Please try again.' : (err as Error).message);
      setState('open');
    }
  }

  if (state === 'done')
    return (
      <section ref={root} id="apply" data-clarity-mask="true" {...cue('flow', { flood: true, at: { x: 0.62, y: 0.08, size: 1.2 }, atNarrow: { x: 0.35, y: 0.74, size: 0.34 }, rot: [0, 0, 0.62] })} className="on-red relative">
        <div className="shell flex min-h-svh flex-col justify-end pb-24 lg:pb-20" role="status">
          <h2 className="swap max-w-[12ch] text-[clamp(2.9rem,min(7vw,13svh),7.6rem)] font-bold leading-[0.96] tracking-[-0.052em]">Thank you, {who.name.trim().split(/\s+/)[0]}.</h2>
          <p className="mt-7 max-w-lg text-xl leading-relaxed text-white/90">Your application for {role.title} is with our team. If it looks like a match, we will write to {who.email.trim()}.</p>
          <Link href="/careers" className="mt-9 inline-flex h-14 items-center self-start rounded-full bg-white px-7 font-semibold text-red transition-colors hover:bg-bg-2">See the other roles</Link>
        </div>
      </section>
    );

  return (
    <section ref={root} id="apply" data-clarity-mask="true" {...cue(role.shape, { w: 'you' })} aria-labelledby="apply-t" className="relative py-[clamp(4.5rem,9vw,8rem)]">
      <div className="shell grid gap-x-12 lg:grid-cols-[1.4fr_1fr]">
        <Slot className="mx-auto h-[22svh] w-full max-w-[22rem] lg:sticky lg:top-[18svh] lg:order-2 lg:h-[62svh] lg:max-w-none" />
        <form onSubmit={send} noValidate>
          <h2 id="apply-t" className="t-h2">Show us <span className="text-red">who you are.</span></h2>

          <label onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }} className={cn('mt-9 flex cursor-pointer items-center gap-5 rounded-[2rem] p-6 transition-[background-color,box-shadow,transform] duration-500 ease-[var(--ease-out)] focus-within:shadow-[0_0_0_3px_var(--color-red)] md:p-8', over ? 'scale-[1.02] bg-red text-white' : 'bg-white shadow-[0_0_0_1px_var(--color-line),var(--shadow-lift)]', tried && !file && 'shadow-[0_0_0_2px_var(--color-red)]')}>
            <input type="file" name="resume" accept=".pdf,.doc,.docx" onChange={(e) => { take(e.target.files?.[0]); e.target.value = ''; }} className="sr-only" />
            <span className={cn('grid size-16 shrink-0 place-items-center rounded-full transition-colors duration-500', over ? 'bg-white text-red' : 'bg-red text-white')}>{file ? <FileText className="size-7" /> : <Upload className="size-7" />}</span>
            <span className="min-w-0">
              <span className="block truncate text-xl font-bold tracking-[-0.02em] md:text-2xl">{file ? file.name : over ? 'Let go' : 'Drop your resume here'}</span>
              <span className={cn('mt-1 block', over ? 'text-white/90' : 'text-fg-2')}>{file ? `${Math.max(1, Math.round(file.size / 1024))} KB. Tap to change it` : 'Or tap to choose it. PDF or Word, up to 4 MB'}</span>
            </span>
          </label>

          <p className="mt-10 max-w-[44rem] text-[clamp(1.35rem,2.1vw,1.95rem)] font-medium leading-[1.75] tracking-[-0.025em]">
            I am <Blank label="your name" name="name" autoComplete="name" required bad={tried && !okName} value={who.name} onChange={(e) => setWho({ ...who, name: e.target.value })} />.{' '}
            Write to me at <Blank label="your email" name="email" type="email" inputMode="email" autoComplete="email" required bad={tried && !okMail} value={who.email} onChange={(e) => setWho({ ...who, email: e.target.value })} />{' '}
            or call <Blank label="phone, if you like" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={who.phone} onChange={(e) => setWho({ ...who, phone: e.target.value })} />.{' '}
            See my work at <Blank label="a link, if you have one" name="link" type="url" inputMode="url" autoComplete="url" value={who.link} onChange={(e) => setWho({ ...who, link: e.target.value })} />.
          </p>

          <div className="mt-10 space-y-8">
            {role.ask.map((a, i) => (
              <label key={a.q} className="block text-xl font-bold tracking-[-0.02em]">
                {a.q}
                <textarea rows={3} maxLength={1500} value={answers[i]} placeholder={a.hint} onChange={(e) => setAnswers(answers.map((x, k) => (k === i ? e.target.value : x)))} className={cn(box, 'font-normal tracking-normal')} />
              </label>
            ))}
            <label className="block text-xl font-bold tracking-[-0.02em]">
              Anything else we should know?
              <textarea rows={2} maxLength={1500} value={note} placeholder="College or notice period, where you live, or something your resume does not say" onChange={(e) => setNote(e.target.value)} className={cn(box, 'font-normal tracking-normal')} />
            </label>
            <div>
              <p className="mb-3.5 text-xl font-bold tracking-[-0.02em]">When could you start?</p>
              <Pills label="When could you start?" options={START} value={start} onPick={setStart} />
            </div>
          </div>

          <input name="website" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <label className="mt-9 flex max-w-xl cursor-pointer items-start gap-3.5 text-fg-2">
            <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setError(''); }} className="peer sr-only" />
            <span aria-hidden className={cn('mt-0.5 grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-red', agree ? 'bg-red text-white' : 'bg-white shadow-[inset_0_0_0_1.5px_var(--color-fg-3)]')}>{agree && <Check className="size-4" strokeWidth={3} />}</span>
            <span>WhiteGuava may use my resume and details to consider me for a job, as described in the <Link href="/privacy" className="underline underline-offset-4 hover:text-red">Privacy Policy</Link>.</span>
          </label>
          <p role="alert" className="mt-4 min-h-6 font-medium text-red">{error}</p>
          <button type="submit" disabled={state === 'sending'} className="group mt-2 inline-flex h-16 items-center gap-4 rounded-full bg-red pl-8 pr-3 text-lg font-semibold text-white transition-colors hover:bg-red-2 disabled:opacity-60">
            {state === 'sending' ? 'Sending...' : 'Send my application'}
            <span className="grid size-10 place-items-center rounded-full bg-white text-red transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-0.5"><ArrowRight className="size-5" /></span>
          </button>
        </form>
      </div>
    </section>
  );
}
