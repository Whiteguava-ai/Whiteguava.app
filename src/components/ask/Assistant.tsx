'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { SITE_URL } from '@/lib/site';
import Orb from './Orb';
import { askState } from './store';
import { suggestionsFor, topicForPath, topicOf } from './topics';

type Turn = { q: string; a?: string; link?: string };

const PLACEHOLDERS = ['Move us to Microsoft 365', 'Azure or AWS for a factory?', 'Is our data ready for Copilot?', 'Protect our patient records', 'Which AI agent comes first?'];
const LIMIT = 300;

function splitLink(answer: string): { a: string; link?: string } {
  const m = answer.match(/(https?:\/\/\S+)\s*$/);
  if (!m) return { a: answer };
  const url = m[1];
  return { a: answer.slice(0, m.index).trim(), link: url.startsWith(SITE_URL) ? url.slice(SITE_URL.length) || '/' : url };
}

const pageName = (path: string) => {
  const last = path.split('/').filter(Boolean).pop() ?? 'home';
  const name = last.replace(/-/g, ' ').replace(/\b(ai|faq|dpdp|bi|aws|bfsi)\b/g, (w) => w.toUpperCase());
  return name[0].toUpperCase() + name.slice(1);
};

/**
 * "Ask WhiteGuava". Opening it clears the page away and the site's own ribbon
 * becomes the assistant: it takes the form of whatever is being asked about.
 */
