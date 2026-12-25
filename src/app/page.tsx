import type { Metadata } from 'next';
import ThreadStory, { type Chapter } from '@/components/home/ThreadStory';
import Sheet from '@/components/thread/Sheet';
import ThreadPicker from '@/components/thread/ThreadPicker';
import { INDUSTRY_LOOK } from '@/components/thread/cue';
import AgentBand from '@/components/home/AgentBand';
import WhyUs from '@/components/home/WhyUs';
import ProcessPanels from '@/components/home/ProcessPanels';
import Platforms from '@/components/sections/Platforms';
import Faq from '@/components/sections/Faq';
import CtaBand from '@/components/sections/CtaBand';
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
  description: 'IT company in Bangalore for cloud, data, AI, cyber security and managed IT services. Microsoft 365, Azure, AWS, Power BI and AI agents for business.',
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

const FEATURED = ['microsoft-365-business-plans-price-india', 'what-is-microsoft-fabric', 'dpdp-act-compliance-checklist'].map(getGuide).filter((g): g is Guide => Boolean(g));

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
        <GuideStrip guides={FEATURED} title="Straight answers, with prices in rupees." accent="prices in rupees." />
        <ToolStrip tools={TOOLS.slice(0, 4)} title="Free tools for IT teams." accent="Free tools" lead="Useful on their own, with no sign-up." />
        <Faq faqs={HOME_FAQS} />
      </Sheet>
      <CtaBand />
    </>
  );
}
