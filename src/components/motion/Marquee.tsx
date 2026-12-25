import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Seamless CSS marquee; children are duplicated for the loop. */
export default function Marquee({ children, className, duration = 45, reverse }: { children: ReactNode; className?: string; duration?: number; reverse?: boolean }) {
  return (
    <div className={cn('flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]', className)}>
      <div
        className="flex w-max shrink-0 animate-marquee items-center hover:[animation-play-state:paused]"
        style={{ ['--marquee-duration' as string]: `${duration}s`, animationDirection: reverse ? 'reverse' : undefined }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
