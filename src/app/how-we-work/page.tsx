import type { Metadata } from 'next';
import { PROCESS } from '@/data/company';
import ThreadList from '@/components/thread/ThreadList';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Button from '@/components/ui/Button';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'How We Work: From Assessment to Ongoing Support',
  description: 'The seven-step WhiteGuava delivery approach: assess, design, build, validate, adopt, operate and evolve, so every phase delivers value.',
  path: '/how-we-work',
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        shape="steps" word="progress"
        crumbs={[{ name: 'How we work', path: '/how-we-work' }]}
        title="Seven steps from first call to steady state."
        accent="Seven steps"
        lead="We start where you are and put the foundation first, then the intelligence on top. Every step leaves you with something useful."
      >
        <Button href="/book-consultation">Start with an assessment</Button>
      </PageHero>
      <ThreadList id="process" title="One step leads to the next." accent="the next." items={PROCESS} shape="helix" numbered flip />
      <CtaBand />
    </>
  );
}
