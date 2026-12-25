import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { guidesFor } from '@/data/guides';
import GuideStrip from '@/components/guides/GuideStrip';
import { AGENTS, AGENT_STEPS } from '@/data/platforms';
import Sheet from '@/components/thread/Sheet';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import Button from '@/components/ui/Button';
import AgentBand from '@/components/home/AgentBand';
import JsonLd from '@/components/seo/JsonLd';
import { graph, pageMetadata, serviceSchema } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Ready-to-Deploy AI Agents for Business in India | WhiteGuava',
  absoluteTitle: true,
  description: 'Pre-built AI agents for customer service, contracts, hiring, invoices, compliance and data questions, running on your own Azure or AWS cloud.',
  path: '/ai-agents',
  keywords: ['AI agents for business India', 'agentic AI platform', 'invoice processing AI India', 'AI recruitment agent', 'contract analysis AI'],
});

const FAQS = [
  { q: 'What is an AI agent platform?', a: 'A set of AI agents that automate workflows, analyse documents and data, and support decisions across business functions, connected to your own systems and governed by your rules.' },
  { q: 'Can we start with one agent?', a: 'Yes. The studio is modular. We suggest starting with the agent that solves your most expensive manual process, then adding more as value is proven.' },
  { q: 'Does it work with our existing systems?', a: 'Yes. Agents connect to CRM, ERP, HRMS, document stores and databases through APIs, so you do not need to replace what you already use.' },
  { q: 'Where do the agents run?', a: 'In your own Microsoft Azure or AWS environment, with access controls, logging and human review where decisions matter.' },
  { q: 'Can we see it before committing?', a: 'Yes. Book a consultation and we will walk you through the agents most relevant to your business.' },
];

export default function AgentsPage() {
  return (
    <>
      <JsonLd data={graph(serviceSchema({ name: 'AI Agent Studio', description: metadata.description as string, path: '/ai-agents', serviceType: 'AI agent development' }))} />
      <PageHero
        shape="mind" word="agents"
        crumbs={[{ name: 'AI Agent Studio', path: '/ai-agents' }]}
        title="Ready-to-deploy AI agents for everyday work."
        accent="Ready-to-deploy"
        lead="Plug AI agents into the workflows you already run: automate repetitive work, make faster decisions and scale AI across functions without long development cycles."
      >
        <Button href="/book-consultation?service=ai-agents">Request a demo</Button>
        <Button href="#agents-list" variant="ghost">See all six agents</Button>
      </PageHero>
      <AgentBand action={false} />

      <Sheet>
      <section id="agents-list" className="section scroll-mt-10">
        <div className="shell">
          <SectionHead title="What each agent takes off your desk." accent="off your desk." />
          <div className="mt-14">
            {AGENTS.map((a) => (
              <Reveal key={a.id}>
                <article id={a.id} className="grid scroll-mt-32 gap-8 border-t border-line-2 py-12 lg:grid-cols-[1fr_1fr_1fr] lg:gap-12">
                  <div>
                    <h3 className="text-[clamp(1.6rem,2.2vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.03em]">{a.name}</h3>
                    <p className="mt-3 text-lg text-fg-2">{a.pitch}</p>
                  </div>
                  <div className="space-y-5 text-[1.05rem] leading-relaxed">
                    <p className="text-fg-2"><strong className="block font-semibold text-fg">Today</strong>{a.challenge}</p>
                    <p className="text-fg-2"><strong className="block font-semibold text-red">With the agent</strong>{a.solution}</p>
                  </div>
                  <ul className="space-y-3 self-start rounded-3xl bg-bg-2 p-7">
                    {a.does.map((d) => (
                      <li key={d} className="flex items-center gap-3 font-medium"><Check className="size-4 shrink-0 text-red" strokeWidth={3} /> {d}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead center title="Live in four steps." accent="four steps." />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {AGENT_STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="rounded-[2rem] bg-bg-2 p-8">
                <span className="grid size-12 place-items-center rounded-full bg-red text-lg font-bold text-white">{i + 1}</span>
                <h3 className="mt-14 text-2xl font-bold tracking-[-0.025em]">{s.title}</h3>
                <p className="mt-2.5 text-[1.05rem] leading-relaxed text-fg-2">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Faq faqs={FAQS} />
      <div className="-mt-16"><GuideStrip guides={guidesFor('/ai-agents')} title="Learn about AI agents" /></div>
      </Sheet>
      <CtaBand title="See the agents in action." lead="Book a walkthrough of the agents most relevant to your business, on your own use case." />
    </>
  );
}
