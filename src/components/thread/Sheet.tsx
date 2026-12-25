import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { cue } from './cue';

/** Solid white page that slides over the ribbon, for reading, forms and lists. */
export default function Sheet({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div {...cue('rest')} className={cn('relative overflow-clip rounded-[2.5rem] bg-white shadow-[0_-40px_90px_-50px_rgb(23_25_29/0.25)] md:rounded-[3.5rem]', className)}>
      {children}
    </div>
  );
}
