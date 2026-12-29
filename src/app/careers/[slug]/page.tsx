import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Path } from '@/components/careers/PathSteps';
import Apply from '@/components/careers/Apply';
import Reveal from '@/components/motion/Reveal';
import PageHero from '@/components/sections/PageHero';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import { getRole, isIntern, ROLE_PLACE, ROLES, seatsLabel } from '@/data/roles';
import { graph, jobSchema, pageMetadata } from '@/lib/seo';
import { CAREERS_EMAIL } from '@/lib/site';

export function generateStaticParams() {
  return ROLES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<'/careers/[slug]'>): Promise<Metadata> {
  const r = getRole((await params).slug);
  if (!r) return {};
  return pageMetadata({ title: r.metaTitle, absoluteTitle: true, description: r.metaDescription, path: `/careers/${r.slug}` });
}

function Points({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="t-h3">{title}</h2>
      <ul className="mt-7 space-y-4">
        {items.map((x) => (
          <li key={x} className="grid grid-cols-[1.75rem_1fr] gap-4 text-lg leading-relaxed text-fg-2">
            <span className="mt-0.5 grid size-7 place-items-center rounded-full bg-red text-white"><Check aria-hidden className="size-4" strokeWidth={3} /></span>{x}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function RolePage({ params }: PageProps<'/careers/[slug]'>) {
  const r = getRole((await params).slug);
  if (!r) notFound();
  const intern = isIntern(r);
  const facts = [['Team', r.team], ['Type', r.seats ? `${r.typeLabel}, ${seatsLabel(r.seats)}` : r.typeLabel], ['Place', ROLE_PLACE], ['Pay', r.pay]];
  return (
    <>
      <JsonLd data={graph(jobSchema(r))} />
      <PageHero compact shape={r.shape} word={r.word} crumbs={[{ name: 'Careers', path: '/careers' }, { name: r.title, path: `/careers/${r.slug}` }]} title={r.title} accent={r.accent} lead={r.short}>
        <a href="#apply" className="inline-flex h-14 items-center rounded-full bg-red px-8 font-semibold text-white transition-colors hover:bg-red-2">Apply for this {intern ? 'internship' : 'job'}</a>
      </PageHero>
      <Sheet>
        <div className="shell py-14 md:py-24">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-7 border-b border-line-2 pb-12 lg:grid-cols-4">
            {facts.map(([k, v]) => <div key={k}><dt className="text-fg-3">{k}</dt><dd className="mt-1 text-xl font-bold tracking-[-0.02em]">{v}</dd></div>)}
          </dl>
          <p className="mt-14 max-w-[26ch] text-[clamp(1.6rem,3vw,2.9rem)] font-bold leading-[1.14] tracking-[-0.035em] sm:max-w-[34ch]">{r.intro}</p>
          <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-2 lg:gap-20">
            <Points title="What you will do" items={r.work} />
            <Points title="What you bring" items={r.need} />
          </div>
          <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="t-h3">Tools you will use</h2>
              <dl className="mt-7 space-y-6">
                {r.tools.map((t) => (
                  <div key={t.group}>
                    <dt className="font-semibold text-fg-2">{t.group}</dt>
                    <dd><ul className="mt-3 flex flex-wrap gap-2">{t.items.map((x) => <li key={x} className="rounded-full bg-bg-2 px-5 py-2.5 font-medium">{x}</li>)}</ul></dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="t-h3">Nice to have</h2>
              <p className="mt-4 text-fg-2">None of these are required. Apply even if you have none of them.</p>
              <ul className="mt-6 divide-y divide-line border-y border-line text-lg">{r.plus.map((x) => <li key={x} className="py-4 font-medium">{x}</li>)}</ul>
            </div>
          </div>
          {intern && (
            <>
              <h2 className="t-h3 mb-9 mt-20 lg:mt-28">Pay, and what comes after</h2>
              <Path />
            </>
          )}
          <h2 className="t-h3 mt-20 lg:mt-28">Your first three months</h2>
          <ol className="mt-9 grid gap-8 md:grid-cols-3">
            {r.start.map((s, i) => <Reveal as="li" key={s.when} delay={i * 0.07} className="border-t-2 border-red pt-6"><p className="text-[1.35rem] font-bold tracking-[-0.02em]">{s.when}</p><p className="mt-2.5 leading-relaxed text-fg-2">{s.what}</p></Reveal>)}
          </ol>
          <p className="mt-14 text-fg-2">Questions before you apply? Write to <a href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Question about ${r.title}`)}`} className="font-semibold text-red hover:underline">{CAREERS_EMAIL}</a>.</p>
        </div>
      </Sheet>
      <Apply role={{ slug: r.slug, title: r.title, shape: r.shape, ask: r.ask }} />
    </>
  );
}
