import { cue } from '@/components/thread/cue';
import Sheet from '@/components/thread/Sheet';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GUIDES, getGuide, guideDate, readingMinutes, type Guide } from '@/data/guides';
import GuideBody, { headingId, headings } from '@/components/guides/GuideBody';
import GuideStrip from '@/components/guides/GuideStrip';
import ToolStrip from '@/components/tools/ToolStrip';
import { toolsForGuide } from '@/data/links';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';
import CtaBand from '@/components/sections/CtaBand';
import JsonLd from '@/components/seo/JsonLd';
import { articleSchema, breadcrumbSchema, faqSchema, graph, pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return pageMetadata({ title: g.metaTitle, absoluteTitle: true, description: g.metaDescription, path: `/blog/${g.slug}`, type: 'article', publishedTime: g.published, modifiedTime: g.updated, keywords: g.tags });
}

export default async function GuidePage({ params }: PageProps<'/blog/[slug]'>) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const path = `/blog/${g.slug}`;
  const crumbs = [{ name: 'Guides', path: '/blog' }, { name: g.title, path }];
  const tools = toolsForGuide(g.slug);
  const related = g.related.map(getGuide).filter((x): x is Guide => Boolean(x));

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), articleSchema({ title: g.title, description: g.metaDescription, path, publishedAt: g.published, updatedAt: g.updated, tags: g.tags }), faqSchema(g.faqs))} />
      <article>
        <header {...cue('flow', { at: { x: 0.72, y: 0.3, size: 0.9 }, atNarrow: { x: 0.45, y: 0.72, size: 0.3 }, rot: [0, 0, 0.55] })} className="relative">
          <div className="shell pb-14 pt-[34svh] lg:pb-24 lg:pt-52">
            <nav aria-label="Breadcrumb" className="mb-7 text-sm text-fg-2">
              <Link href="/" className="hover:text-red">Home</Link> / <Link href="/blog" className="hover:text-red">Guides</Link>
            </nav>
            <h1 className="max-w-[15ch] text-balance text-[clamp(2.4rem,min(5.4vw,10svh),6rem)] font-bold leading-[0.97] tracking-[-0.05em]">{g.title}</h1>
            <p className="mt-7 text-fg-2">
              By the WhiteGuava team. Updated <time dateTime={g.updated}>{guideDate(g.updated)}</time>. {readingMinutes(g)} min read.
            </p>
          </div>
        </header>

        <Sheet className="overflow-visible rounded-b-none md:rounded-b-none">
        <div className="shell grid gap-14 py-14 md:py-20 lg:grid-cols-[minmax(0,46rem)_1fr] lg:justify-between lg:gap-20">
          <div className="min-w-0">
            <p className="mb-9 rounded-[2rem] border-l-[6px] border-red bg-bg-2 px-7 py-7 text-[1.15rem] font-medium leading-[1.65] md:px-9">{g.answer}</p>
            <GuideBody body={g.body} />
            <h2 id="faqs" className="mb-7 mt-16 scroll-mt-32 text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">Common questions</h2>
            <Accordion items={g.faqs} />
            {g.sources && (
              <div className="mt-14 border-t border-line pt-8">
                <h2 className="font-bold">Sources</h2>
                <ul className="mt-4 space-y-2 text-fg-2">
                  {g.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" className="underline decoration-line-2 underline-offset-4 hover:text-red">{s.name}</a></li>)}
                </ul>
              </div>
            )}
          </div>
          <aside className="hidden w-72 lg:block">
            <div className="sticky top-32">
              <p className="font-bold">On this page</p>
              <ul className="mt-4 space-y-3 border-l border-line pl-5 text-[0.95rem] text-fg-2">
                {headings(g.body).map((h) => <li key={h}><a href={`#${headingId(h)}`} className="hover:text-red">{h}</a></li>)}
              </ul>
              <div className="mt-9"><Button href={g.service.href} variant="ghost" className="h-12 px-5 text-[0.95rem]">{g.service.name}</Button></div>
            </div>
          </aside>
        </div>
        {tools.length > 0 && <div className="border-t border-line"><ToolStrip tools={tools} title="Free tools for this job" /></div>}
        <div className="border-t border-line"><GuideStrip guides={related} title="Read next" /></div>
        </Sheet>
      </article>
      <CtaBand title="Want this worked out for your company?" lead="Tell us your team size and what you use today. We will come back with a clear recommendation." />
    </>
  );
}
