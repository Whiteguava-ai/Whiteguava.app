import type { Metadata } from 'next';
import CtaBand from '@/components/sections/CtaBand';
import CaseStrip from '@/components/sections/CaseStrip';
import Faq from '@/components/sections/Faq';
import { FocusLinks } from '@/components/sections/FocusPage';
import PageHero from '@/components/sections/PageHero';
import PlainTable from '@/components/sections/PlainTable';
import GuideStrip from '@/components/guides/GuideStrip';
import JsonLd from '@/components/seo/JsonLd';
import Sheet from '@/components/thread/Sheet';
import ToolStrip from '@/components/tools/ToolStrip';
import Button from '@/components/ui/Button';
import { getFocus, type Focus } from '@/data/focus';
import { getGuide, type Guide } from '@/data/guides';
import { TOOLS } from '@/data/tools';
import { graph, itemListSchema, pageMetadata, serviceSchema } from '@/lib/seo';
import { microsoftPartnerAnswer } from '@/lib/site';

const DESCRIPTION = 'Microsoft partner in India for Microsoft 365, Copilot, Azure and security: licences through CSP, migration, setup and managed support from Bengaluru.';

export const metadata: Metadata = pageMetadata({
  title: 'Microsoft Partner in India: Licences and Support | WhiteGuava',
  absoluteTitle: true,
  description: DESCRIPTION,
  path: '/microsoft',
});

const GROUPS: { title: string; text: string; slugs: string[] }[] = [
  { title: 'Buy the right licences', text: 'Microsoft 365, Copilot, Azure and security plans, matched to each role.', slugs: ['microsoft-365-partner', 'microsoft-licensing', 'microsoft-copilot-consulting'] },
  { title: 'Move and build', text: 'Mail, files, servers and reports moved with a way back if something goes wrong.', slugs: ['office-365-migration', 'cloud-migration-services', 'azure-consulting-services', 'sharepoint-development-services', 'power-bi-consulting-services', 'power-platform-consulting', 'dynamics-365-consulting'] },
  { title: 'Keep it running', text: 'One team for users, devices, security, backup and the monthly bill.', slugs: ['microsoft-365-managed-services', 'azure-managed-services', 'managed-security-services', 'intune-management-services', 'backup-disaster-recovery', 'it-support-services'] },
];
const ALL = GROUPS.flatMap((g) => g.slugs).map(getFocus).filter((x): x is Focus => Boolean(x));
const READ = ['what-is-a-microsoft-csp-partner', 'microsoft-365-price-increase-2026', 'microsoft-365-e3-vs-e5'].map(getGuide).filter((g): g is Guide => Boolean(g));
const USE = ['microsoft-365-health-check', 'microsoft-365-license-calculator', 'microsoft-tenant-id-lookup', 'dmarc-checker'].flatMap((s) => TOOLS.filter((t) => t.slug === s));

const FAQS = [
  { q: 'Is WhiteGuava a Microsoft Partner?', a: `${microsoftPartnerAnswer()} We buy through an authorised distributor and support our customers ourselves.` },
  { q: 'Is WhiteGuava a Microsoft Solutions Partner?', a: 'Not yet. That is a separate Microsoft designation, based on certified staff and results with customers. We do not use the badge, and we will update this page when it changes.' },
  { q: 'Which Microsoft products can we buy from you?', a: 'Microsoft 365, Copilot, Azure, Power BI, Dynamics 365, Windows 365 and security add-ons, for businesses in India.' },
  { q: 'Can we buy licences without any other service?', a: 'Yes. We still check the plans and renewal dates with you, because that is where most money is lost.' },
  { q: 'We already have a partner. Can you help?', a: 'Yes. You can keep your licences there and use us for a project or support. If you want to move, we explain the dates and what your present partner must approve.' },
  { q: 'Can you work outside Bengaluru?', a: 'Yes. Most Microsoft work is done online. We visit offices in Bengaluru when needed.' },
];

export default function MicrosoftPage() {
  return (
    <>
      <JsonLd data={graph(
        { ...serviceSchema({ name: 'Microsoft licences, migration and managed services', description: DESCRIPTION, path: '/microsoft', serviceType: 'Microsoft Cloud Solution Provider services' }), brand: { '@type': 'Brand', name: 'Microsoft' } },
        itemListSchema('Microsoft services from WhiteGuava', ALL.map((f) => ({ name: f.name, path: `/services/${f.slug}` }))),
      )} />
      <PageHero shape="folds" word="partner" title="Your Microsoft partner, with engineers attached." accent="with engineers attached." lead="Licences, setup, security and everyday support for Microsoft 365, Copilot and Azure, from one team in Bengaluru." crumbs={[{ name: 'Microsoft services', path: '/microsoft' }]}>
        <Button href="/book-consultation?service=cloud-marketplace">Talk to an expert</Button>
        <Button href="/tools/microsoft-365-health-check" variant="ghost">Check your Microsoft 365</Button>
      </PageHero>
      <Sheet>
        <section className="shell pt-[clamp(4rem,8vw,7rem)]" aria-labelledby="answer">
          <h2 id="answer" className="t-h2 max-w-[18ch]">What does a Microsoft partner do for you?</h2>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-fg-2">A Microsoft partner sells you licences, sets up the products and helps when something breaks. The products are the same as when you buy from Microsoft. What changes is who answers, who checks the plans and who tells you before a renewal date.</p>
        </section>
        <div className="shell space-y-[clamp(3rem,6vw,5rem)] py-[clamp(4rem,8vw,7rem)]">
          {GROUPS.map((g) => (
            <section key={g.title} aria-label={g.title}>
              <h2 className="t-h3">{g.title}</h2>
              <p className="mt-3 max-w-xl text-lg text-fg-2">{g.text}</p>
              <FocusLinks items={g.slugs.map(getFocus).filter((x): x is Focus => Boolean(x))} />
            </section>
          ))}
        </div>
        <PlainTable title="What we are, and what we are not" head={['', 'WhiteGuava today']} rows={[
          ['Microsoft AI Cloud Partner Program', 'Enrolled'],
          ['Cloud Solution Provider', 'Yes, as an indirect reseller'],
          ['Solutions Partner designation', 'Not yet'],
          ['Round-the-clock security centre', 'No. We can work beside a specialist'],
          ['On-site visits', 'Bengaluru. Online everywhere else'],
        ]} />
        <GuideStrip guides={READ} title="Read before you renew" />
        <ToolStrip tools={USE} title="Check it yourself." accent="yourself." lead="Free, with no sign-up." />
        <CaseStrip page="microsoft" title="How a project runs" />
        <Faq faqs={FAQS} />
      </Sheet>
      <CtaBand title="Let's look at your Microsoft setup." lead="Tell us how many people you have and what you use today. You will see a first plan in seconds, then talk it through with our team." />
    </>
  );
}
