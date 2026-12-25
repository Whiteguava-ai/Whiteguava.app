import Marquee from '@/components/motion/Marquee';
import Logo from '@/components/ui/Logo';

const ITEMS = [
  ['microsoft', 'Microsoft 365'], ['azure', 'Azure'], ['aws', 'AWS'], ['copilot', 'Copilot'], ['fabric', 'Microsoft Fabric'], ['powerbi', 'Power BI'], ['databricks', 'Databricks'],
  ['teams', 'Teams'], ['sharepoint', 'SharePoint'], ['defender', 'Defender'], ['kubernetes', 'Kubernetes'], ['terraform', 'Terraform'], ['openai', 'OpenAI'], ['github', 'GitHub'],
];

export default function Platforms() {
  return (
    <section aria-label="Platforms we work with" className="py-14 md:py-16">
      <p className="shell mb-9 text-center font-medium text-fg-2">Platforms we design, deploy and support</p>
      <Marquee duration={50}>
        {ITEMS.map(([l, t]) => (
          <span key={t} className="flex items-center gap-3.5 pr-16 text-xl font-semibold tracking-[-0.02em] md:pr-20 md:text-2xl">
            <Logo name={l} className="size-9 md:size-10" /> {t}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
