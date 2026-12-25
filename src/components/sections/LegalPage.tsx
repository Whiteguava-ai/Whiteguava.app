import Sheet from '@/components/thread/Sheet';
import PageHero from './PageHero';

export default function LegalPage({ title, path, updated, sections }: { title: string; path: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} title={title} lead={`Last updated ${updated}.`} shape="folds" compact />
      <Sheet className="rounded-b-none md:rounded-b-none"><section className="section">
        <div className="shell max-w-4xl">
          {sections.map((s) => (
            <div key={s.h} className="border-b border-line py-10 first:pt-0">
              <h2 className="t-h3">{s.h}</h2>
              {s.p.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-lg leading-relaxed text-fg-2">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section></Sheet>
    </>
  );
}
