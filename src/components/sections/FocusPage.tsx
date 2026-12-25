import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import GuideStrip from '@/components/guides/GuideStrip';
import Reveal from '@/components/motion/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import ThreadList from '@/components/thread/ThreadList';
import Button from '@/components/ui/Button';
import { getFocus, type Focus } from '@/data/focus';
import { guidesFor } from '@/data/guides';
import { getService } from '@/data/services';
import { graph, serviceSchema } from '@/lib/seo';
import CtaBand from './CtaBand';
import Faq from './Faq';
import PageHero from './PageHero';

/** A page for one service people search for by name, such as Power BI consulting. */
export default function FocusPage({ f }: { f: Focus }) {
  const parent = getService(f.parent)!;
  const path = `/services/${f.slug}`;
  const own = guidesFor(path);
  const guides = [...own, ...guidesFor(`/services/${f.parent}`).filter((g) => !own.includes(g))].slice(0, 3);
  return (
    <>
      <JsonLd data={graph(serviceSchema({ name: f.name, description: f.metaDescription, path, serviceType: f.name }))} />
      <PageHero shape={f.shape} word={f.word} title={f.title} accent={f.accent} lead={f.lead} crumbs={[{ name: 'Services', path: '/services' }, { name: parent.name, path: `/services/${parent.slug}` }, { name: f.name, path }]}>
        <Button href={`/book-consultation?service=${f.parent}`}>Get a first plan</Button>
      </PageHero>
      <ThreadList id="covers" title={`${f.name}: what we do.`} accent="what we do." items={f.covers} shape={f.shape} />
      <Sheet>
        <section className="section" aria-labelledby="advice">
          <div className="shell grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div>
              <h2 id="advice" className="t-h2 max-w-[15ch]">{f.advice.title}</h2>
              {f.advice.body.map((p) => <p key={p} className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">{p}</p>)}
            </div>
            <ul className="self-center rounded-[2.5rem] bg-bg-2 p-7 md:p-10">
              {f.advice.points.map((p) => (
                <li key={p} className="grid grid-cols-[0.75rem_1fr] gap-5 border-b border-line py-5 text-lg font-semibold leading-snug first:pt-0 last:border-0 last:pb-0">
                  <span aria-hidden className="mt-1.5 size-3 rounded-full bg-red" />{p}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="steps">
          <h2 id="steps" className="t-h2">How it runs</h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {f.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="border-t-2 border-red pt-6">
                <h3 className="text-[1.4rem] font-bold leading-tight tracking-[-0.025em]"><span className="mr-2 text-red">{i + 1}</span>{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-fg-2">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>
        <Faq faqs={f.faqs} />
        <div className="-mt-16"><GuideStrip guides={guides} title="Guides and prices" /></div>
        <nav aria-label="Related services" className="shell pb-[clamp(4rem,7vw,7rem)]">
          <h2 className="t-h3">Often needed together</h2>
          <FocusLinks items={f.related.map(getFocus).filter((x): x is Focus => Boolean(x))} />
        </nav>
      </Sheet>
      <CtaBand title={`Let's talk about ${/^(AI|AWS|Azure|DevOps|Office|Power|SharePoint)/.test(f.name) ? f.name : f.name.toLowerCase()}.`} lead="Tell us what you have today. You will see a first plan in seconds, then talk it through with our team." />
    </>
  );
}

export function FocusLinks({ items }: { items: Focus[] }) {
  return (
    <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x) => (
        <li key={x.slug}>
          <Link href={`/services/${x.slug}`} className="group flex h-full items-center justify-between gap-4 rounded-3xl bg-bg-2 p-6 transition-colors duration-300 hover:bg-red hover:text-white">
            <span className="text-lg font-semibold leading-snug">{x.name}</span>
            <ArrowRight className="size-5 shrink-0 text-red transition-all duration-500 group-hover:translate-x-1 group-hover:text-white" strokeWidth={2.4} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
