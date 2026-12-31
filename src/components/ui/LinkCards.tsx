import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** Plain cards for a list of pages: a label, a name, one line and where it stands. */
export default function LinkCards({ items, as: H = 'h3' }: { items: { href: string; label: string; name: string; body: string; status: string }[]; as?: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href} className="group flex h-full flex-col rounded-[2rem] bg-bg-2 p-7 transition-colors duration-300 hover:bg-red hover:text-white">
            <p className="font-medium text-fg-2 transition-colors duration-300 group-hover:text-white">{x.label}</p>
            <H className="mt-2 text-[1.7rem] font-bold leading-tight tracking-[-0.035em]">{x.name}</H>
            <p className="mb-7 mt-3 leading-relaxed text-fg-2 transition-colors duration-300 group-hover:text-white">{x.body}</p>
            <p className="mt-auto flex items-center justify-between gap-4 font-semibold">
              {x.status}
              <ArrowRight className="size-5 shrink-0 text-red transition-all duration-500 group-hover:translate-x-1 group-hover:text-white" strokeWidth={2.4} />
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
