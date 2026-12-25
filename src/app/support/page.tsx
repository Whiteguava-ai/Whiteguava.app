import type { Metadata } from 'next';
import Link from 'next/link';
import Sheet from '@/components/thread/Sheet';
import Brief from '@/components/brief/Brief';
import JsonLd from '@/components/seo/JsonLd';
import { CONTACT_EMAILS, LEGAL_ENTITY } from '@/lib/site';
import { breadcrumbSchema, graph, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Client Support',
  description: 'Existing WhiteGuava clients can submit a support request for cloud, Microsoft 365, data, security, managed services or AI agents.',
  path: '/support',
});

export default function SupportPage() {
  const a = LEGAL_ENTITY.address;
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: 'Support', path: '/support' }]))} />
      <Brief kind="support" />
      <Sheet className="rounded-b-none md:rounded-b-none">
        <section className="section">
          <div className="shell grid gap-12 md:grid-cols-3">
            <div>
              <h2 className="t-h3">Email</h2>
              <ul className="mt-5 space-y-2">
                {CONTACT_EMAILS.map((e) => <li key={e}><a href={`mailto:${e}`} className="font-semibold text-red hover:underline lg:text-lg">{e}</a></li>)}
              </ul>
            </div>
            <div>
              <h2 className="t-h3">Office</h2>
              <address className="mt-5 not-italic leading-relaxed text-fg-2">
                {LEGAL_ENTITY.name}
                <br />
                {a.street}
                <br />
                {a.locality}, {a.region} {a.postalCode}
                <br />
                {a.country}
              </address>
            </div>
            <div>
              <h2 className="t-h3">Not a client yet?</h2>
              <p className="mt-5 leading-relaxed text-fg-2">Tell us what you need and see a first plan in seconds.</p>
              <Link href="/book-consultation" className="mt-4 inline-block font-semibold text-red hover:underline lg:text-lg">Plan your project</Link>
            </div>
          </div>
        </section>
      </Sheet>
    </>
  );
}
