import type { Metadata } from 'next';
import ThreadStory, { type Chapter } from '@/components/home/ThreadStory';
import Sheet from '@/components/thread/Sheet';
import ThreadPicker from '@/components/thread/ThreadPicker';
import { INDUSTRY_LOOK } from '@/components/thread/cue';
import AgentBand from '@/components/home/AgentBand';
import ClientWork from '@/components/home/ClientWork';
import WhyUs from '@/components/home/WhyUs';
import ProcessPanels from '@/components/home/ProcessPanels';
import Platforms from '@/components/sections/Platforms';
import Faq from '@/components/sections/Faq';
import CtaBand from '@/components/sections/CtaBand';
import { FocusLinks } from '@/components/sections/FocusPage';
import ToolStrip from '@/components/tools/ToolStrip';
import { TOOLS } from '@/data/tools';
import GuideStrip from '@/components/guides/GuideStrip';
import { getGuide, type Guide } from '@/data/guides';
import { SERVICES } from '@/data/services';
import { HOME_FAQS } from '@/data/company';
import { INDUSTRIES } from '@/data/industries';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'IT, Cloud, Data and AI Company in Bangalore | WhiteGuava',
  absoluteTitle: true,
  description: 'IT company in Bangalore for Microsoft 365, cloud, data, security and managed IT services, AI and WhatsApp automation, and custom ERP and CRM software.',
  path: '/',
  keywords: [
    'cloud services company India',
    'Microsoft 365 services Bengaluru',
    'Azure migration India',
    'AWS consulting India',
    'Microsoft Fabric consulting',
    'Power BI company Bengaluru',
    'managed IT services India',
    'AI agents for business India',
  ],
});

const FEATURED = ['microsoft-365-business-plans-price-india', 'pay-once-vs-subscription-software', 'whatsapp-automation-cost-india'].map(getGuide).filter((g): g is Guide => Boolean(g));

const MICROSOFT = [
  { slug: 'microsoft', name: 'Microsoft partner services', href: '/microsoft' },
  { slug: 'microsoft-licensing', name: 'Microsoft licensing' },
  { slug: 'microsoft-365-managed-services', name: 'Microsoft 365 managed services' },
  { slug: 'azure-managed-services', name: 'Azure managed services' },
  { slug: 'managed-security-services', name: 'Managed security services' },
  { slug: 'penetration-testing-services', name: 'Penetration testing' },
  { slug: 'it-support-services', name: 'IT support in Bangalore' },
  { slug: 'global', name: 'IT outsourcing for companies abroad', href: '/global' },
];

const SOFTWARE = [
  { slug: 'ai-chatbot-development', name: 'AI chatbot development' },
  { slug: 'ai-agent-development', name: 'AI agent development' },
  { slug: 'generative-ai-development', name: 'Generative AI development' },
  { slug: 'ai-voice-agent-development', name: 'AI voice agents' },
  { slug: 'document-ai', name: 'Document AI and invoices' },
  { slug: 'custom-software-development', name: 'Custom software development' },
  { slug: 'power-platform-consulting', name: 'Power Apps and Power Automate' },
  { slug: 'ai-automation', name: 'AI automation' },
  { slug: 'whatsapp-ai', name: 'WhatsApp automation' },
  { slug: 'custom-erp-development', name: 'Custom ERP development' },
  { slug: 'dynamics-365-consulting', name: 'Dynamics 365 consulting' },
  { slug: 'crm-development', name: 'CRM development' },
  { slug: 'guava', name: 'All Guava products', href: '/guava' },
  { slug: 'case-studies', name: 'Case studies', href: '/case-studies' },
  { slug: 'services', name: 'All services', href: '/services' },
];

/** Product logos shown with each service. */
const EXTRA: Record<string, Pick<Chapter, 'logos'>> = {
  'workplace-productivity': { logos: [['microsoft', 'Microsoft 365'], ['copilot', 'Copilot'], ['teams', 'Teams'], ['sharepoint', 'SharePoint']] },
  'cloud-infrastructure': { logos: [['azure', 'Azure'], ['aws', 'AWS'], ['kubernetes', 'Kubernetes'], ['terraform', 'Terraform']] },
  'data-ai': { logos: [['fabric', 'Microsoft Fabric'], ['powerbi', 'Power BI'], ['databricks', 'Databricks'], ['openai', 'OpenAI']] },
  security: { logos: [['defender', 'Defender'], ['entra', 'Entra'], ['purview', 'Purview']] },
  'managed-support': { logos: [['azure', 'Azure'], ['microsoft', 'Microsoft 365'], ['cloudwatch', 'CloudWatch']] },
  'cloud-marketplace': { logos: [['microsoft', 'Microsoft'], ['aws', 'AWS'], ['databricks', 'Databricks']] },
};
const CHAPTERS: Chapter[] = SERVICES.map(({ slug, name, headline, summary }) => ({ slug, name, headline, summary, ...EXTRA[slug] }));

export default function Home() {
  return (
    <>
      <ThreadStory chapters={CHAPTERS} />
      <Sheet className="z-[1] -mt-12 pt-4">
        <Platforms />
        <ProcessPanels />
      </Sheet>
      <ThreadPicker
        id="industries"
        title="Built around how your industry works."
        accent="your industry"
        lead="The same proven foundations, pointed at the problems your sector actually has."
        items={INDUSTRIES.map((i) => ({ slug: i.slug, name: i.name, short: i.short, href: `/industries/${i.slug}`, tags: i.solutions.map((x) => x.title), ...INDUSTRY_LOOK[i.slug] }))}
      />
      <AgentBand />
      <WhyUs />
      <Sheet>
        <ClientWork />
        <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="software">
          <h2 id="software" className="t-h2 max-w-[18ch]">Automation and software built around your work.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">We automate repeated work and set up business software on your own cloud. You pay once for the setup, with no fee for each user.</p>
          <FocusLinks items={SOFTWARE} />
        </section>
        <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="microsoft">
          <h2 id="microsoft" className="t-h2 max-w-[18ch]">Microsoft and IT, looked after by one team.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">We are a Microsoft Cloud Solution Provider indirect reseller. Buy licences from us, or let us run the whole thing.</p>
          <FocusLinks items={MICROSOFT} />
        </section>
        <GuideStrip guides={FEATURED} title="Straight answers, with prices in rupees." accent="prices in rupees." />
        <ToolStrip tools={TOOLS.slice(0, 4)} title="Free tools for your team." accent="Free tools" lead="Useful on their own, with no sign-up." />
        <Faq faqs={HOME_FAQS} />
      </Sheet>
      <CtaBand />
    </>
  );
}
