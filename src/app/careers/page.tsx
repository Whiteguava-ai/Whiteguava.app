import CtaBand from '@/components/sections/CtaBand';
import type { Metadata } from 'next';
import ThreadList from '@/components/thread/ThreadList';
import PathSteps from '@/components/careers/PathSteps';
import PageHero from '@/components/sections/PageHero';
import { INTERNSHIPS, JOBS, seatsLabel, type Role } from '@/data/roles';
import { CAREERS_EMAIL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Jobs and Internships in Bengaluru',
  description: 'Jobs and internships at WhiteGuava in Bengaluru: engineering, full stack, business development, operations, AI and marketing. Freshers preferred.',
  path: '/careers',
});

const item = (r: Role) => ({ title: r.title, body: [r.short, r.type === 'INTERN' && `${r.pay}.`, r.seats && `${seatsLabel(r.seats)} open.`].filter(Boolean).join(' '), href: `/careers/${r.slug}`, more: 'See the role and apply' });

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
      <ThreadList id="roles" title="Open jobs." accent="jobs." shape="rings" word="join" items={JOBS.map(item)}>
        <p className="t-lead max-w-md">Freshers are most preferred.</p>
      </ThreadList>
      <ThreadList id="internships" title="Open internships." accent="internships." shape="book" word="learn" flip items={INTERNSHIPS.map(item)} />
      <PathSteps />
      <CtaBand
        title="No role that fits you?"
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
