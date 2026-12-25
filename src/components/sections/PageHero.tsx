import Link from 'next/link';
import type { ReactNode } from 'react';
import SplitText from '@/components/motion/SplitText';
import Reveal from '@/components/motion/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import Slot from '@/components/thread/Slot';
import { cue, type CueSpec, type ShapeName } from '@/components/thread/cue';
import { breadcrumbSchema, graph } from '@/lib/seo';
import { cn } from '@/lib/cn';

/** Inner-page opening: breadcrumbs (with schema), a very large headline, and the ribbon in this page's own form. */
export default function PageHero({ crumbs, title, accent, lead, children, shape, word, compact, tight, pose }: { crumbs: { name: string; path: string }[]; title: string; accent?: string; lead?: string; children?: ReactNode; shape: ShapeName; word?: string; compact?: boolean; tight?: boolean; pose?: Partial<CueSpec> }) {
  return (
    <section {...cue(shape, { w: word, ...pose })} className="relative overflow-x-clip">
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <div className={cn('shell grid content-end gap-6 pb-12 pt-24 lg:grid-cols-[1.25fr_1fr] lg:content-center lg:items-center lg:gap-10 lg:pb-14 lg:pt-32', tight ? 'lg:min-h-[56svh] lg:pb-10' : compact ? 'lg:min-h-[78svh]' : 'min-h-svh')}>
        <Slot className={cn('mx-auto w-full max-w-[24rem] lg:order-2 lg:h-[min(72svh,38vw)] lg:max-w-none', tight ? 'h-[20svh] lg:h-[min(42svh,30vw)]' : compact ? 'h-[30svh] lg:h-[min(58svh,34vw)]' : 'h-[40svh]')} />
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-fg-2 lg:mb-7">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-red">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex gap-2">
                  <span aria-hidden>/</span>
                  {i < crumbs.length - 1 ? <Link href={c.path} className="hover:text-red">{c.name}</Link> : <span aria-current="page" className="font-medium text-fg">{c.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <SplitText as="h1" text={title} accent={accent} className={cn('text-balance font-bold', tight ? 'max-w-[20ch] text-[clamp(2.2rem,min(4.2vw,7.8svh),4.6rem)] leading-[1] tracking-[-0.046em]' : 'max-w-[15ch] text-[clamp(2.5rem,min(5.7vw,10.6svh),6.4rem)] leading-[0.96] tracking-[-0.052em]')} />
          {lead && <Reveal delay={0.25}><p className="t-lead mt-6 max-w-xl lg:mt-8">{lead}</p></Reveal>}
          {children && <Reveal delay={0.35} className="mt-7 flex flex-wrap gap-3 lg:mt-9">{children}</Reveal>}
        </div>
      </div>
    </section>
  );
}
