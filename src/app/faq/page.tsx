import type { Metadata } from 'next';
import Sheet from '@/components/thread/Sheet';
import PageHero from '@/components/sections/PageHero';
import Faq from '@/components/sections/Faq';
import CtaBand from '@/components/sections/CtaBand';
import { HOME_FAQS } from '@/data/company';
import { SERVICES } from '@/data/services';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Frequently Asked Questions',
  description: 'Answers about WhiteGuava services: Microsoft 365 and Copilot, Azure and AWS, data and AI, security, managed support, licensing and how engagements work.',
  path: '/faq',
});

export default function FaqPage() {
  const all = [...HOME_FAQS, ...SERVICES.flatMap((s) => s.faqs.slice(0, 2))];
  return (
    <>
      <PageHero shape="question" word="ask" crumbs={[{ name: 'FAQ', path: '/faq' }]} title="Everything you wanted to ask." accent="ask." lead="Straight answers about our services, platforms and how we work. If your question is not here, ask our assistant or book a consultation." />
      <Sheet><Faq faqs={all} title="Common questions, answered." /></Sheet>
      <CtaBand />
    </>
  );
}
