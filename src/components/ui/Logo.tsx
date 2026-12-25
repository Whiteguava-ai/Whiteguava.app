import { cn } from '@/lib/cn';

/** Product logo from /public/logos. Pass `alt` only when no text label sits beside it. */
export default function Logo({ name, alt = '', className }: { name: string; alt?: string; className?: string }) {
  // Pre-rendered from the SVGs: painting those live stalls the first scroll while the GPU compiles their masks and gradients.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/logos/${name}.webp`} alt={alt} width={32} height={32} decoding="async" className={cn('size-8 object-contain', className)} />;
}
