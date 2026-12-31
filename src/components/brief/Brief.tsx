'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type InputHTMLAttributes } from 'react';
import { track } from '@/lib/analytics';
import { ArrowRight, Check, Copy, Mic, PencilLine, Square } from 'lucide-react';
import { askState } from '@/components/ask/store';
import { topicOf } from '@/components/ask/topics';
import Slot from '@/components/thread/Slot';
import { cue, SERVICE_LOOK, type ShapeName } from '@/components/thread/cue';
import { AREAS, areaOf, MAX_WORDS, MIN_WORDS, sitePlan, type BriefKind, type Plan } from '@/lib/brief';
import { cn } from '@/lib/cn';
import { CONTACT_EMAILS } from '@/lib/site';
import { LANGUAGES, useSpeech } from './speech';
import { COPY } from './words';

type Step = 'say' | 'think' | 'plan' | 'meet' | 'done';
type Day = { key: string; short: string; long: string; at: [number, number, number] };

const LOOK: Record<string, { shape: ShapeName; word: string }> = { ...SERVICE_LOOK, 'ai-agents': { shape: 'mind', word: 'agents' }, 'inventory-ai': { shape: 'crate', word: 'stock' }, other: { shape: 'knot', word: 'start' } };
const STAGES = ['Your words', 'First plan', 'Say hello'];
const THINKING = ['Reading what you said', 'Finding the right people', 'Drafting the first steps'];
const PARTS: [string, number, number][] = [['Morning', 9, 12], ['Afternoon', 12, 16], ['Evening', 16, 19]];

const day = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', o).format(d);
/** The next five working days, on the visitor's own calendar. */
const nextDays = (): Day[] => {
  const out: Day[] = [];
  const d = new Date();
  while (out.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6) out.push({ key: d.toDateString(), short: day(d, { weekday: 'short', day: 'numeric' }), long: day(d, { weekday: 'long', day: 'numeric', month: 'long' }), at: [d.getFullYear(), d.getMonth(), d.getDate()] });
  }
  return out;
};
const zoneName = () => new Intl.DateTimeFormat('en-GB', { timeZoneName: 'long' }).formatToParts(new Date()).find((p) => p.type === 'timeZoneName')?.value ?? '';
const never = () => () => {};
const asked = () => new URLSearchParams(window.location.search).get('service') ?? '';

export function Pills({ label, options, value, onPick }: { label: string; options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(value === o ? '' : o)} className={cn('min-h-11 rounded-full px-5 py-2 font-medium transition-[background-color,color,box-shadow] duration-300', value === o ? 'bg-red text-white' : 'bg-white text-fg shadow-[inset_0_0_0_1px_var(--color-line-2)] hover:shadow-[inset_0_0_0_1.5px_var(--color-fg)]')}>
          {o}
        </button>
      ))}
    </div>
  );
}

