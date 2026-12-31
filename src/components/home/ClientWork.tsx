import Link from 'next/link';
import Button from '@/components/ui/Button';
import { HOSPEX } from '@/data/hospex';

/** The one client project we may show, with its honest state. */
export default function ClientWork() {
  return (
    <section className="section" aria-labelledby="work">
      <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <h2 id="work" className="t-h2 max-w-[12ch]">What we are <span className="text-red">building now.</span></h2>
        <div className="rounded-[2.5rem] bg-bg-2 p-7 md:p-10">
          <h3 className="t-h3">HOSPEX exhibitor portal</h3>
          <p className="mt-4 text-lg leading-relaxed text-fg-2">{HOSPEX.short}</p>
          <p className="mb-7 mt-4 font-semibold">{HOSPEX.facts[4][1]}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={HOSPEX.path}>Read the case study</Button>
            <Link href="/case-studies" className="font-semibold text-red underline-offset-4 hover:underline">All case studies</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
