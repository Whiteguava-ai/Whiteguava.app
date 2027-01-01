import LinkCards from '@/components/ui/LinkCards';
import { caseStatus, casesFor } from '@/data/case-studies';

/** Case studies and example projects for one page. Each card says which of the two it is. */
export default function CaseStrip({ page, title = 'What it looks like in practice' }: { page: string; title?: string }) {
  const items = casesFor(page).slice(0, 3);
  if (!items.length) return null;
  return (
    <section className="shell pb-[clamp(4rem,8vw,7rem)] pt-[clamp(2rem,4vw,3rem)]" aria-labelledby="practice">
      <h2 id="practice" className="t-h2 mb-10 max-w-[18ch]">{title}</h2>
      <LinkCards items={items.map((c) => ({ href: c.path, label: c.kind, name: c.name, body: c.short, status: caseStatus(c) }))} />
    </section>
  );
}
