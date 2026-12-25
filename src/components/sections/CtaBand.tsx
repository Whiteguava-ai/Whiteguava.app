import type { ReactNode } from 'react';
import Button from '@/components/ui/Button';
import { cue } from '@/components/thread/cue';

/** Closing scene: the page floods red and the ribbon turns white. */
export default function CtaBand({ title = 'Tell us what you want to fix first.', lead = 'Book a consultation. We will look at where you are today and recommend a clear next step.', action }: { title?: string; lead?: string; action?: ReactNode }) {
  return (
    <section {...cue('flow', { flood: true, at: { x: 0.62, y: 0.08, size: 1.2 }, atNarrow: { x: 0.4, y: 0.62, size: 0.42 }, rot: [0, 0, 0.62] })} className="on-red relative h-[130svh]">
      <div className="shell sticky top-0 flex h-svh flex-col justify-end pb-24 lg:pb-16">
        <h2 className="max-w-[12ch] text-balance text-[clamp(2.6rem,min(6.6vw,12.5svh),7.6rem)] font-bold leading-[0.95] tracking-[-0.052em]">{title}</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90 lg:mt-8 lg:text-xl">{lead}</p>
        <div className="mt-8">{action ?? <Button href="/book-consultation" variant="white">Book a consultation</Button>}</div>
      </div>
    </section>
  );
}
