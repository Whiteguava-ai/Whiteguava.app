import Image from 'next/image';
import Link from 'next/link';
import { FOCUS } from '@/data/focus';
import { CONTACT_EMAILS, LEGAL_ENTITY, LEGAL_LINKS, NAV, SOCIAL_PROFILES, TRADEMARK_NOTICE, microsoftPartnerLine } from '@/lib/site';

export default function Footer() {
  const a = LEGAL_ENTITY.address;
  return (
    <footer className="relative bg-bg-2">
      <div className="shell grid gap-12 pb-16 pt-20 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.45fr_repeat(5,1fr)]">
        <div className="max-w-xs">
          <Image src="/brand/whiteguava-logo.png" alt="WhiteGuava" width={190} height={44} className="h-11 w-auto" />
          <address className="mt-7 not-italic leading-relaxed text-fg-2">
            {LEGAL_ENTITY.name}
            <br />
            {a.street}
            <br />
            {a.locality}, {a.region} {a.postalCode}, {a.country}
          </address>
          <ul className="mt-5 space-y-1">
            {LEGAL_ENTITY.phones.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`} className="font-semibold hover:text-red">{p.display}</a></li>
            ))}
            {CONTACT_EMAILS.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="font-semibold text-red hover:underline">{e}</a>
              </li>
            ))}
          </ul>
        </div>
        {NAV.map((g) => (
          <div key={g.label}>
            <p className="font-bold">{g.label}</p>
            <ul className="mt-5 space-y-3">
              {g.children?.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-fg-2 transition-colors hover:text-red">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="shell">
        <nav aria-label="Popular services" className="pb-10">
          <p className="font-bold">Popular services</p>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2.5">
            {FOCUS.map((f) => (
              <li key={f.slug}><Link href={`/services/${f.slug}`} className="text-fg-2 transition-colors hover:text-red">{f.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-5 border-t border-line py-7 text-sm text-fg-2 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 {LEGAL_ENTITY.name}, LLPIN {LEGAL_ENTITY.llpin}, registered with limited liability{LEGAL_ENTITY.gstin && `. GSTIN ${LEGAL_ENTITY.gstin}`}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-red">{l.label}</Link></li>
            ))}
            {SOCIAL_PROFILES.map((s) => (
              <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-red">{s.name}</a></li>
            ))}
          </ul>
        </div>
        <p className="pb-10 text-xs leading-relaxed text-fg-3">{microsoftPartnerLine()}. {TRADEMARK_NOTICE}</p>
      </div>
    </footer>
  );
}
