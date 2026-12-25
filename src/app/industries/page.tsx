import type { Metadata } from 'next';
import { INDUSTRIES } from '@/data/industries';
import ThreadPicker from '@/components/thread/ThreadPicker';
import { INDUSTRY_LOOK } from '@/components/thread/cue';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import Button from '@/components/ui/Button';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Cloud and AI Solutions by Industry in India',
  description:
    'Cloud, data and AI solutions for Indian manufacturing, retail and D2C, healthcare and BFSI businesses, from WhiteGuava in Bengaluru.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        shape="helix" word="industry"
        crumbs={[{ name: 'Industries', path: '/industries' }]}
        title="Solutions shaped by how your industry works."
        accent="your industry"
        lead="We apply the same proven cloud, data, security and AI foundations to the specific problems of each sector, so solutions fit the way your business already runs."
      >
        <Button href="/book-consultation">Discuss your industry</Button>
      </PageHero>
      <ThreadPicker
        id="sectors"
        title="Pick your sector."
        accent="your sector."
        items={INDUSTRIES.map((i) => ({ slug: i.slug, name: i.name, short: i.short, href: `/industries/${i.slug}`, tags: i.solutions.map((s) => s.title), ...INDUSTRY_LOOK[i.slug] }))}
      />
      <CtaBand />
    </>
  );
}
