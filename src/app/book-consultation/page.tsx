import type { Metadata } from 'next';
import { CONSULT_STEPS } from '@/data/company';
import Sheet from '@/components/thread/Sheet';
import Brief from '@/components/brief/Brief';
import JsonLd from '@/components/seo/JsonLd';
import Reveal from '@/components/motion/Reveal';
import { breadcrumbSchema, graph, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Book a Free Cloud, Data and AI Consultation',
  description: 'Say what you need in your own words and see a first plan in seconds. Then book a free call with our Microsoft 365, Azure, AWS, data and AI team.',
  path: '/book-consultation',
});

export default function ConsultationPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: 'Book a consultation', path: '/book-consultation' }]))} />
      <Brief kind="project" />
      <Sheet className="rounded-b-none md:rounded-b-none">
        <section className="section" aria-labelledby="next">
          <div className="shell">
            <h2 id="next" className="t-h2 max-w-[14ch]">What happens after you send it</h2>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
              {CONSULT_STEPS.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.06} className="border-t-2 border-red pt-6">
                  <p className="text-[1.3rem] font-bold leading-tight tracking-[-0.02em]">{s.title}</p>
                  <p className="mt-2.5 leading-relaxed text-fg-2">{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </Sheet>
    </>
  );
}
