import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import SplitText from '@/components/motion/SplitText';
import { cn } from '@/lib/cn';
import { cue, type ShapeName } from './cue';
import Slot from './Slot';

type Item = { title: string; body: string; href?: string; more?: string };

/** Heading and ribbon stay put while large items scroll by, each darkening as it reaches the middle. */
export default function ThreadList({ id, title, accent, items, shape, word, numbered, flip, children }: { id: string; title: string; accent?: string; items: readonly Item[]; shape: ShapeName; word?: string; numbered?: boolean; flip?: boolean; children?: ReactNode }) {
  return (
    <section id={id} {...cue(shape, { w: word })} aria-labelledby={`${id}-t`} className="relative py-[clamp(4rem,8vw,7rem)]">
      <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div className={cn('lg:sticky lg:top-28 lg:flex lg:h-[calc(100svh-8.5rem)] lg:flex-col', flip && 'lg:order-2')}>
          <Slot className="mx-auto mb-8 h-[36svh] w-full max-w-md lg:mb-6 lg:h-auto lg:max-w-none lg:flex-1" />
          <SplitText id={`${id}-t`} text={title} accent={accent} className="t-h2 max-w-[15ch]" />
          {children && <div className="mt-7">{children}</div>}
        </div>
        <ul className="lg:py-[26svh]">
          {items.map((it, i) => (
            <li key={it.title} className="lit border-t border-line-2 py-8 first:border-t-0 lg:py-14">
              <h3 className="text-[clamp(1.75rem,3.3vw,3.3rem)] font-bold leading-[1.03] tracking-[-0.042em]">
                {numbered && <span className="mr-4 text-red tabular-nums">{i + 1}</span>}
                {it.title}
              </h3>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-fg-2">{it.body}</p>
              {it.href && (
                <Link href={it.href} className="group mt-5 inline-flex items-center gap-2 text-lg font-semibold text-red">
                  {it.more ?? 'See how'} <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={2.4} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
