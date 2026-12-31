import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import Button from '@/components/ui/Button';
import SectionHead from '@/components/ui/SectionHead';
import Sheet from '@/components/thread/Sheet';
import ThreadList from '@/components/thread/ThreadList';
import ToolStrip from '@/components/tools/ToolStrip';
import JsonLd from '@/components/seo/JsonLd';
import { TOOLS } from '@/data/tools';
import { graph, pageMetadata, serviceSchema } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Remote Microsoft 365, Azure and Data Team in India',
  absoluteTitle: true,
  description: 'Microsoft 365 migration, license reviews, Azure, AWS, Power BI and managed support from Bengaluru, for companies in the US, UK, Europe and the UAE.',
  path: '/global',
  global: true,
});

const WORK = [
  { title: 'License reviews', body: 'We list who has which Microsoft 365 plan, who uses it, and what you can drop or downgrade. You keep buying from your local supplier, and pay for fewer seats.', href: '/tools/microsoft-365-license-calculator' },
  { title: 'Email and file moves', body: 'Google Workspace to Microsoft 365, tenant to tenant after a merger, or old file servers to SharePoint. Planned with you, and switched over in your quiet hours.', href: '/services/workplace-productivity' },
  { title: 'Azure and AWS', body: 'Landing zones, migrations and monthly cost control, built as code in your own account so that you own all of it.', href: '/services/cloud-infrastructure' },
  { title: 'Reports and data', body: 'Microsoft Fabric, Power BI and Databricks work, from a single dashboard to a full data platform.', href: '/services/data-ai' },
  { title: 'Managed support', body: 'Monitoring, patching, backups and a service desk. For teams in the US, much of it happens while you sleep.', href: '/services/managed-support' },
];

const HOURS = [
  ['Dubai and Abu Dhabi', '8:00 to 17:00', 'Almost the whole day'],
  ['Berlin, Paris and Amsterdam', '5:00 to 14:00', 'Your morning and early afternoon'],
  ['London and Dublin', '4:00 to 13:00', 'Your whole morning'],
  ['New York and Toronto', '23:00 to 8:00', 'Work is done overnight, with calls at an agreed time'],
];

const FAQS = [
  { q: 'Can you sell us Microsoft licenses at Indian prices?', a: 'No. Microsoft allows a reseller to sell only to customers in its own region, and India is a region of its own. Buy your licenses at home, from Microsoft or a local reseller. We can review what you have, find what you do not need, and do the technical work.' },
  { q: 'Do you have an office in our country?', a: 'No. Our team is in Bengaluru, India, and work for companies abroad is done remotely. We would rather say that clearly than list an address we do not have.' },
  { q: 'How do you get access to our systems?', a: 'You create named accounts for our engineers in your own tenant, give them only the rights the job needs, and can remove them at any time. Your data stays in your environment.' },
  { q: 'Do you offer IT outsourcing or staff augmentation from India?', a: 'IT outsourcing, yes: we take over an agreed job, such as Microsoft 365 administration or reports, for a fixed or monthly price. IT staff augmentation, where our engineer joins your team for agreed hours, is possible on a small scale. We are a small team in Bangalore and do not supply large groups of people.' },
  { q: 'What does it cost?', a: 'It depends on the work, so we agree a scope and a fixed or monthly price before we start. The first conversation is free.' },
];

export default function GlobalPage() {
  return (
    <>
      <JsonLd data={graph(serviceSchema({ name: 'Remote cloud, data and Microsoft 365 services', description: 'Remote Microsoft 365, Azure, AWS and Power BI work from Bengaluru, India, for companies in the United States, the United Kingdom, Europe and the UAE.', path: '/global' }))} />
      <PageHero crumbs={[{ name: 'Outside India', path: '/global' }]} title="A cloud team in India, for companies anywhere." accent="companies anywhere." lead="We take on remote work for businesses in the US, the UK, Europe and the Gulf. You keep your licenses and your data at home. We do the engineering." shape="sphere" word="global">
        <Button href="/book-consultation">Talk to an expert</Button>
        <Button href="/tools" variant="white">Try our free tools</Button>
      </PageHero>
      <ThreadList id="remote-work" title="What we can do from here." accent="from here." items={WORK} shape="helix" word="remote" />
      <Sheet>
        <section className="section" aria-labelledby="hours">
          <div className="shell">
            <SectionHead id="hours" title="When our day meets yours." accent="meets yours." lead="Our working day is 9:30 to 18:30 in India. This is what that looks like on your clock in winter." />
            <div className="mt-12 overflow-x-auto" tabIndex={0} role="region" aria-label="Working hours by city">
              <table className="w-full min-w-[42rem] border-collapse text-left">
                <thead><tr className="border-b border-line-2">{['Where you are', 'Our day on your clock', 'What that means'].map((h) => <th key={h} scope="col" className="py-4 pr-6 font-semibold text-fg-2">{h}</th>)}</tr></thead>
                <tbody>{HOURS.map(([a, b, c]) => <tr key={a} className="border-b border-line-2 align-baseline"><th scope="row" className="py-6 pr-6 text-[clamp(1.25rem,2vw,1.8rem)] font-bold tracking-[-0.03em]">{a}</th><td className="whitespace-nowrap py-6 pr-6 text-lg font-semibold text-red tabular-nums">{b}</td><td className="py-6 text-lg text-fg-2">{c}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>
        <ToolStrip tools={TOOLS.slice(0, 4)} title="Start with a free tool" />
        <Faq faqs={FAQS} />
      </Sheet>
      <CtaBand title="Tell us where you are and what is stuck." />
    </>
  );
}
