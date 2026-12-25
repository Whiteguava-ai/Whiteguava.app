'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={it.q} className={cn('rounded-3xl transition-colors duration-500', on ? 'bg-bg-2' : 'shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-bg-2')}>
            <h3>
              <button type="button" id={`${uid}-b${i}`} aria-expanded={on} aria-controls={`${uid}-p${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left text-lg font-semibold tracking-[-0.015em] md:px-8 md:text-xl">
                {it.q}
                <Plus className={cn('size-5 shrink-0 text-red transition-transform duration-500', on && 'rotate-45')} strokeWidth={2.4} />
              </button>
            </h3>
            <div id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-b${i}`} inert={!on} className={cn('grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)]', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
              <div className="overflow-hidden">
                <p className="max-w-3xl px-6 pb-7 text-[1.05rem] leading-relaxed text-fg-2 md:px-8">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
