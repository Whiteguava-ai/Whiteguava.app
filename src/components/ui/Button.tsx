import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

const VARIANTS = {
  red: 'bg-red text-white hover:bg-red-2 shadow-[0_14px_30px_-12px_rgb(200_16_46/0.6)]',
  white: 'bg-white text-[#17191d] hover:bg-[#f4f5f7]',
  ghost: 'text-fg shadow-[inset_0_0_0_1.5px_var(--color-line-2)] hover:shadow-[inset_0_0_0_1.5px_var(--color-fg)]',
};

export default function Button({ href, children, variant = 'red', className }: { href: string; children: ReactNode; variant?: keyof typeof VARIANTS; className?: string }) {
  return (
    <Link href={href} className={cn('group inline-flex h-14 items-center gap-2.5 rounded-full px-7 text-base font-semibold transition-[background-color,box-shadow] duration-300', VARIANTS[variant], className)}>
      {children}
      <ArrowRight className="size-[1.1rem] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1" strokeWidth={2.4} />
    </Link>
  );
}
