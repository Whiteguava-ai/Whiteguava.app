import type { Metadata } from 'next';
import { GUIDES, TOPICS } from '@/data/guides';
import Sheet from '@/components/thread/Sheet';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import GuideCard from '@/components/guides/GuideCard';
import JsonLd from '@/components/seo/JsonLd';
import { graph, itemListSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Microsoft 365, Cloud and AI Guides for India',
  description: 'Plain-English guides with rupee prices and calculators: Microsoft 365 plans, Copilot, Power BI, Microsoft Fabric, Azure, AWS, DPDP and AI agents.',
  path: '/blog',
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={graph(itemListSchema('WhiteGuava guides', GUIDES.map((g) => ({ name: g.title, path: `/blog/${g.slug}` }))))} />
      <PageHero shape="book" word="learn" crumbs={[{ name: 'Guides', path: '/blog' }]} title="Straight answers, with prices in rupees." accent="prices in rupees." lead="Guides for people choosing Microsoft 365, cloud, data and AI for an Indian business. We show our sources and the date we checked them." />
      <Sheet>
      <div className="shell section space-y-20">
        {TOPICS.map((t) => (
          <section key={t} aria-labelledby={`t-${t.replaceAll(' ', '-')}`}>
            <h2 id={`t-${t.replaceAll(' ', '-')}`} className="t-h2">{t}</h2>
            <ul className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {GUIDES.filter((g) => g.topic === t).map((g) => <li key={g.slug}><GuideCard g={g} /></li>)}
            </ul>
          </section>
        ))}
      </div>
      </Sheet>
      <CtaBand />
    </>
  );
}
