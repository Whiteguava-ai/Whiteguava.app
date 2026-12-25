import CtaBand from '@/components/sections/CtaBand';
import type { Metadata } from 'next';
import ThreadList from '@/components/thread/ThreadList';
import PathSteps from '@/components/careers/PathSteps';
import PageHero from '@/components/sections/PageHero';
import { ROLES } from '@/data/roles';
import { CAREERS_EMAIL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Internships in Bengaluru: AI, Tech, Sales',
  description: 'Internships at WhiteGuava in Bengaluru in AI, full stack, sales and digital marketing. Unpaid for 3 months, then paid on performance, PPO possible.',
  path: '/careers',
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        shape="arches" word="grow"
        crumbs={[{ name: 'Careers', path: '/careers' }]}
        title="Do the best work of your career with us."
        accent="with us."
        lead="We are a young team in Bengaluru that cares about craft, honesty and learning fast. If that sounds like you, we would like to hear from you."
      />
      <ThreadList id="roles" title="Open internships." accent="internships." shape="rings" word="join" items={ROLES.map((r) => ({ title: r.title, body: `${r.short} ${r.pay}.`, href: `/careers/${r.slug}`, more: 'See the role and apply' }))} />
      <PathSteps />
      <CtaBand
        title="No internship that fits you?"
        lead="Write to us anyway. Tell us the kind of work you want to do and what you are good at."
        action={
          <a href={`mailto:${CAREERS_EMAIL}?subject=Careers%20at%20WhiteGuava`} className="inline-flex h-14 items-center rounded-full bg-white px-8 font-semibold text-[#17191d] transition-colors hover:bg-[#f4f5f7]">
            Email {CAREERS_EMAIL}
          </a>
        }
      />
    </>
  );
}
