import type { Metadata } from 'next';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import PageHero from '@/components/sections/PageHero';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import LinkCards from '@/components/ui/LinkCards';
import { CASE_STUDIES } from '@/data/case-studies';
import { graph, itemListSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Case Studies: Portals, AI and Campus Systems',
  description: 'Work by WhiteGuava in Bengaluru, with its real state: the HOSPEX exhibitor portal, our own product Guava Kite, and a QR mess access design for a university.',
  path: '/case-studies',
});

const FAQS = [
  { q: 'Are these finished client projects?', a: 'Not all of them. HOSPEX is a client project, Guava Kite is our own product in beta, and the mess access system is a proposal with a clickable demo. Each page says where it stands.' },
  { q: 'Why are there no result figures yet?', a: 'We publish a figure only after the system is in use and the client agrees. Until then we describe the problem and what we are building.' },
  { q: 'Can we see a system like this working?', a: 'Yes. Book a consultation and tell us what you want to see. We will show you what we can without sharing another client’s private data.' },
];

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={graph(itemListSchema('WhiteGuava case studies', CASE_STUDIES.map((c) => ({ name: c.name, path: c.path }))))} />
      <PageHero compact shape="arches" word="work" title="Our work, and where it stands." accent="where it stands." lead="One client project, one product of our own and one design study. Each page says what is finished and what is not." crumbs={[{ name: 'Case studies', path: '/case-studies' }]} />
      <Sheet>
        <section className="shell section" aria-label="Case studies">
          <LinkCards as="h2" items={CASE_STUDIES.map((c) => ({ href: c.path, label: c.kind, name: c.name, body: c.short, status: c.facts.find(([k]) => k === 'Status')![1] }))} />
        </section>
        <Faq faqs={FAQS} />
      </Sheet>
      <CtaBand />
    </>
  );
}
