import Accordion from '@/components/ui/Accordion';
import SplitText from '@/components/motion/SplitText';
import JsonLd from '@/components/seo/JsonLd';
import { faqSchema, graph } from '@/lib/seo';

export default function Faq({ faqs, title = 'Questions, answered.' }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <JsonLd data={graph(faqSchema(faqs))} />
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.9fr]">
        <SplitText id="faq-title" text={title} accent="answered." className="t-h2 max-w-[10ch] lg:sticky lg:top-36 lg:self-start" />
        <Accordion items={faqs} />
      </div>
    </section>
  );
}
