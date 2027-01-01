import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import PlainTable from '@/components/sections/PlainTable';
import PageHero from '@/components/sections/PageHero';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import Statement from '@/components/thread/Statement';
import ThreadList from '@/components/thread/ThreadList';
import Button from '@/components/ui/Button';
import { CASE_STUDIES, getCaseStudy } from '@/data/case-studies';
import { getFocus, type Focus } from '@/data/focus';
import { FocusLinks } from '@/components/sections/FocusPage';
import { caseStudySchema, graph, pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.path.split('/').pop()! }));
}

export async function generateMetadata({ params }: PageProps<'/case-studies/[slug]'>): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  return c ? pageMetadata({ title: c.metaTitle, absoluteTitle: true, description: c.metaDescription, path: c.path }) : {};
}

export default async function CaseStudyPage({ params }: PageProps<'/case-studies/[slug]'>) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  return (
    <>
      <JsonLd data={graph(caseStudySchema({ title: c.metaTitle, description: c.metaDescription, path: c.path, publishedAt: c.published, about: c.about }))} />
      <PageHero shape={c.shape} word={c.word} title={c.title} accent={c.accent} lead={c.lead} crumbs={[{ name: 'Case studies', path: '/case-studies' }, { name: c.name, path: c.path }]}>
        <Button href="/book-consultation">Plan something similar</Button>
      </PageHero>
      <Statement text={c.statement} />
      <ThreadList id="problems" title={c.example ? 'What usually goes wrong.' : 'What had to change.'} accent={c.example ? 'goes wrong.' : 'to change.'} items={c.problems} shape="apart" />
      <Sheet>
        <section className="section" aria-labelledby="facts">
          <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <h2 id="facts" className="t-h2 max-w-[12ch]">{c.example ? 'About this example' : 'The project today'}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">{c.today}</p>
            </div>
            <dl className="self-center rounded-[2.5rem] bg-bg-2 p-7 md:p-10">
              {c.facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-5 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-5">
                  <dt className="text-fg-2">{k}</dt>
                  <dd className="text-lg font-semibold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="who">
          <h2 id="who" className="t-h2">{c.tableTitle}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-2">{c.tableLead}</p>
          <div className="mt-10 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="who">
            <table className="w-full border-collapse text-left text-[0.95rem] leading-snug md:text-lg">
              <thead>
                <tr className="border-b-2 border-red">
                  {c.tableHead.map((h) => <th key={h} scope="col" className="py-4 pr-3 align-top md:pr-6 font-bold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {c.table.map(([step, sees, decides]) => (
                  <tr key={step} className="border-b border-line">
                    <th scope="row" className="py-4 pr-3 align-top md:pr-6 font-semibold">{step}</th>
                    <td className="py-4 pr-3 align-top md:pr-6 text-fg-2">{sees}</td>
                    <td className="py-4 align-top text-fg-2">{decides}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        {c.plan && <PlainTable {...c.plan} fit />}
      </Sheet>
      <ThreadList id="choices" title={c.choicesTitle} accent={c.choicesAccent} items={c.choices} shape="gears" flip />
      <Sheet>
        <Faq faqs={c.faqs.map((f) => ({ ...f }))} />
        <nav aria-label="Services used" className="shell pb-[clamp(4rem,7vw,7rem)]">
          <h2 className="t-h3">Services behind this work</h2>
          <FocusLinks items={c.services.map(getFocus).filter((x): x is Focus => Boolean(x)).slice(0, 6)} />
        </nav>
      </Sheet>
      <CtaBand title={c.cta} lead="Tell us how it works today. You will see a first plan in seconds, then talk it through with our team." />
    </>
  );
}
