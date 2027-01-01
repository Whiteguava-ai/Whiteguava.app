import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { guidesFor } from '@/data/guides';
import CaseStrip from '@/components/sections/CaseStrip';
import GuideStrip from '@/components/guides/GuideStrip';
import { FOCUS, focusFor, getFocus } from '@/data/focus';
import FocusPage, { FocusLinks } from '@/components/sections/FocusPage';
import { SERVICES, getService } from '@/data/services';
import Sheet from '@/components/thread/Sheet';
import ThreadList from '@/components/thread/ThreadList';
import Statement from '@/components/thread/Statement';
import Slot from '@/components/thread/Slot';
import { cue, SERVICE_LOOK } from '@/components/thread/cue';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import Reveal from '@/components/motion/Reveal';
import Button from '@/components/ui/Button';
import Logo from '@/components/ui/Logo';
import JsonLd from '@/components/seo/JsonLd';
import { graph, pageMetadata, serviceSchema } from '@/lib/seo';
import { msActive } from '@/lib/site';

export function generateStaticParams() {
  return [...SERVICES, ...FOCUS].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const own = getFocus(slug);
  if (own) return pageMetadata({ title: own.metaTitle, absoluteTitle: true, description: own.metaDescription, path: `/services/${own.slug}` });
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, absoluteTitle: true, description: s.metaDescription, path: `/services/${s.slug}`, keywords: s.keywords });
}

/** Product names that have an official mark in /public/logos. */
const MARK: Record<string, string> = {
  'Microsoft 365': 'microsoft', 'Microsoft Copilot': 'copilot', Teams: 'teams', OneDrive: 'onedrive', SharePoint: 'sharepoint', 'Exchange Online': 'outlook', 'Copilot Studio': 'copilot', 'GitHub Copilot': 'githubcopilot',
  'Microsoft Azure': 'azure', 'Amazon Web Services': 'aws', 'Azure Kubernetes Service': 'kubernetes', 'Amazon EKS': 'eks', 'Amazon RDS': 'rds', Terraform: 'terraform',
  'Azure Databricks': 'databricks', 'Power BI': 'powerbi', 'Microsoft Fabric': 'fabric', 'Microsoft Purview': 'purview', 'Microsoft Entra ID': 'entra', 'Microsoft Defender': 'defender', 'Amazon CloudWatch': 'cloudwatch', 'Azure OpenAI': 'openai',
  'Microsoft 365 admin': 'microsoft', 'Microsoft 365 plans': 'microsoft', 'Azure subscriptions': 'azure', 'AWS accounts': 'aws', 'Azure Marketplace': 'azure', 'AWS Marketplace': 'aws',
};

export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const { slug } = await params;
  const focus = getFocus(slug);
  if (focus) return <FocusPage f={focus} />;
  const s = getService(slug);
  if (!s) notFound();
  const look = SERVICE_LOOK[s.slug];
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd data={graph(serviceSchema({ name: s.name, description: s.metaDescription, path: `/services/${s.slug}`, serviceType: s.name }))} />
      <PageHero
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: s.name, path: `/services/${s.slug}` },
        ]}
        title={s.headline}
        accent={s.accent}
        lead={s.summary}
        shape={look.shape}
        word={look.word}
      >
        <Button href={`/book-consultation?service=${s.slug}`}>Talk to an expert</Button>
        <Button href="#offerings" variant="ghost">What we deliver</Button>
      </PageHero>

      <Statement text={s.intro}>
        <div className="mt-10 lg:text-center">
          <h2 className="font-semibold text-fg-2">Platforms we use</h2>
          <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap gap-2.5 lg:justify-center">
            {s.platforms.map((p) => (
              <li key={p} className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-5 font-medium shadow-[inset_0_0_0_1px_var(--color-line)]">
                {MARK[p] && <Logo name={MARK[p]} className="size-5" />} {p}
              </li>
            ))}
          </ul>
          {s.slug === 'cloud-marketplace' && !msActive() && (
            <p className="mx-auto mt-7 max-w-3xl rounded-3xl bg-white px-6 py-5 text-left leading-relaxed text-fg-2">
              WhiteGuava is joining the Microsoft AI Cloud Partner Program as a Cloud Solution Provider indirect reseller. Until enrolment completes, we advise on plans and help you buy through your current provider or directly from the vendor.
            </p>
          )}
        </div>
      </Statement>

      <ThreadList id="offerings" title={`What ${s.name.toLowerCase().replace(' ai', ' AI')} covers.`} accent="covers." items={s.offerings} shape={look.shape} />

      <section {...cue('flow', { scale: 2.1, rot: [0, 0, -0.16] })} className="relative pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="outcomes">
        <Slot className="h-[36svh] w-full lg:h-[46svh]" />
        <div className="shell">
          <h2 id="outcomes" className="t-h1 max-w-[16ch]">What changes for <span className="text-red">your business.</span></h2>
          <ul className="mt-10 grid gap-x-16 lg:mt-14 lg:grid-cols-2">
            {s.outcomes.map((o, i) => (
              <Reveal as="li" key={o} delay={(i % 2) * 0.08} className="flex items-center gap-5 border-t border-line-2 py-7 text-[clamp(1.25rem,1.8vw,1.7rem)] font-semibold leading-snug tracking-[-0.02em]">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-red text-white"><Check className="size-5" strokeWidth={2.6} /></span>
                {o}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Sheet>
      {focusFor(s.slug).length > 0 && (
        <nav aria-label="In detail" className="shell -mb-8 pt-[clamp(4rem,8vw,7rem)]">
          <h2 className="t-h2">Go deeper</h2>
          <FocusLinks items={focusFor(s.slug)} />
        </nav>
      )}
      <Faq faqs={s.faqs} />
      <CaseStrip page={s.slug} />
      <div className="-mt-16"><GuideStrip guides={guidesFor(`/services/${s.slug}`)} title="Guides and prices" /></div>

      <nav aria-label="More services" className="shell pb-[clamp(4rem,7vw,7rem)]">
        <h2 className="t-h3">More services</h2>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="group flex h-full items-center justify-between gap-3 rounded-3xl bg-bg-2 p-6 font-semibold transition-colors duration-300 hover:bg-red hover:text-white lg:min-h-40 lg:flex-col lg:items-start">
                <span className="text-lg leading-snug">{o.name}</span>
                <ArrowRight className="size-5 text-red transition-all duration-500 group-hover:translate-x-1 group-hover:text-white" strokeWidth={2.4} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      </Sheet>

      <CtaBand title={`Let's talk about ${s.name.toLowerCase().replace(' ai', ' AI')}.`} />
    </>
  );
}
