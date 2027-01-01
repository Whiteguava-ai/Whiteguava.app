import type { Metadata } from 'next';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import PageHero from '@/components/sections/PageHero';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import LinkCards from '@/components/ui/LinkCards';
import { CASE_STUDIES, caseStatus } from '@/data/case-studies';
import { graph, itemListSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Case Studies and Example Projects',
  description: 'Work by WhiteGuava in Bengaluru with its real state, from the HOSPEX exhibitor portal to our own software, plus example plans for Microsoft and AI projects.',
  path: '/case-studies',
});

const FAQS = [
  { q: 'Are these finished client projects?', a: 'Not all of them. HOSPEX is a client project. The others under Our work are systems we built for ourselves or a proposal. The example projects are plans, not past clients. Each page says which it is.' },
  { q: 'Why are there no result figures yet?', a: 'We publish a figure only after the system is in use and the client agrees. Until then we describe the problem and what we are building.' },
  { q: 'Can we see a system like this working?', a: 'Yes. Book a consultation and tell us what you want to see. We will show you what we can without sharing another client’s private data.' },
];

const card = (c: (typeof CASE_STUDIES)[number]) => ({ href: c.path, label: c.kind, name: c.name, body: c.short, status: caseStatus(c) });

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={graph(itemListSchema('WhiteGuava case studies', CASE_STUDIES.map((c) => ({ name: c.name, path: c.path }))))} />
      <PageHero compact shape="arches" word="work" title="Our work, and where it stands." accent="where it stands." lead="First our real work, with its true state. Then example projects that show how we would plan a job like yours." crumbs={[{ name: 'Case studies', path: '/case-studies' }]} />
      <Sheet>
        <section className="shell section" aria-label="Case studies">
          <h2 className="t-h2 mb-10">Our work</h2>
          <LinkCards items={CASE_STUDIES.filter((c) => !c.example).map(card)} />
        </section>
        <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="examples">
          <h2 id="examples" className="t-h2">Example projects</h2>
          <p className="mb-10 mt-6 max-w-2xl text-lg leading-relaxed text-fg-2">These show how we would do it. They are not past clients. The company sizes and amounts are assumptions, so you can compare them with your own.</p>
          <LinkCards items={CASE_STUDIES.filter((c) => c.example).map(card)} />
        </section>
        <Faq faqs={FAQS} />
      </Sheet>
      <CtaBand />
    </>
  );
}
