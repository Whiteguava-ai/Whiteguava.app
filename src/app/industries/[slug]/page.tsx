import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, getIndustry } from '@/data/industries';
import Sheet from '@/components/thread/Sheet';
import ThreadList from '@/components/thread/ThreadList';
import { INDUSTRY_LOOK } from '@/components/thread/cue';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import CaseStrip from '@/components/sections/CaseStrip';
import Faq from '@/components/sections/Faq';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import Button from '@/components/ui/Button';
import IndustryDash from '@/components/art/IndustryDash';
import { cn } from '@/lib/cn';
import { pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<'/industries/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMetadata({ title: ind.metaTitle, absoluteTitle: true, description: ind.metaDescription, path: `/industries/${ind.slug}`, keywords: ind.keywords });
}

export default async function IndustryPage({ params }: PageProps<'/industries/[slug]'>) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Industries', path: '/industries' },
          { name: ind.name, path: `/industries/${ind.slug}` },
        ]}
        title={ind.headline}
        accent={ind.accent}
        lead={ind.intro}
        shape={INDUSTRY_LOOK[ind.slug].shape}
        word={INDUSTRY_LOOK[ind.slug].word}
      >
        <Button href="/book-consultation">Talk to an expert</Button>
      </PageHero>

      <ThreadList id="challenges" title="What gets in the way." accent="in the way." items={ind.challenges} shape="mind" flip />

      <Sheet>
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHead title={`How we help ${ind.slug === 'bfsi' ? 'BFSI' : ind.slug === 'retail' ? 'retail' : ind.name.toLowerCase()} teams.`} accent="help" lead="One live view of the numbers that matter, and the tools to act on them." />
          <Reveal delay={0.1}><IndustryDash slug={ind.slug} /></Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {ind.solutions.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 0.08}>
                <Link href={s.href} className={cn('group flex h-full min-h-72 flex-col justify-between rounded-[2rem] p-8 md:p-10', i === 0 ? 'fill-red on-red' : i === 3 ? 'fill-dark on-dark' : 'bg-bg-2')}>
                  <h3 className="max-w-[16ch] text-[clamp(1.6rem,2.3vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.03em]">{s.title}</h3>
                  <div className="mt-10 flex items-end justify-between gap-6">
                    <p className="max-w-md text-[1.05rem] leading-relaxed text-fg-2">{s.body}</p>
                    <ArrowRight className="size-6 shrink-0 text-red-soft transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={2.4} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CaseStrip page={`industries/${ind.slug}`} />
      <Faq faqs={ind.faqs} />
      </Sheet>
      <CtaBand title={`Let's plan your ${ind.slug === 'bfsi' ? 'BFSI' : ind.slug === 'retail' ? 'retail' : ind.name.toLowerCase()} roadmap.`} />
    </>
  );
}
