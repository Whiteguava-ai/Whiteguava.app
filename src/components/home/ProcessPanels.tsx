'use client';

import { useState } from 'react';
import { PROCESS } from '@/data/company';
import SectionHead from '@/components/ui/SectionHead';
import { cn } from '@/lib/cn';

/** Seven delivery steps as expanding panels: columns on desktop, stacked rows on mobile. */
export default function ProcessPanels() {
  const [on, setOn] = useState(0);
  return (
    <section className="section" aria-labelledby="process">
      <div className="shell">
        <SectionHead id="process" center title="How a project runs with us." accent="runs" lead="Seven steps, one team, and something useful at the end of each." />
        <ol className="mt-14 flex flex-col gap-2.5 lg:h-[27rem] lg:flex-row">
          {PROCESS.map((p, i) => {
            const act = on === i;
            return (
              <li key={p.title} className={cn('relative overflow-hidden rounded-[1.75rem] transition-[flex-grow,background-color] duration-700 ease-[var(--ease-out)] lg:min-w-0 lg:basis-0', act ? 'fill-red on-red lg:grow-[5.5]' : 'bg-bg-2 lg:grow')}>
                <button type="button" aria-expanded={act} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} className="flex w-full items-center gap-4 p-6 text-left lg:absolute lg:inset-0 lg:flex-col lg:items-start lg:justify-between lg:p-7">
                  <span className={cn('text-xl font-bold tabular-nums lg:text-2xl', !act && 'text-red')}>{i + 1}</span>
                  <span className={cn('text-xl font-bold tracking-[-0.02em] transition-opacity duration-300 lg:rotate-180 lg:text-2xl lg:[writing-mode:vertical-rl]', act && 'lg:opacity-0')}>{p.title}</span>
                </button>
                <div className={cn('pointer-events-none grid transition-[grid-template-rows,opacity] duration-500 lg:absolute lg:bottom-0 lg:left-0 lg:block lg:w-[min(34rem,38vw)] lg:p-8 xl:p-9', act ? 'grid-rows-[1fr] opacity-100 lg:delay-200' : 'grid-rows-[0fr] opacity-0')} aria-hidden={!act}>
                  <div className="overflow-hidden">
                    <p className="hidden text-[4rem] font-bold leading-none tracking-[-0.045em] lg:block" aria-hidden>{p.title}</p>
                    <p className="px-6 pb-7 text-lg leading-relaxed text-white/90 lg:mt-5 lg:max-w-md lg:p-0">{p.body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
