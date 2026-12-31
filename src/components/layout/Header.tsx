'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BadgeCheck, Bot, ClipboardCheck, Boxes, Calculator, Fingerprint, LayoutGrid, MailSearch, Network, PenLine, ShieldAlert, Timer, ChevronDown, Factory, HeartPulse, Landmark, ShieldCheck, Headset, ShoppingBag, ShoppingCart, type LucideIcon } from 'lucide-react';
import { NAV } from '@/lib/site';
import { cn } from '@/lib/cn';
import Logo from '@/components/ui/Logo';

const MARKS: Record<string, string | LucideIcon> = {
  '/microsoft': BadgeCheck,
  '/tools/microsoft-365-health-check': ClipboardCheck,
  '/services/workplace-productivity': 'microsoft',
  '/services/cloud-infrastructure': 'azure',
  '/services/data-ai': 'powerbi',
  '/services/security': ShieldCheck,
  '/services/managed-support': Headset,
  '/services/cloud-marketplace': ShoppingCart,
  '/industries/manufacturing': Factory,
  '/industries/retail': ShoppingBag,
  '/industries/healthcare': HeartPulse,
  '/industries/bfsi': Landmark,
  '/ai-agents': Bot,
  '/inventory-ai': Boxes,
  '/tools/microsoft-365-license-calculator': Calculator,
  '/tools/subnet-calculator': Network,
  '/tools/email-signature-generator': PenLine,
  '/tools/dmarc-checker': ShieldAlert,
  '/tools/email-header-analyzer': MailSearch,
  '/tools/microsoft-tenant-id-lookup': Fingerprint,
  '/tools/uptime-calculator': Timer,
  '/tools': LayoutGrid,
};

function Mark({ href }: { href: string }) {
  const M = MARKS[href];
  if (!M) return null;
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-bg-2 transition-colors group-hover:bg-white group-hover:shadow-[var(--shadow-soft)]">
      {typeof M === 'string' ? <Logo name={M} className="size-6" /> : <M className="size-5 text-red" />}
    </span>
  );
}

/** Floating white pill. Dropdown cards on desktop, full sheet on mobile. */
export default function Header() {
  const pathname = usePathname();
  const [panel, setPanel] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  // Close menus on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setPanel(null);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setPanel(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-[80] md:top-5">
        <div className="shell">
          <div className="flex h-16 items-center justify-between gap-2 xl:gap-4 rounded-full bg-white pl-5 pr-2.5 shadow-[0_0_0_1px_rgb(23_25_29/0.06),0_16px_40px_-18px_rgb(23_25_29/0.28)] md:h-[4.5rem] md:pl-8 md:pr-3.5">
            <Link href="/" aria-label="WhiteGuava home" className="shrink-0">
              <Image src="/brand/whiteguava-logo.png" alt="WhiteGuava" width={168} height={39} priority className="h-8 w-auto md:h-[2.4rem]" />
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center">
                {NAV.map((item, i) => {
                  const active = pathname.startsWith(item.href) || item.children?.some((c) => pathname === c.href);
                  const cols = (item.children?.length ?? 0) > 5;
                  return (
                    <li
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setPanel(i)}
                      onMouseLeave={() => setPanel(null)}
                      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPanel(null)}
                    >
                      <Link
                        href={item.href}
                        onFocus={() => setPanel(i)}
                        aria-expanded={panel === i}
                        className={cn('flex h-[4.5rem] items-center gap-1.5 whitespace-nowrap px-2 font-medium min-[1100px]:px-2.5 transition-colors xl:px-5', active || panel === i ? 'text-red' : 'hover:text-red')}
                      >
                        {item.label}
                        <ChevronDown className={cn('size-4 text-red transition-transform duration-300', panel === i && 'rotate-180')} />
                      </Link>
                      <div
                        inert={panel !== i}
                        className={cn(
                          'absolute left-1/2 top-full -translate-x-1/2 pt-2 transition-[opacity,transform] duration-300 ease-[var(--ease-out)]',
                          panel === i ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
                        )}
                      >
                        <ul className={cn('grid gap-1 rounded-[1.75rem] bg-white p-3 shadow-[0_0_0_1px_rgb(23_25_29/0.07),0_40px_70px_-30px_rgb(23_25_29/0.4)]', cols ? 'w-[40rem] grid-cols-2' : 'w-80')}>
                          {item.children?.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-bg-2">
                                <Mark href={c.href} />
                                <span>
                                  <span className="block font-semibold">{c.label}</span>
                                  {c.note && <span className="block text-sm text-fg-3">{c.note}</span>}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/book-consultation" className="hidden h-12 items-center whitespace-nowrap rounded-full bg-red px-5 font-semibold text-white transition-colors hover:bg-red-2 sm:inline-flex xl:px-6">
                Talk to an expert
              </Link>
              <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="grid size-12 place-items-center rounded-full bg-bg-2 lg:hidden">
                <span className="relative block h-3 w-[1.1rem]">
                  <span className={cn('absolute left-0 top-0 h-0.5 w-full rounded bg-fg transition-transform duration-500', open && 'translate-y-[5px] rotate-45')} />
                  <span className={cn('absolute bottom-0 left-0 h-0.5 w-full rounded bg-fg transition-transform duration-500', open && '-translate-y-[5px] -rotate-45')} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        data-lenis-prevent
        className={cn('fixed inset-0 z-[78] overflow-y-auto bg-white pt-24 transition-[opacity,transform] duration-500 ease-[var(--ease-out)] lg:hidden', open ? 'opacity-100' : 'pointer-events-none -translate-y-4 opacity-0')}
      >
        <div className="shell space-y-9 pb-16 pt-4">
          {NAV.map((item) => (
            <div key={item.label}>
              <Link href={item.href} className="text-2xl font-bold tracking-[-0.02em]">{item.label}</Link>
              <ul className="mt-3 grid gap-1 sm:grid-cols-2">
                {item.children?.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="group flex min-h-12 items-center gap-3.5 font-medium text-fg-2">
                      <Mark href={c.href} /> {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/book-consultation" className="flex h-14 items-center justify-center rounded-full bg-red font-semibold text-white">Talk to an expert</Link>
        </div>
      </div>
    </>
  );
}
