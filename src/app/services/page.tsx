import type { Metadata } from 'next';
import { FOCUS } from '@/data/focus';
import { FocusLinks } from '@/components/sections/FocusPage';
import { SERVICES } from '@/data/services';
import Sheet from '@/components/thread/Sheet';
import ThreadPicker from '@/components/thread/ThreadPicker';
import { SERVICE_LOOK } from '@/components/thread/cue';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Platforms from '@/components/sections/Platforms';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { graph, itemListSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Microsoft, Cloud, IT and AI Services in Bangalore',
  description: 'Microsoft 365, Copilot, Azure, AWS, Microsoft Fabric, Power BI, security and managed support for Indian businesses, from one team in Bengaluru.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(itemListSchema('WhiteGuava services', [...SERVICES, ...FOCUS].map((s) => ({ name: s.name, path: `/services/${s.slug}` }))))} />
      <PageHero
        shape="flow"
        pose={{ at: { x: 0.62, y: -0.02, size: 1.08 }, atNarrow: { x: 0.35, y: 0.6, size: 0.36 }, rot: [0, 0, 0.6] }}
        crumbs={[{ name: 'Services', path: '/services' }]}
        title="Cloud, data, AI and security services."
        accent="services."
        lead="Six service lines cover the modern enterprise end to end: the workplace, the cloud, the data, the security, the everyday support and the licences that pay for it all."
      >
        <Button href="/book-consultation">Talk to an expert</Button>
      </PageHero>
      <ThreadPicker
        id="service-lines"
        title="Six service lines. One team behind them."
        accent="One team"
        items={SERVICES.map((s) => ({ slug: s.slug, name: s.name, short: s.summary, href: `/services/${s.slug}`, tags: s.platforms.slice(0, 5), ...SERVICE_LOOK[s.slug] }))}
      />
      <Sheet>
        <nav aria-label="All services" className="shell pt-[clamp(4rem,8vw,7rem)]">
          <h2 className="t-h2 max-w-[16ch]">Looking for something specific?</h2>
          {SERVICES.map((s) => {
            const items = FOCUS.filter((f) => f.parent === s.slug);
            return items.length > 0 && (
              <section key={s.slug} className="mt-12" aria-labelledby={`list-${s.slug}`}>
                <h3 id={`list-${s.slug}`} className="t-h3">{s.name}</h3>
                <FocusLinks items={items} />
              </section>
            );
          })}
        </nav>
        <Platforms />
      </Sheet>
      <CtaBand />
    </>
  );
}
