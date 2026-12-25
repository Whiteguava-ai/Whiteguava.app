import type { Guide } from '@/data/guides';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/motion/Reveal';
import GuideCard from './GuideCard';

export default function GuideStrip({ guides, title, accent, lead }: { guides: Guide[]; title: string; accent?: string; lead?: string }) {
  if (!guides.length) return null;
  return (
    <section className="section" aria-labelledby="guides">
      <div className="shell">
        <SectionHead id="guides" title={title} accent={accent} lead={lead} />
        <ul className={`mt-12 grid gap-5 md:grid-cols-2 ${guides.length === 2 ? '' : 'lg:grid-cols-3'}`}>
          {guides.map((g, i) => <Reveal as="li" key={g.slug} delay={(i % 3) * 0.07}><GuideCard g={g} /></Reveal>)}
        </ul>
      </div>
    </section>
  );
}
