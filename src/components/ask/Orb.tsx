'use client';

import { useEffect, useRef } from 'react';
import { openRibbon, type Ribbon } from '@/components/thread/ribbon';

/** The launcher's picture: the site's ribbon wound into a small living ball. It opens into a question mark on hover. */
export default function Orb({ lively, paused }: { lively: boolean; paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mood = useRef({ lively, paused });

  useEffect(() => {
    mood.current = { lively, paused };
  }, [lively, paused]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let engine: Ribbon | null = null;
    let raf = 0;
    let last = performance.now();
    let time = 3;
    let spin = 0;
    let m = 0;
    let skip = false;
    let scrolled = performance.now();
    let start = 0;
    const onScroll = () => (scrolled = performance.now());
    window.addEventListener('scroll', onScroll, { passive: true });
    const lost = () => {
      engine = null;
      canvas.style.opacity = '0';
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const { lively: hot, paused: off } = mood.current;
      // Half speed drawing while nobody is reaching for it.
      skip = !skip;
      if (!engine || off || document.hidden || (!hot && m < 0.01 && (skip || now - scrolled < 160))) return;
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      m += ((hot ? 1 : 0) - m) * Math.min(1, dt * 6);
      if (m < 0.002) m = 0;
      if (m > 0.998) m = 1;
      if (!still) {
        time += dt;
        spin += dt * 0.55;
      }
      const drawn = engine.draw({
        from: 'sphere', to: 'question', m, time, flood: 0, x: 0, y: 0, size: 1.16 - 0.14 * m,
        rot: [0.35 * (1 - m), spin * (1 - m) + (still ? 0 : Math.sin(time * 2) * 0.3) * m, 0],
      });
      if (drawn && canvas.style.opacity !== '1') canvas.style.opacity = '1';
    };

    // Starting up takes a moment, so it waits for a time when nobody is scrolling. The still picture shows until then.
    const wake = () => {
      if (performance.now() - scrolled < 1200 && !mood.current.lively) {
        start = window.setTimeout(wake, 400);
        return;
      }
      engine = openRibbon(canvas, { nu: 260, nv: 6, dpr: 2 }, lost);
      raf = requestAnimationFrame(tick);
    };
    start = window.setTimeout(wake, 2200);
    return () => {
      clearTimeout(start);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span className="relative block size-full bg-[url(/brand/ask-orb.webp)] bg-contain bg-center bg-no-repeat has-[canvas[style*='opacity:_1']]:bg-none">
      <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" style={{ opacity: 0 }} />
    </span>
  );
}
