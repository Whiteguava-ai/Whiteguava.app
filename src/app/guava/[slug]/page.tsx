import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Reveal from '@/components/motion/Reveal';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import PageHero from '@/components/sections/PageHero';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import ThreadList from '@/components/thread/ThreadList';
import Button from '@/components/ui/Button';
import LinkCards from '@/components/ui/LinkCards';
import { PRODUCTS, getProduct, productPath } from '@/data/products';
import { graph, pageMetadata, productSchema } from '@/lib/seo';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/guava/[slug]'>): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? pageMetadata({ title: p.metaTitle, absoluteTitle: true, description: p.metaDescription, path: productPath(p.slug) }) : {};
}

export default async function ProductPage({ params }: PageProps<'/guava/[slug]'>) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const path = productPath(p.slug);
  // The next three in the same group, going round, so every product is linked from others.
  const group = PRODUCTS.filter((x) => x.group === p.group);
  const at = group.indexOf(p);
  const others = [...group.slice(at + 1), ...group.slice(0, at)].slice(0, 3);
  const facts = [
    ['Status', p.status],
    ['For', p.who],
    ...(p.steps ? [['Runs on', 'Your own Azure, AWS or Google Cloud account'], ['Licence', 'No fee for each user']] : []),
  ];
  return (
    <>
      <JsonLd data={graph(productSchema({ name: p.name, description: p.metaDescription, path, category: p.short }))} />
      <PageHero shape={p.shape} word={p.word} title={p.title} accent={p.accent} lead={p.lead} crumbs={[{ name: 'Guava products', path: '/guava' }, { name: p.name, path }]}>
        <Button href="/book-consultation">{p.ready ? `Talk to us about ${p.name}` : 'Tell us what you need'}</Button>
      </PageHero>
      <ThreadList
        id="features"
        title={p.ready ? `What ${p.name} does.` : `What ${p.name} will do.`}
        accent={p.ready ? 'does.' : 'will do.'}
        items={p.covers.map((c) => ({ title: c.title, body: c.state && c.state !== p.status ? `${c.body} (${c.state})` : c.body }))}
        shape={p.shape}
      />
      <Sheet>
        <section className="section" aria-labelledby="state">
          <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <h2 id="state" className="t-h2 max-w-[12ch]">Where it stands</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">{p.note}</p>
              {p.problem && <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-2">{p.problem}</p>}
            </div>
            <dl className="self-center rounded-[2.5rem] bg-bg-2 p-7 md:p-10">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-5 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-5">
                  <dt className="text-fg-2">{k}</dt>
                  <dd className="text-lg font-semibold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        {p.steps && (
          <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="steps">
            <h2 id="steps" className="t-h2">A day in {p.name}</h2>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {p.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={(i % 3) * 0.06} className="border-t-2 border-red pt-6">
                  <h3 className="text-[1.4rem] font-bold leading-tight tracking-[-0.025em]"><span className="mr-2 text-red">{i + 1}</span>{s.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-fg-2">{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </section>
        )}
        {p.ai && (
          <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="ai">
            <h2 id="ai" className="t-h2">Where AI helps</h2>
            <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
              {p.ai.map((a) => (
                <div key={a.title} className="border-t border-line-2 py-7">
                  <dt className="text-[1.4rem] font-bold leading-tight tracking-[-0.025em]">{a.title}</dt>
                  <dd className="mt-2.5 max-w-lg leading-relaxed text-fg-2">{a.body}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <Faq faqs={p.faqs} />
        <nav aria-label="More Guava products" className="shell pb-[clamp(4rem,7vw,7rem)]">
          <h2 className="t-h3 mb-7">More Guava products</h2>
          <LinkCards items={others.map((x) => ({ href: productPath(x.slug), label: x.short, name: x.name, body: x.lead, status: x.status }))} />
        </nav>
      </Sheet>
      <CtaBand title={`Let's talk about ${p.name}.`} lead="Tell us how you work today. You will see a first plan in seconds, then talk it through with our team." />
    </>
  );
}
