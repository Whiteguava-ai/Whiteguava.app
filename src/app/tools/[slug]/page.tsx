import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLS, TOOLS_UPDATED, getTool, type Tool } from '@/data/tools';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Sheet from '@/components/thread/Sheet';
import GuideBody from '@/components/guides/GuideBody';
import GuideStrip from '@/components/guides/GuideStrip';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import ToolHost from '@/components/tools/ToolHost';
import ToolStrip from '@/components/tools/ToolStrip';
import { faqSchema, graph, pageMetadata, webAppSchema } from '@/lib/seo';
import { guideDate } from '@/data/guides';
import { guidesForTool } from '@/data/links';

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<'/tools/[slug]'>): Promise<Metadata> {
  const t = getTool((await params).slug);
  if (!t) return {};
  return pageMetadata({ title: t.metaTitle, absoluteTitle: true, description: t.metaDescription, path: `/tools/${t.slug}`, global: true });
}

export default async function ToolPage({ params }: PageProps<'/tools/[slug]'>) {
  const t = getTool((await params).slug);
  if (!t) notFound();
  const path = `/tools/${t.slug}`;
  const related = t.related.map(getTool).filter((x): x is Tool => Boolean(x));
  return (
    <>
      <JsonLd data={graph(webAppSchema({ name: t.name, description: t.metaDescription, path }), faqSchema(t.faqs))} />
      <PageHero tight crumbs={[{ name: 'Free tools', path: '/tools' }, { name: t.menu, path }]} title={t.name} accent={t.accent} lead={t.lead} shape={t.shape} word={t.word} />
      <Sheet className="overflow-visible">
        <div className="shell pb-6 pt-6 md:pt-10"><ToolHost slug={t.slug} /></div>
        <div className="shell grid gap-14 py-14 md:py-20 lg:grid-cols-[minmax(0,46rem)_1fr] lg:justify-between lg:gap-20">
          <div className="min-w-0">
            <GuideBody body={t.body} />
            <h2 id="faqs" className="mb-7 mt-16 scroll-mt-32 text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">Common questions</h2>
            <Accordion items={t.faqs} />
            {t.sources && (
              <div className="mt-14 border-t border-line pt-8">
                <h2 className="font-bold">Sources</h2>
                <ul className="mt-4 space-y-2 text-fg-2">
                  {t.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" className="underline decoration-line-2 underline-offset-4 hover:text-red">{s.name}</a></li>)}
                </ul>
              </div>
            )}
            <p className="mt-10 text-fg-2">Made by the WhiteGuava team. Updated <time dateTime={t.updated ?? TOOLS_UPDATED}>{guideDate(t.updated ?? TOOLS_UPDATED)}</time>.</p>
          </div>
          <aside className="lg:w-72">
            <div className="rounded-[2rem] bg-bg-2 p-7 lg:sticky lg:top-32">
              <p className="text-xl font-bold leading-snug tracking-[-0.02em]">{t.help.title}</p>
              <p className="mt-3 text-fg-2">Our engineers can do it with you, in India or remotely.</p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <Button href="/book-consultation" className="h-12 px-5 text-[0.95rem]">Talk to an expert</Button>
                <Button href={t.help.href} variant="ghost" className="h-12 px-5 text-[0.95rem]">{t.help.name}</Button>
              </div>
            </div>
          </aside>
        </div>
        <ToolStrip tools={related} title="Use these next" />
        <div className="border-t border-line"><GuideStrip guides={guidesForTool(t.slug)} title="Read the full guide" /></div>
      </Sheet>
      <CtaBand title="Found something to fix?" lead="Send us what you saw. We will explain it in plain words and tell you what we would do." />
    </>
  );
}
