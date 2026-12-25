'use client';

import { useEffect, useRef } from 'react';
import { cue, SERVICE_LOOK } from '@/components/thread/cue';
import Button from '@/components/ui/Button';
import Logo from '@/components/ui/Logo';
import SplitText from '@/components/motion/SplitText';
import Reveal from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

export type Chapter = { slug: string; name: string; headline: string; summary: string; logos: [string, string][] };

const SCENES = 9;
const STATEMENT = 'Email with one vendor. Cloud with another. Data and security somewhere else. We bring it all together as one thread.';
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (a: number, b: number, n: number) => {
  const x = clamp((n - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/** Homepage opening: one ribbon that reshapes itself for every service as the page scrolls. */
export default function ThreadStory({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const all = (q: string) => [...el.querySelectorAll<HTMLElement>(q)];
    const scenes = all('[data-scene]');
    const bodies = scenes.map((s) => s.querySelector<HTMLElement>('[data-body]'));
    const words = all('[data-word]');
    const dots = all('[data-dot]');
    const shifts = all('[data-shift]');
    const rail = el.querySelector<HTMLElement>('[data-rail]')!;

    let tops: number[] = [];
    let sizes: number[] = [];
    let end = 0;
    const measure = () => {
      const base = el.getBoundingClientRect().top + window.scrollY;
      tops = scenes.map((s) => base + s.offsetTop);
      sizes = scenes.map((s) => s.offsetHeight);
      end = base + el.offsetHeight;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();

    let raf = 0;
    let seen = -1;

    const layout = (y: number) => {
      const p = tops.map((t, i) => (y - t) / sizes[i]);
      p.forEach((v, i) => {
        const b = bodies[i];
        if (!b) return;
        const o = (i === 0 ? 1 : ease(-0.6, -0.15, v)) * (i === SCENES - 1 ? 1 : 1 - ease(0.36, 0.72, v));
        b.style.opacity = o.toFixed(3);
        b.style.visibility = o < 0.01 ? 'hidden' : 'visible';
      });
      shifts.forEach((s) => (s.style.transform = still ? '' : `translate3d(${(clamp(p[0]) * Number(s.dataset.shift)).toFixed(2)}vw,0,0)`));
      const read = clamp((p[1] + 0.12) / 0.5) * (words.length + 3);
      words.forEach((w, i) => (w.style.opacity = (0.13 + 0.87 * clamp((read - i) / 3)).toFixed(3)));
      const on = p.findIndex((v, i) => i > 1 && i < SCENES - 1 && v > -0.4 && v < 0.6);
      rail.style.opacity = on > 0 ? '1' : '0';
      rail.style.visibility = on > 0 ? 'visible' : 'hidden';
      dots.forEach((d, i) => d.toggleAttribute('data-on', i + 2 === on));
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const y = window.scrollY;
      if (y === seen || (y > end && seen > end)) return;
      seen = y;
      layout(y);
    };
    const redraw = () => (seen = -1);
    window.addEventListener('resize', redraw);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', redraw);
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <nav data-rail aria-label="Services on this page" className="pointer-events-none sticky top-1/2 z-10 -mt-px hidden h-px transition-opacity duration-500 lg:block" style={{ opacity: 0 }}>
        <ul className="pointer-events-auto absolute right-5 top-0 -translate-y-1/2 space-y-1">
          {chapters.map((c) => (
            <li key={c.slug}>
              <a data-dot href={`#${c.slug}`} aria-label={c.name} className="group grid h-7 w-8 place-items-center">
                <span className="block h-1.5 w-1.5 rounded-full bg-fg/25 transition-all duration-500 group-hover:bg-fg group-data-[on]:h-6 group-data-[on]:bg-red" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative overflow-x-clip">
        <section data-scene data-home-hero {...cue('flow', { w: 'whiteguava', at: { x: 0.22, y: 0.5, size: 0.95 }, atNarrow: { x: 0, y: 0.42, size: 0.6 }, rot: [0, 0, -0.16] })} className="h-[135svh]">
          <div data-body className="shell sticky top-0 flex h-svh flex-col justify-end pb-9 md:pb-12">
            <h1 className="text-[clamp(2.5rem,min(9.2vw,17.5svh),10.5rem)] font-bold leading-[0.95] tracking-[-0.055em]">
              <span data-shift="-9" className="block"><SplitText as="span" text="One team for" className="block" /></span>
              <span data-shift="9" className="block"><SplitText as="span" text="cloud, data and AI." accent="cloud, data and AI." delay={0.15} className="block" /></span>
            </h1>
            <Reveal delay={0.4} className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="t-lead max-w-lg !text-fg">WhiteGuava plans, builds and runs Microsoft 365, Azure, AWS and AI for businesses across India, from Bengaluru.</p>
              <div className="flex flex-wrap gap-3 md:pr-24">
                <Button href="/book-consultation">Talk to an expert</Button>
                <Button href="/services" variant="white">Explore services</Button>
              </div>
            </Reveal>
          </div>
        </section>

        <section data-scene {...cue('apart')} className="h-[190svh]">
          <div data-body className="shell sticky top-0 grid h-svh place-items-center">
            <h2 className="max-w-[21ch] text-center text-[clamp(2rem,min(5vw,8.6svh),5rem)] font-bold leading-[1.08] tracking-[-0.04em]">
              {STATEMENT.split(' ').map((w, i, a) => (
                <span key={i} data-word className={i >= a.length - 2 ? 'text-red' : undefined}>{w}{i < a.length - 1 && ' '}</span>
              ))}
            </h2>
          </div>
        </section>

        {chapters.map((c, i) => (
          <section key={c.slug} id={c.slug} data-scene {...cue(SERVICE_LOOK[c.slug].shape, { w: SERVICE_LOOK[c.slug].word, at: { x: i % 2 ? -0.47 : 0.45, y: -0.08, size: 0.92 }, atNarrow: { x: 0, y: 0.38, size: 0.46 } })} className="h-[135svh]" aria-labelledby={`${c.slug}-t`}>
            <div data-body className={cn('shell sticky top-0 flex h-svh items-end pb-10 lg:items-center lg:pb-0 lg:pt-20', i % 2 && 'lg:justify-end')}>
              <div className="lg:w-[46%]">
                <h3 id={`${c.slug}-t`} className="text-[clamp(2.6rem,min(6.1vw,11.5svh),6.4rem)] font-bold leading-[0.95] tracking-[-0.05em]">{c.name}</h3>
                <p className="mt-5 max-w-md text-[clamp(1.15rem,1.6vw,1.5rem)] text-balance font-semibold leading-snug tracking-[-0.02em] text-red lg:mt-7">{c.headline}</p>
                <p className="mt-3 max-w-md text-[1.05rem] leading-relaxed text-fg-2 max-lg:line-clamp-3 lg:mt-4 lg:text-lg">{c.summary}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-5 lg:mt-9">
                  <Button href={`/services/${c.slug}`}>Explore</Button>
                  <span className="flex -space-x-2.5">
                    {c.logos.map(([l, t]) => <span key={l} className="tile size-11 rounded-full ring-4 ring-[#f6f7f9] max-lg:[&:nth-child(4)]:hidden lg:size-12"><Logo name={l} alt={t} className="size-6" /></span>)}
                  </span>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section data-scene {...cue('flow', { flood: true, at: { x: 0.62, y: 0.08, size: 1.2 }, atNarrow: { x: 0.4, y: 0.62, size: 0.42 }, rot: [0, 0, 0.62] })} className="on-red h-[140svh]">
          <div data-body className="shell sticky top-0 flex h-svh flex-col justify-end pb-24 md:pb-28">
            <h2 className="max-w-[10ch] text-[clamp(3rem,min(9.2vw,17.5svh),10.5rem)] font-bold leading-[0.92] tracking-[-0.055em]">One thread. One team.</h2>
            <div className="mt-8"><Button href="/how-we-work" variant="white">See how we work</Button></div>
          </div>
        </section>
      </div>
    </div>
  );
}
