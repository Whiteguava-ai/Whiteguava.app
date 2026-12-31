import type { Metadata } from 'next';
import Sheet from '@/components/thread/Sheet';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import { FocusLinks } from '@/components/sections/FocusPage';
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
  description: 'WhiteGuava AI Labs LLP is a cloud, data and AI company in Bengaluru. See what we do, our registration number, office address, phone and Microsoft status.',
  path: '/about',
});

export default function AboutPage() {
  const a = LEGAL_ENTITY.address;
  const facts = [
    { k: 'Founded', v: '2026, Bengaluru' },
    { k: 'Legal entity', v: LEGAL_ENTITY.name },
    { k: 'LLPIN', v: LEGAL_ENTITY.llpin },
    ...(LEGAL_ENTITY.gstin ? [{ k: 'GSTIN', v: LEGAL_ENTITY.gstin }] : []),
    { k: 'Office', v: `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}, ${a.country}` },
    { k: 'Phone', v: LEGAL_ENTITY.phones[0].display },
    { k: 'What we do', v: 'Microsoft 365, cloud, data, security, AI and WhatsApp automation, custom ERP and CRM' },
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
      <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="more">
        <h2 id="more" className="t-h2">See for yourself</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-2">We are a young company, registered in December 2026. We would rather show you real work than a wall of logos. Each case study says what is finished and what is still being built.</p>
        <FocusLinks items={[{ slug: 'case-studies', name: 'Case studies', href: '/case-studies' }, { slug: 'how-we-work', name: 'How we work', href: '/how-we-work' }, { slug: 'faq', name: 'Common questions', href: '/faq' }]} />
      </section>
      <Platforms />
      </Sheet>
      <CtaBand />
    </>
  );
}
