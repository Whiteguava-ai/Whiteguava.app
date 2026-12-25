'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cue } from './cue';

/** One big paragraph that darkens word by word as it scrolls up, between three loose threads. */
export default function Statement({ text, children }: { text: string; children?: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = [...el.children] as HTMLElement[];
    const box = el.closest('section')!;
    const body = el.parentElement!;
    const paint = () => {
      const r = box.getBoundingClientRect();
      const h = window.innerHeight;
      if (r.top > h * 1.1 || r.bottom < -h * 0.1) return;
      const pinned = window.innerWidth >= 1024;
      const at = pinned ? (h * 0.35 - r.top) / (h * 0.8) : (h * 0.86 - el.getBoundingClientRect().top) / (h * 0.5);
      const read = Math.min(1, Math.max(0, at)) * (words.length + 4);
      words.forEach((w, i) => (w.style.opacity = (0.14 + 0.86 * Math.min(1, Math.max(0, (read - i) / 4))).toFixed(3)));
      body.style.opacity = pinned ? Math.min(1, Math.max(0, (r.bottom - h * 0.45) / (h * 0.45))).toFixed(3) : '1';
    };
    paint();
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    return () => {
      window.removeEventListener('scroll', paint);
      window.removeEventListener('resize', paint);
    };
  }, []);
  return (
    <section {...cue('apart', { hideNarrow: true })} className="relative py-16 lg:h-[165svh] lg:py-0">
      <div className="shell lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center">
        <p ref={ref} className="mx-auto max-w-[42ch] text-[clamp(1.5rem,min(2.55vw,4.4svh),2.7rem)] font-bold leading-[1.2] tracking-[-0.034em] lg:text-center">
          {text.split(' ').map((w, i, a) => <span key={i}>{w}{i < a.length - 1 && ' '}</span>)}
        </p>
        {children}
      </div>
    </section>
  );
}
