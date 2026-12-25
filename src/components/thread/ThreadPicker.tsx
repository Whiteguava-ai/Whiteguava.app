'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import { cn } from '@/lib/cn';
import { cue, type ShapeName } from './cue';
import Slot from './Slot';

export type Pick = { slug: string; name: string; short: string; href: string; shape: ShapeName; word: string; tags?: string[] };

/** Oversized list. Pointing at a name makes the ribbon turn into its form. */
export default function ThreadPicker({ id, title, accent, lead, items }: { id: string; title: string; accent?: string; lead?: string; items: Pick[] }) {
  const [on, setOn] = useState(0);
  const cur = items[on];
  return (
    <section {...cue(cur.shape, { w: cur.word })} aria-labelledby={id} className="relative py-[clamp(4.5rem,9vw,8rem)]">
      <div className="shell">
        <SectionHead id={id} title={title} accent={accent} lead={lead} />
        <div className="mt-10 grid items-start gap-6 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <Slot className="mx-auto h-[38svh] w-full max-w-md lg:sticky lg:top-[18svh] lg:order-2 lg:h-[66svh] lg:max-w-none" />
          <ul>
            {items.map((it, i) => (
              <li key={it.slug} className="border-b border-line-2">
                <button type="button" aria-expanded={on === i} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} className={cn('w-full py-4 text-left text-[clamp(1.9rem,4.5vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.05em] transition-[color,transform] duration-500 ease-[var(--ease-out)] lg:py-5', on === i ? 'text-fg lg:translate-x-3' : 'text-fg/50 hover:text-fg')}>
                  {it.name}
                </button>
                <div inert={on !== i} className={cn('grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)]', on === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                  <div className="overflow-hidden lg:pl-3">
                    <p className="max-w-lg text-lg leading-relaxed text-fg-2">{it.short}</p>
                    {it.tags && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {it.tags.map((s) => <li key={s} className="rounded-full bg-white px-4 py-2 text-sm font-medium shadow-[inset_0_0_0_1px_var(--color-line)]">{s}</li>)}
                      </ul>
                    )}
                    <Link href={it.href} aria-label={`Explore ${it.name}`} className="group mb-7 mt-5 inline-flex items-center gap-2 text-lg font-semibold text-red">
                      Explore <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={2.4} />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