export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [near, setNear] = useState(false);
  const [q, setQ] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [ideas, setIdeas] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const started = turns.length > 0;

  const show = () => {
    const here = topicForPath(location.pathname);
    askState.shape = here?.shape ?? 'mind';
    askState.word = here?.word ?? 'ask';
    askState.compact = started;
    askState.open = true;
    setIdeas(suggestionsFor(location.pathname));
    setOpen(true);
  };
  const hide = useCallback(() => {
    askState.open = false;
    setNear(false);
    setOpen(false);
  }, []);

  const reshape = (text: string) => {
    const t = topicOf(text);
    askState.shape = t?.shape ?? 'mind';
    askState.word = t?.word ?? 'ask';
  };

  // The page behind fades out and cannot be reached while the assistant is open.
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-page]');
    document.documentElement.toggleAttribute('data-asking', open);
    if (page) page.inert = open;
    window.dispatchEvent(new CustomEvent('page-hold', { detail: open }));
    if (open) {
      input.current?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && hide();
      window.addEventListener('keydown', onKey);
      wasOpen.current = true;
      return () => window.removeEventListener('keydown', onKey);
    }
    if (wasOpen.current) launcher.current?.focus({ preventScroll: true });
    wasOpen.current = false;
  }, [open, hide]);

  // Example questions write themselves into the empty field.
  useEffect(() => {
    const el = input.current;
    if (!open || started || !el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    let n = 0;
    let back = false;
    let timer = 0;
    const step = () => {
      const text = PLACEHOLDERS[i];
      n += back ? -2 : 1;
      el.placeholder = text.slice(0, Math.max(0, n)) || '\u200b';
      let wait = back ? 18 : 46;
      if (!back && n >= text.length) {
        back = true;
        wait = 1900;
      } else if (back && n <= 0) {
        back = false;
        n = 0;
        i = (i + 1) % PLACEHOLDERS.length;
        wait = 260;
      }
      timer = window.setTimeout(step, wait);
    };
    timer = window.setTimeout(step, 700);
    return () => clearTimeout(timer);
  }, [open, started]);

  // Keep the newest question at the top of the view, with its answer below it.
  useEffect(() => {
    const el = list.current?.lastElementChild as HTMLElement | null;
    if (el && list.current) list.current.scrollTo({ top: el.offsetTop - 16, behavior: 'smooth' });
  }, [turns.length, open]);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    reshape(text);
    askState.compact = true;
    askState.busy = true;
    setTurns((t) => [...t, { q: text }]);
    setQ('');
    setBusy(true);
    const finish = (r: { a: string; link?: string }) => setTurns((t) => t.map((x, i) => (i === t.length - 1 ? { ...x, ...r } : x)));
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: text }) });
      const data = (await res.json()) as { answer?: string; error?: string };
      const r = data.answer ? splitLink(data.answer) : { a: data.error ?? 'Something went wrong. Please try again.', link: '/book-consultation' };
      finish(r);
      // A question with no clear subject takes its shape from the page it leads to.
      const t = topicOf(text) ?? (r.link ? topicForPath(r.link) : null);
      if (t) {
        askState.shape = t.shape;
        askState.word = t.word;
      }
    } catch {
      finish({ a: 'We could not reach the assistant. Try again, or talk to a person instead.', link: '/book-consultation' });
    } finally {
      askState.busy = false;
      askState.pop = 1;
      setBusy(false);
      input.current?.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Ask WhiteGuava"
        aria-hidden={!open}
        inert={!open}
        data-lenis-prevent
        data-clarity-mask="true"
        className={cn('ask-scene fixed inset-0 z-[80] flex h-dvh flex-col overflow-hidden overscroll-contain', open && 'is-open')}
      >
        <div className="shell flex shrink-0 items-center justify-between pt-5 lg:pt-7">
          <Image src="/brand/whiteguava-logo.png" alt="WhiteGuava" width={168} height={39} className="h-8 w-auto md:h-[2.4rem]" />
          <button type="button" onClick={hide} aria-label="Close assistant" className="group grid size-12 place-items-center rounded-full bg-white text-fg shadow-[var(--shadow-soft)] transition-colors hover:bg-fg hover:text-white">
            <X className="size-5 transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-90" />
          </button>
        </div>

        <div className={cn('shell flex min-h-0 flex-1 flex-col pb-6 lg:pb-10', started ? 'pt-[17svh] lg:pt-10' : 'justify-end pt-[34svh] lg:justify-center lg:pt-0')}>
          {started ? (
            <div ref={list} aria-live="polite" className="ask-scroll relative min-h-0 flex-1 overflow-y-auto overscroll-contain pt-4 lg:max-w-[52%]">
              {turns.map((t, i) => (
                <article key={i} className={cn('pb-10 transition-opacity duration-700', i === turns.length - 1 ? 'min-h-full' : 'opacity-40 hover:opacity-100')}>
                  <h2 className="swap max-w-[24ch] text-balance text-[clamp(1.6rem,min(3vw,5.4svh),2.9rem)] font-bold leading-[1.06] tracking-[-0.035em]">{t.q}</h2>
                  {t.a === undefined ? (
                    <p className="ask-wait mt-6 text-lg text-fg-2">Following the thread</p>
                  ) : (
                    <>
                      <p className="mt-5 max-w-[36rem] text-[clamp(1.08rem,1.45vw,1.35rem)] leading-[1.55] text-fg-2 lg:mt-7">
                        <span className="sr-only">{t.a}</span>
                        <span aria-hidden>
                          {t.a.split(/\s+/).map((w, k) => (
                            <span key={k} className="ask-word" style={{ animationDelay: `${Math.min(k * 28, 1700)}ms` }}>{w} </span>
                          ))}
                        </span>
                      </p>
                      {t.link && (
                        <Link href={t.link} onClick={hide} className="swap group mt-7 inline-flex items-center gap-4 rounded-full bg-red py-2.5 pl-6 pr-2.5 font-semibold text-white transition-colors hover:bg-red-2" style={{ animationDelay: '0.6s' }}>
                          {t.link === '/book-consultation' ? 'Talk to an expert' : pageName(t.link)}
                          <span className="grid size-9 place-items-center rounded-full bg-white text-red transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span>
                        </Link>
                      )}
                    </>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <h2 className="ask-rise text-[clamp(2.7rem,min(6.2vw,11.5svh),6.6rem)] font-bold leading-[0.95] tracking-[-0.052em] lg:max-w-[9ch]">
              Ask us <span className="text-red">anything.</span>
            </h2>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(q);
            }}
            className={cn('ask-rise relative shrink-0 lg:max-w-[52%]', started ? 'mt-4' : 'mt-6 lg:mt-10')}
            style={{ '--d': '0.08s' } as React.CSSProperties}
          >
            <label className="sr-only" htmlFor="assistant-input">Your question</label>
            <div className="flex items-end gap-4 pb-3">
              <textarea
                ref={input}
                id="assistant-input"
                rows={1}
                value={q}
                maxLength={LIMIT}
                enterKeyHint="send"
                placeholder={started ? 'Ask something else' : 'Type your question'}
                onChange={(e) => {
                  setQ(e.target.value);
                  askState.pop = Math.min(1, askState.pop + 0.4);
                  reshape(e.target.value || (turns.at(-1)?.q ?? ''));
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    ask(q);
                  }
                }}
                className={cn('ask-field max-h-[28svh] min-w-0 flex-1 resize-none bg-transparent font-medium leading-[1.25] tracking-[-0.02em] text-fg placeholder:text-fg-3', started ? 'text-xl lg:text-2xl' : 'text-[clamp(1.45rem,2.5vw,2.35rem)]')}
              />
              <button type="submit" disabled={busy || !q.trim()} aria-label="Send" className="grid size-12 shrink-0 place-items-center rounded-full bg-red text-white transition-[transform,background-color,color] duration-500 ease-[var(--ease-out)] hover:bg-red-2 disabled:scale-90 disabled:bg-surface-2 disabled:text-fg-3 lg:size-14">
                <ArrowUp className="size-5" />
              </button>
            </div>
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-line-2">
              <span className="block h-full origin-left rounded-full bg-red transition-transform duration-500 ease-[var(--ease-out)]" style={{ transform: `scaleX(${q ? Math.min(1, 0.12 + q.length / 70) : 0})` }} />
            </span>
          </form>

          {!started && (
            <ul className="ask-rise mt-5 flex flex-col lg:mt-7 lg:max-w-[52%]" style={{ '--d': '0.16s' } as React.CSSProperties}>
              {ideas.map((s, i) => (
                <li key={s} className={cn(i > 2 && 'hidden sm:block [@media(max-height:700px)]:hidden')}>
                  <button
                    type="button"
                    onClick={() => ask(s)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && !q && reshape(s)}
                    onFocus={() => !q && reshape(s)}
                    className="group flex w-full items-center gap-3 py-2 text-left text-[0.98rem] text-fg-2 transition-colors hover:text-fg lg:text-lg"
                  >
                    <ArrowRight className="size-4 shrink-0 text-red transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1" />
                    <span className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1">{s}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 shrink-0 text-sm text-fg-3 lg:max-w-[52%]">AI answers, taken only from this website. Please check anything important with our team.</p>
        </div>
        <span aria-hidden className="ask-still pointer-events-none absolute right-[8%] top-1/2 hidden aspect-square w-[34vw] -translate-y-1/2 bg-[url(/brand/ask-orb.webp)] bg-contain bg-no-repeat" />
      </div>

      <button
        ref={launcher}
        type="button"
        onClick={show}
        onPointerEnter={() => {
          askState.warm = true;
          setNear(true);
        }}
        onPointerLeave={() => setNear(false)}
        onFocus={() => {
          askState.warm = true;
          setNear(true);
        }}
        onBlur={() => setNear(false)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Ask WhiteGuava"
        inert={open}
        className={cn('ask-launch group fixed bottom-4 right-4 z-[75] flex h-[4.25rem] items-center rounded-full bg-white shadow-[0_0_0_1px_var(--color-line),var(--shadow-lift)] md:bottom-6 md:right-6', open && 'is-gone')}
      >
        <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-600 ease-[var(--ease-out)] md:group-hover:grid-cols-[1fr] md:group-focus-visible:grid-cols-[1fr]">
          <span className="overflow-hidden whitespace-nowrap text-[1.05rem] font-semibold tracking-[-0.01em]"><span className="block pl-7 pr-1">Ask us anything</span></span>
        </span>
        <span className="block size-[4.25rem] p-1.5"><Orb lively={near} paused={open} /></span>
      </button>
    </>
  );
}
