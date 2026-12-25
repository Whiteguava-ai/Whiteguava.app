import { cn } from '@/lib/cn';

/** Empty box the ribbon fits itself into. */
export default function Slot({ className }: { className?: string }) {
  return <div data-slot aria-hidden className={cn('pointer-events-none', className)} />;
}