/** A gap in the sentence for the visitor to fill in. */
export function Blank({ label, bad, value, ...rest }: { label: string; bad?: boolean; value: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <input aria-label={label} aria-invalid={bad || undefined} placeholder={label} value={value} size={Math.max(label.length, value.length, 6)} className={cn('brief-blank', bad && 'is-bad')} {...rest} />;
}

function Words({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden>{children.split(/\s+/).map((w, i) => <span key={i} className="ask-word" style={{ animationDelay: `${Math.min(i * 26, 1100)}ms` }}>{w} </span>)}</span>
    </>
  );
}

/**
 * The contact page. Instead of a form, visitors say or type what is wrong, the
 * ribbon follows along, and a first plan is written for them before they are
 * asked who they are.
 */
export default function Brief({ kind }: { kind: BriefKind }) {
  const copy = COPY[kind];
  const from = useSyncExternalStore(never, asked, () => '');
  const [step, setStep] = useState<Step>('say');
  const [text, setText] = useState('');
  const [lang, setLang] = useState(LANGUAGES[0].code);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [line, setLine] = useState(0);
  const [answer, setAnswer] = useState('');
  const [scale, setScale] = useState('');
  const [who, setWho] = useState({ name: '', company: '', email: '', phone: '' });
  const [days, setDays] = useState<Day[]>([]);
  const [on, setOn] = useState('');
  const [part, setPart] = useState('');
  const [agree, setAgree] = useState(false);
  const [trap, setTrap] = useState('');
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const run = useRef<AbortController | null>(null);

  const speech = useSpeech(useCallback((all: string) => {
    setText(all.slice(0, MAX_WORDS));
    setError('');
  }, []));
  const topic = useMemo(() => topicOf(text), [text]);
  const starters = useMemo(() => {
    const first = copy.starters.filter((s) => s.area && s.area === from);
    return [...first, ...copy.starters.filter((s) => !first.includes(s))].slice(0, 5);
  }, [copy, from]);

  const area = plan ? areaOf(plan.area) : areaOf('other');
  const look =
    step === 'plan' && plan ? (LOOK[plan.area] ?? LOOK.other)
    : step === 'meet' ? { shape: 'bubble' as const, word: 'hello' }
    : topic ?? (speech.on ? { shape: 'wave' as const, word: 'listening' } : (!text && LOOK[from]) || copy);
  const spec = step === 'done'
    ? cue('flow', { flood: true, at: { x: 0.62, y: 0.08, size: 1.2 }, atNarrow: { x: 0.35, y: 0.74, size: 0.34 }, rot: [0, 0, 0.62] })
    : cue(look.shape, { w: look.word });

  const go = (to: Step) => {
    setStep(to);
    setError('');
    requestAnimationFrame(() => {
      const el = root.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top + 8) window.scrollTo({ top, behavior: 'instant' });
      if (to !== 'think') head.current?.focus({ preventScroll: true });
    });
  };

  // The ribbon turns while the plan is being written, and never keeps turning after the page is left.
  useEffect(() => {
    if (step !== 'think') return;
    askState.busy = true;
    const t = window.setInterval(() => setLine((n) => Math.min(n + 1, THINKING.length - 1)), 1500);
    return () => {
      clearInterval(t);
      askState.busy = false;
      askState.pop = 1;
    };
  }, [step]);
  useEffect(() => {
    // On phones the assistant's button would sit on top of the answers, so it steps aside here.
    document.documentElement.toggleAttribute('data-brief', true);
    return () => {
      document.documentElement.toggleAttribute('data-brief', false);
      run.current?.abort();
    };
  }, []);

  const guess = () => {
    const starter = copy.starters.find((s) => text.includes(s.say))?.area;
    const path = topic?.path;
    return starter ?? AREAS.find((a) => a.href === path)?.id ?? (LOOK[from] ? from : 'other');
  };

  async function draft() {
    const said = text.trim();
    if (said.length < MIN_WORDS) {
      setError(speech.on ? 'We are listening. Say a few words first.' : 'Tell us a little more first. One sentence is enough.');
      field.current?.focus();
      return;
    }
    speech.stop();
    setLine(0);
    setAnswer('');
    go('think');
    const stop = new AbortController();
    run.current = stop;
    const late = window.setTimeout(() => stop.abort(), 16_000);
    const began = performance.now();
    let made: Plan | null = null;
    try {
      const res = await fetch('/api/plan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: said, kind }), signal: stop.signal });
      made = ((await res.json()) as { plan?: Plan | null }).plan ?? null;
    } catch {
      // Our own plan below covers every failure.
    }
    clearTimeout(late);
    if (run.current !== stop) return;
    await new Promise((r) => setTimeout(r, Math.max(0, 1300 - (performance.now() - began))));
    setPlan(made ?? sitePlan(guess(), kind));
    go('plan');
  }

  const meet = () => {
    speech.stop();
    if (!days.length) setDays(nextDays());
    go('meet');
  };

  const zone = days.length ? zoneName() : '';
  const slot = () => {
    const d = days.find((x) => x.key === on);
    const p = PARTS.find((x) => x[0] === part);
    const when = [d?.long, p?.[0].toLowerCase()].filter(Boolean).join(', ');
    if (!d || !p || zone === 'India Standard Time') return { when, india: '' };
    const ist = (h: number) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(...d.at, h));
    return { when, india: `${ist(p[1])} to ${ist(p[2])}` };
  };

  const written = () =>
    [
      plan?.title, plan?.heard, '',
      ...(plan?.steps ?? []).map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
      ...(answer && plan?.question ? ['', `${plan.question.ask} ${answer}`] : []),
    ].join('\n');

  const okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(who.email.trim());
  const okName = who.name.trim().length > 1;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!okName || !okMail) return setError(!okName ? 'Please add your name.' : 'Please check your email address.');
    if (!agree) return setError('Please tick the box so we may contact you.');
    setError('');
    setSending(true);
    const { when, india } = slot();
    const info = [
      ...(plan?.summary ? [`In short: ${plan.summary}`, ''] : []),
      'In their own words:', text.trim() || '(They asked for a call without describing it.)', '',
      ...(scale ? [`${copy.scale.ask} ${scale}`] : []),
      `Good time: ${when || 'any time'} (${zone})${india ? `. In India: ${india}` : ''}`,
      ...(plan ? ['', plan.by === 'ai' ? 'First plan they were shown, drafted by AI:' : 'First plan they were shown, from our website:', written()] : []),
    ].join('\n');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...who, service: kind === 'support' ? `Support${scale ? ` (${scale})` : ''}: ${area.name}` : `Consultation: ${plan ? area.name : LOOK[from] ? areaOf(from).name : 'General'}`, info, website: trap }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      track(kind === 'support' ? 'support_request' : 'generate_lead', { service: area.name });
      go('done');
    } catch (err) {
      setError(err instanceof TypeError ? `We could not reach our server. Please try again, or write to ${CONTACT_EMAILS[0]}.` : (err as Error).message);
    } finally {
      setSending(false);
    }
  }

  const reset = () => {
    setText('');
    setPlan(null);
    setAnswer('');
    setScale('');
    setOn('');
    setPart('');
    setTried(false);
    go('say');
  };

  const stage = step === 'say' || step === 'think' ? 0 : step === 'plan' ? 1 : 2;
  const h = 'text-balance font-bold leading-[0.97] tracking-[-0.05em] outline-none';
  const main = 'group inline-flex h-16 items-center gap-4 rounded-full bg-red pl-8 pr-3 text-lg font-semibold text-white transition-colors hover:bg-red-2 disabled:opacity-60';
  const knob = <span className="grid size-10 place-items-center rounded-full bg-white text-red transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-0.5"><ArrowRight className="size-5" /></span>;
  const quiet = 'inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-line-2 underline-offset-[6px] transition-colors hover:text-red hover:decoration-red';

  return (
    <section ref={root} {...spec} data-clarity-mask="true" data-step={step} aria-label={kind === 'support' ? 'Support request' : 'Plan your project'} className={cn('relative overflow-x-clip', step === 'done' && 'on-red')}>
      <div className="shell grid min-h-svh content-start gap-x-12 pb-16 pt-24 lg:grid-cols-[1.35fr_1fr] lg:pb-20 lg:pt-32">
        <Slot className={cn('mx-auto w-full max-w-[22rem] lg:sticky lg:top-[16svh] lg:order-2 lg:h-[68svh] lg:max-w-none', step === 'say' || step === 'think' ? 'h-[24svh]' : step === 'done' ? 'h-[34svh]' : 'h-[16svh]')} />

        <div className="flex flex-col lg:min-h-[calc(100svh-13rem)] lg:justify-center">
          {step !== 'done' && (
            <ol className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium lg:mb-6">
              {STAGES.map((s, i) => (
                <li key={s} className="flex items-center gap-3" aria-current={i === stage ? 'step' : undefined}>
                  {i > 0 && <span aria-hidden className="relative h-0.5 w-6 overflow-hidden rounded-full bg-line-2 sm:w-10"><span className={cn('absolute inset-0 origin-left bg-red transition-transform duration-1000 ease-[var(--ease-out)]', i <= stage ? 'scale-x-100' : 'scale-x-0')} /></span>}
                  {i < stage && (i === 0 || plan) ? <button type="button" onClick={() => go(i === 0 ? 'say' : 'plan')} className="min-h-11 text-red hover:underline">{s}</button> : <span className={cn('inline-flex min-h-11 items-center', i === stage ? 'text-fg' : 'text-fg-3')}>{s}</span>}
                </li>
              ))}
            </ol>
          )}

          {step === 'say' && (
            <form key="say" noValidate onSubmit={(e) => { e.preventDefault(); draft(); }} className="swap">
              <h1 ref={head} tabIndex={-1} className={cn('max-w-[12ch] text-[clamp(2.7rem,min(6vw,10.5svh),6.4rem)]', h)}>
                {copy.title.replace(copy.accent, '')}<span className="text-red">{copy.accent}</span>
              </h1>
              <p className="t-lead mt-5 max-w-xl lg:mt-6">{copy.lead}</p>

              <div className={cn('mt-7 rounded-[2rem] bg-white p-3 shadow-[0_0_0_1px_var(--color-line),var(--shadow-lift)] transition-shadow duration-500 focus-within:shadow-[0_0_0_2px_var(--color-red),var(--shadow-lift)] lg:mt-8', speech.on && 'shadow-[0_0_0_2px_var(--color-red),var(--shadow-lift)]')}>
                <label htmlFor="brief-text" className="sr-only">{copy.title}</label>
                <textarea
                  ref={field} id="brief-text" rows={2} value={text} maxLength={MAX_WORDS} enterKeyHint="go"
                  placeholder={speech.on ? 'Listening...' : copy.holder}
                  onChange={(e) => { setText(e.target.value); setError(''); askState.pop = Math.min(1, askState.pop + 0.35); }}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); draft(); } }}
                  className="ask-field block max-h-[34svh] min-h-[5.2rem] w-full resize-none bg-transparent px-4 pt-3 text-[clamp(1.25rem,1.9vw,1.75rem)] font-medium leading-[1.3] tracking-[-0.02em] text-fg placeholder:text-fg-3 lg:px-5"
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  {speech.can ? (
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => (speech.on ? speech.stop() : speech.start(lang, text))} aria-pressed={speech.on} aria-label={speech.on ? 'Stop listening' : 'Speak instead of typing'} className={cn('brief-mic relative grid size-14 shrink-0 place-items-center rounded-full transition-colors duration-300', speech.on ? 'is-on bg-red text-white' : 'bg-bg-2 text-fg hover:bg-red hover:text-white')}>
                        {speech.on ? <Square className="size-4 fill-current" /> : <Mic className="size-6" strokeWidth={1.9} />}
                      </button>
                      <label className="sr-only" htmlFor="brief-lang">Language you will speak</label>
                      <select id="brief-lang" value={lang} onChange={(e) => { setLang(e.target.value); if (speech.on) speech.start(e.target.value, text); }} className="h-11 rounded-full bg-transparent px-2 font-medium text-fg-2 hover:text-fg">
                        {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
                      </select>
                    </div>
                  ) : <span aria-hidden />}
                  <button type="submit" className={cn(main, 'h-14 pl-7 text-base')}>{copy.go}{knob}</button>
                </div>
              </div>
              <p role="alert" className="mt-3 min-h-6 px-2 font-medium text-red">{error || speech.problem}</p>

              {!text && (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {starters.map((s, i) => (
                    <li key={s.say} className={cn(i > 2 && 'hidden sm:block')}>
                      <button type="button" onClick={() => { setText(s.say); setError(''); field.current?.focus(); }} className="min-h-11 rounded-full bg-white/80 px-5 py-2 text-left text-[0.95rem] font-medium text-fg-2 shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:bg-fg hover:text-white">{s.say}</button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 text-fg-2">
                <button type="button" onClick={meet} className={quiet}>{kind === 'support' ? 'Skip this and leave your details' : 'Skip this and ask for a call'}</button>
                <a href={`mailto:${CONTACT_EMAILS[0]}`} className={quiet}>{CONTACT_EMAILS[0]}</a>
              </p>
            </form>
          )}

          {step === 'think' && (
            <div key="think" className="swap" role="status">
              <p className="max-w-[24ch] text-balance text-[clamp(1.7rem,3.4vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.04em]">{text}</p>
              <div key={line} className="swap mt-8"><p className="ask-wait text-xl font-medium">{THINKING[line]}</p></div>
            </div>
          )}

          {step === 'plan' && plan && (
            <div key="plan">
              <h2 ref={head} tabIndex={-1} className={cn('max-w-[17ch] text-[clamp(2.2rem,min(4.6vw,8.6svh),4.8rem)]', h)}><Words>{plan.title}</Words></h2>
              <p className="mt-5 max-w-[38rem] text-[clamp(1.08rem,1.4vw,1.3rem)] leading-[1.55] text-fg-2"><Words>{plan.heard}</Words></p>
              <ol className="mt-9 max-w-[42rem]">
                {plan.steps.map((s, i) => (
                  <li key={i} className="brief-step relative grid grid-cols-[2.75rem_1fr] gap-5 pb-8 last:pb-0" style={{ '--d': `${0.55 + i * 0.22}s` } as React.CSSProperties}>
                    {i < plan.steps.length - 1 && <span aria-hidden className="brief-line absolute bottom-0 left-[1.3rem] top-11 w-[3px] rounded-full bg-red" />}
                    <span className="grid size-11 place-items-center rounded-full bg-red text-lg font-bold text-white">{i + 1}</span>
                    <div className="pt-1.5">
                      <h3 className="text-[1.35rem] font-bold leading-tight tracking-[-0.025em]">{s.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-fg-2">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="brief-step mt-10 max-w-[42rem] space-y-7 rounded-[2rem] bg-white p-6 shadow-[0_0_0_1px_var(--color-line),var(--shadow-soft)] md:p-8" style={{ '--d': '1.25s' } as React.CSSProperties}>
                {plan.question && (
                  <div>
                    <p className="mb-3.5 text-lg font-bold tracking-[-0.015em]">{plan.question.ask}</p>
                    <Pills label={plan.question.ask} options={plan.question.options} value={answer} onPick={setAnswer} />
                  </div>
                )}
                <div>
                  <p className="mb-3.5 text-lg font-bold tracking-[-0.015em]">{copy.scale.ask}</p>
                  <Pills label={copy.scale.ask} options={copy.scale.options} value={scale} onPick={setScale} />
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <button type="button" onClick={meet} className={main}>{copy.next}{knob}</button>
                <button type="button" onClick={() => go('say')} className={quiet}><PencilLine className="size-4" /> Change my words</button>
              </div>
              <p className="mt-6 text-sm text-fg-3">{plan.by === 'ai' ? 'Drafted by AI from your words. Our team reads it and corrects it with you before any work starts.' : 'Taken from how we usually start. Our team will shape it around what you wrote.'}</p>
            </div>
          )}

          {step === 'meet' && (
            <form key="meet" onSubmit={send} noValidate className="swap">
              <h2 ref={head} tabIndex={-1} className={cn('text-[clamp(2.4rem,min(4.8vw,9svh),5rem)]', h)}>Nice to meet you.</h2>
              <p className="mt-7 max-w-[44rem] text-[clamp(1.35rem,2.3vw,2.15rem)] font-medium leading-[1.75] tracking-[-0.025em] lg:mt-9">
                I am <Blank label="your name" name="name" autoComplete="name" required bad={tried && !okName} value={who.name} onChange={(e) => setWho({ ...who, name: e.target.value })} />{' '}
                from <Blank label="your company" name="company" autoComplete="organization" value={who.company} onChange={(e) => setWho({ ...who, company: e.target.value })} />.{' '}
                Write to me at <Blank label="work email" name="email" type="email" inputMode="email" autoComplete="email" required bad={tried && !okMail} value={who.email} onChange={(e) => setWho({ ...who, email: e.target.value })} />{' '}
                or call <Blank label="phone, if you like" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={who.phone} onChange={(e) => setWho({ ...who, phone: e.target.value })} />.
              </p>
              <div className="mt-9">
                <p className="text-lg font-bold tracking-[-0.015em]">When suits you? <span className="font-medium text-fg-3">{zone}</span></p>
                <div className="mt-3.5 space-y-2.5">
                  <Pills label="Day" options={days.map((d) => d.short)} value={days.find((d) => d.key === on)?.short ?? ''} onPick={(v) => setOn(days.find((d) => d.short === v)?.key ?? '')} />
                  <Pills label="Time of day" options={PARTS.map((p) => p[0])} value={part} onPick={setPart} />
                </div>
              </div>
              <input name="website" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <label className="mt-8 flex max-w-xl cursor-pointer items-start gap-3.5 text-fg-2">
                <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setError(''); }} className="peer sr-only" />
                <span aria-hidden className={cn('mt-0.5 grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-red', agree ? 'bg-red text-white' : 'bg-white shadow-[inset_0_0_0_1.5px_var(--color-fg-3)]')}>{agree && <Check className="size-4" strokeWidth={3} />}</span>
                <span>WhiteGuava may contact me about this request, as described in the <Link href="/privacy" className="underline underline-offset-4 hover:text-red">Privacy Policy</Link>.</span>
              </label>
              <p role="alert" className="mt-4 min-h-6 font-medium text-red">{error}</p>
              <button type="submit" disabled={sending} className={cn(main, 'mt-2')}>{sending ? 'Sending...' : kind === 'support' ? 'Send to the team' : 'Send it to the team'}{knob}</button>
            </form>
          )}

          {step === 'done' && (
            <div key="done" className="swap" role="status">
              <h2 ref={head} tabIndex={-1} className={cn('max-w-[11ch] text-[clamp(2.9rem,min(7vw,13svh),7.8rem)]', h)}>It is with our team, {who.name.trim().split(/\s+/)[0]}.</h2>
              <p className="mt-7 max-w-lg text-xl leading-relaxed text-white/90">
                {slot().when ? `You asked for ${slot().when}. We will write to ${who.email.trim()} to agree the time.` : `We will write to ${who.email.trim()} to agree a time.`}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                {plan && (
                  <button type="button" onClick={() => navigator.clipboard?.writeText(written()).then(() => setCopied(true), () => {})} className="inline-flex h-14 items-center gap-3 rounded-full bg-white px-7 font-semibold text-red transition-colors hover:bg-bg-2">
                    {copied ? <Check className="size-5" /> : <Copy className="size-5" />}{copied ? 'Plan copied' : 'Copy my plan'}
                  </button>
                )}
                <Link href={plan ? area.href : '/tools'} className="inline-flex h-14 items-center rounded-full px-7 font-semibold text-white shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.6)] transition-colors hover:bg-white hover:text-red">{plan && plan.area !== 'other' ? `More on ${area.name}` : 'Try our free tools'}</Link>
                <button type="button" onClick={reset} className="inline-flex h-14 items-center px-4 font-semibold text-white underline underline-offset-[6px]">Start another</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
