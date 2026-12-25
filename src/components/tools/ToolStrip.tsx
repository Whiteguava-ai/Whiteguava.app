import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Tool } from '@/data/tools';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/motion/Reveal';

export default function ToolStrip({ tools, title, accent, lead }: { tools: Tool[]; title: string; accent?: string; lead?: string }) {
  return (
    <section className="section" aria-labelledby="tool-strip">
      <div className="shell">
        <SectionHead id="tool-strip" title={title} accent={accent} lead={lead} />
        <ul className="mt-10 border-t border-line-2 lg:mt-12">
          {tools.map((t, i) => (
            <Reveal as="li" key={t.slug} delay={(i % 4) * 0.05} className="border-b border-line-2">
              <Link href={`/tools/${t.slug}`} className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-red lg:py-7">
                <span className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-8">
                  <span className="text-[clamp(1.4rem,2.5vw,2.3rem)] font-bold leading-tight tracking-[-0.038em] transition-transform duration-500 ease-[var(--ease-out)] lg:group-hover:translate-x-3">{t.menu}</span>
                  <span className="text-fg-2 transition-transform duration-500 ease-[var(--ease-out)] lg:group-hover:translate-x-3">{t.note}</span>
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-bg-2 text-red transition-colors duration-500 group-hover:bg-red group-hover:text-white"><ArrowUpRight className="size-5" /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
