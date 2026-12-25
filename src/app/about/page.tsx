import type { Metadata } from 'next';
import Sheet from '@/components/thread/Sheet';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Platforms from '@/components/sections/Platforms';
import WhyUs from '@/components/home/WhyUs';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import Button from '@/components/ui/Button';
import { LEGAL_ENTITY, microsoftPartnerLine } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About WhiteGuava: Cloud, Data and AI Company in Bengaluru',
  absoluteTitle: true,
  description: 'WhiteGuava is a Bengaluru-based cloud, data and AI services company helping Indian businesses modernise on Microsoft and AWS with one accountable team.',
  path: '/about',
});

export default function AboutPage() {
  const a = LEGAL_ENTITY.address;
  const facts = [
    { k: 'Founded', v: '2026, Bengaluru' },
    { k: 'Legal entity', v: LEGAL_ENTITY.name },
    { k: 'LLPIN', v: LEGAL_ENTITY.llpin },
    { k: 'Office', v: `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}, ${a.country}` },
    { k: 'Microsoft', v: microsoftPartnerLine() },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ name: 'About', path: '/about' }]}
        title="Technology that makes business simpler."
        accent="simpler."
        lead="We are a cloud, data and AI services company in Bengaluru, for Indian businesses that want enterprise-grade technology without enterprise-grade complexity."
        shape="infinity"
        word="simple"
      >
        <Button href="/book-consultation">Work with us</Button>
        <Button href="/careers" variant="ghost">Join the team</Button>
      </PageHero>
      <WhyUs link={false} />
      <Sheet>
      <section className="section">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHead title="Registered, local and accountable." accent="accountable." />
          <dl>
            {facts.map((f) => (
              <Reveal key={f.k} className="grid gap-1 border-t border-line-2 py-6 sm:grid-cols-[10rem_1fr]">
                <dt className="text-fg-2">{f.k}</dt>
                <dd className="text-lg font-semibold">{f.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      <Platforms />
      </Sheet>
      <CtaBand />
    </>
  );
}
