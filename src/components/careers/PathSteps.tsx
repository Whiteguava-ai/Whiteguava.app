import Reveal from '@/components/motion/Reveal';
import Sheet from '@/components/thread/Sheet';
import { INTERN_PATH, ROLE_PLACE } from '@/data/roles';

/** How every internship runs, with the pay said plainly. */
export function Path() {
  return (
    <ol className="grid gap-8 md:grid-cols-3">
      {INTERN_PATH.map((s, i) => (
        <Reveal as="li" key={s.when} delay={i * 0.07} className="border-t-2 border-red pt-6">
          <p className="font-semibold text-red">{s.when}</p>
          <p className="mt-2 text-[clamp(1.9rem,3vw,2.9rem)] font-bold leading-none tracking-[-0.04em]">{s.title}</p>
          <p className="mt-4 leading-relaxed text-fg-2">{s.what}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export default function PathSteps() {
  return (
    <Sheet>
      <section className="section" aria-labelledby="path">
        <div className="shell">
          <h2 id="path" className="t-h2 max-w-[16ch]">From intern to <span className="text-red">teammate.</span></h2>
          <p className="t-lead mb-14 mt-6 max-w-xl">Every internship is in {ROLE_PLACE} and follows the same path.</p>
          <Path />
        </div>
      </section>
    </Sheet>
  );
}
