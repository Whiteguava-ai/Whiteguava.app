import type { Metadata } from 'next';
import { PROCESS } from '@/data/company';
import ThreadList from '@/components/thread/ThreadList';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Faq from '@/components/sections/Faq';
import { FocusLinks } from '@/components/sections/FocusPage';
import Sheet from '@/components/thread/Sheet';
import Button from '@/components/ui/Button';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'How We Work: From Assessment to Ongoing Support',
  description: 'The seven-step WhiteGuava delivery approach: assess, design, build, validate, adopt, operate and evolve, so every phase delivers value.',
  path: '/how-we-work',
});

const FAQS = [
  { q: 'What happens in the first call?', a: 'You tell us what is slow, costly or broken, and which systems you use today. We ask questions, then tell you what we would do first. If you do not need us, we say so.' },
  { q: 'Do we have to go through all seven steps?', a: 'No. A small job, such as one automation or a licence review, needs fewer steps. We agree on the steps before the work starts.' },
  { q: 'What do you need from our side?', a: 'One person who can make decisions, access to the systems involved, and time from the people who do the work every day. Slow decisions delay projects more than slow coding.' },
  { q: 'Who owns the result?', a: 'Work we build for you runs in your own cloud account wherever possible. What you own, and any open-source licence that applies, is written in the agreement.' },
  { q: 'Can we stop after one phase?', a: 'Yes. Work is planned in phases so that each one leaves you with something you can use.' },
];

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
      <Sheet>
        <Faq faqs={FAQS} />
        <nav aria-label="See more" className="shell pb-[clamp(4rem,7vw,7rem)]">
          <h2 className="t-h3">See how it looks in practice</h2>
          <FocusLinks items={[{ slug: 'case-studies', name: 'Case studies', href: '/case-studies' }, { slug: 'services', name: 'All services', href: '/services' }, { slug: 'about', name: 'About WhiteGuava', href: '/about' }]} />
        </nav>
      </Sheet>
      <CtaBand />
    </>
  );
}
