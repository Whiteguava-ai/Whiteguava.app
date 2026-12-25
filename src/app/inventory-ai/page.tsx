import type { Metadata } from 'next';
import { INVENTORY } from '@/data/platforms';
import Sheet from '@/components/thread/Sheet';
import ThreadList from '@/components/thread/ThreadList';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import Button from '@/components/ui/Button';
import Logo from '@/components/ui/Logo';
import ForecastArt from '@/components/art/ForecastArt';
import Marquee from '@/components/motion/Marquee';
import JsonLd from '@/components/seo/JsonLd';
import { cn } from '@/lib/cn';
import { graph, pageMetadata, serviceSchema } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'AI Inventory Forecasting on Azure and Fabric | WhiteGuava',
  absoluteTitle: true,
  description: 'AI that forecasts demand, warns you before stock runs out and suggests what to reorder or move. Built on Microsoft Azure and Microsoft Fabric.',
  path: '/inventory-ai',
  keywords: ['AI inventory forecasting India', 'demand forecasting software', 'inventory optimisation Microsoft Fabric', 'stockout prediction', 'pharmacy inventory AI'],
});

const FAQS = [
  { q: 'What data does Inventory Intelligence need?', a: 'Sales or consumption history, current stock, open orders and, for manufacturers, bills of materials and supplier lead times. We connect to your ERP, POS or WMS to get it.' },
  { q: 'How long does a pilot take?', a: 'A focused pilot on a set of locations and SKUs is scoped with you during the consultation, so you can compare forecasts against your current method on your own data.' },
  { q: 'Does it place orders automatically?', a: 'Only if you want it to. By default it recommends orders and transfers with the reasoning shown, and your team approves them within thresholds you set.' },
  { q: 'Where does it run?', a: 'On Microsoft Azure with Microsoft Fabric as the data and analytics foundation, in your own tenant, with results in Power BI and Microsoft Teams.' },
];

const MARK: Record<string, string> = { 'Microsoft Azure': 'azure', 'Microsoft Fabric': 'fabric', 'Azure Machine Learning': 'azure', 'Power BI': 'powerbi', 'Microsoft Teams': 'teams' };

export default function InventoryPage() {
  return (
    <>
      <JsonLd data={graph(serviceSchema({ name: 'Inventory Intelligence', description: metadata.description as string, path: '/inventory-ai', serviceType: 'AI inventory forecasting' }))} />
      <PageHero
        crumbs={[{ name: 'Inventory Intelligence', path: '/inventory-ai' }]}
        title="Know what will run out before it does."
        accent="before it does."
        lead="Inventory Intelligence brings demand forecasting, stock optimisation and shortage prediction to retail, manufacturing and healthcare, on Microsoft Azure and Microsoft Fabric."
        shape="crate"
        word="stock"
      >
        <Button href="/book-consultation?service=inventory-ai">Discuss a pilot</Button>
        <Button href="#editions" variant="ghost">Industry editions</Button>
      </PageHero>

      <ThreadList id="engines" title="Four engines working together." accent="together." items={INVENTORY.pillars} shape="gears" />

      <Sheet>
      <section className="section">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHead title="See the gap weeks ahead." accent="weeks ahead." lead="The forecast shows when stock will cross the reorder point, and suggests a transfer or order for your team to approve." />
          <Reveal delay={0.1} className="rounded-[2.25rem] bg-bg-2 p-5 md:p-9"><ForecastArt /></Reveal>
        </div>
      </section>

      <section id="editions" className="section scroll-mt-10 !pt-0">
        <div className="shell">
          <SectionHead center title="Tuned for how your stock moves." accent="your stock" />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {INVENTORY.editions.map((e, i) => (
              <Reveal key={e.name} delay={i * 0.1} className={cn('rounded-[2rem] p-8 md:p-10', ['bg-bg-2', 'fill-red on-red', 'fill-dark on-dark'][i])}>
                <h3 className="text-[clamp(1.9rem,2.8vw,2.6rem)] font-bold tracking-[-0.035em]">{e.name}</h3>
                <ul className="mt-10">
                  {e.points.map((pt) => <li key={pt} className="border-t border-line py-4 text-[1.05rem] font-medium">{pt}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      </Sheet>

      <ThreadList id="solves" title="Less stockout. Less excess." accent="Less excess." items={INVENTORY.solves} shape="wave" flip />

      <Sheet>
      <section aria-labelledby="ask" className="overflow-hidden pt-[clamp(5rem,9vw,8rem)]">
        <h2 id="ask" className="shell t-h3 mb-7">Ask in plain English</h2>
        <Marquee duration={50}>
          {INVENTORY.queries.map((q) => <span key={q} className="mr-4 rounded-full bg-bg-2 px-7 py-4 text-lg font-medium">{q}</span>)}
        </Marquee>
      </section>

      <section className="shell section">
        <SectionHead title="Built on Microsoft Azure and Microsoft Fabric." accent="Microsoft Fabric." />
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {INVENTORY.stack.map((s) => (
            <li key={s} className="inline-flex h-12 items-center gap-2.5 rounded-full px-5 font-medium shadow-[inset_0_0_0_1px_var(--color-line)]">
              {MARK[s] && <Logo name={MARK[s]} className="size-5" />} {s}
            </li>
          ))}
        </ul>
      </section>

      <Faq faqs={FAQS} />
      </Sheet>
      <CtaBand title="Start with a pilot on your own data." />
    </>
  );
}
