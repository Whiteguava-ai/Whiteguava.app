'use client';

import { createElement, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useInView } from './useInView';

/**
 * Masked word-by-word rise. The full text is server-rendered for crawlers;
 * `accent` words (exact substring of `text`) render in brand red.
 */
export default function SplitText({
  text,
  accent,
  as = 'h2',
  className,
  delay = 0,
  stagger = 0.05,
  id,
}: {
  text: string;
  accent?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  stagger?: number;
  id?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const segments: { t: string; red: boolean }[] = [];
  if (accent && text.includes(accent)) {
    const i = text.indexOf(accent);
    if (i > 0) segments.push({ t: text.slice(0, i), red: false });
    segments.push({ t: accent, red: true });
    if (i + accent.length < text.length) segments.push({ t: text.slice(i + accent.length), red: false });
  } else segments.push({ t: text, red: false });

  let n = 0;
  const out: ReactNode[] = [];
  segments.forEach((seg, si) =>
    seg.t.split(/(\s+)/).forEach((w, wi) => {
      if (!w) return;
      if (/^\s+$/.test(w)) return void out.push(' ');
      const d = delay + n++ * stagger;
      out.push(
        <span key={`${si}-${wi}`} className="reveal-word">
          <span className={seg.red ? 'text-red' : undefined} style={{ '--d': `${d}s` } as CSSProperties}>
            {w}
          </span>
        </span>,
      );
    }),
  );
  return createElement(as, { ref, id, className: cn(inView && 'is-in', className) }, out);
}
