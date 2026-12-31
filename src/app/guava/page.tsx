import type { Metadata } from 'next';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import PageHero from '@/components/sections/PageHero';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import Button from '@/components/ui/Button';
import LinkCards from '@/components/ui/LinkCards';
import { PRODUCTS, PRODUCT_GROUPS, productPath } from '@/data/products';
import { graph, itemListSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Guava Products: CRM, ERP, HR and AI Software',
  description: 'Business software from WhiteGuava: CRM, ERP, HR, LMS, BI, helpdesk, lending and more on your own cloud, plus Guava Kite for LinkedIn. Set up once, no seat fees.',
  path: '/guava',
});

const FAQS = [
  { q: 'What are the Guava products?', a: 'Business applications from WhiteGuava. Ten of them, such as Guava CRM and Guava ERP, are set up on your own cloud and handed over to you. Guava Kite is an online tool in beta. The others are still being built.' },
  { q: 'Can I start with one product?', a: 'Yes. Most businesses should start with the one that solves the biggest problem. The ten products on your cloud share one platform, so another can be added later.' },
  { q: 'How do I know what is ready?', a: 'Every card and page shows the state. "Set up on your cloud" means we can start with you now. "Beta" means it is open while we improve it. Everything else is not available yet.' },
];

export default function GuavaPage() {
  return (
    <>
      <JsonLd data={graph(itemListSchema('Guava products', PRODUCTS.map((p) => ({ name: p.name, path: productPath(p.slug) }))))} />
      <PageHero compact shape="crate" word="own" title="Business software you own." accent="you own." lead="Ten applications set up on your own cloud, without a licence for each user. One AI tool for LinkedIn, in beta. And six more in progress." crumbs={[{ name: 'Guava products', path: '/guava' }]}>
        <Button href="/book-consultation">Talk to an expert</Button>
      </PageHero>
      <Sheet>
        <div className="shell space-y-[clamp(3.5rem,7vw,6rem)] py-[clamp(4rem,8vw,7rem)]">
          {PRODUCT_GROUPS.map((g) => (
            <section key={g.id} aria-labelledby={g.id}>
              <h2 id={g.id} className="t-h2 mb-10">{g.title}</h2>
              <LinkCards items={PRODUCTS.filter((p) => p.group === g.id).map((p) => ({ href: productPath(p.slug), label: p.short, name: p.name, body: p.lead, status: p.status }))} />
            </section>
          ))}
        </div>
        <Faq faqs={FAQS} />
      </Sheet>
      <CtaBand />
    </>
  );
}
