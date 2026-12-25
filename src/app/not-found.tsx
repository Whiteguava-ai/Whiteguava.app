import type { Metadata } from 'next';
import Button from '@/components/ui/Button';
import Slot from '@/components/thread/Slot';
import { cue } from '@/components/thread/cue';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page has moved or never existed.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section {...cue('mind')} className="relative grid min-h-svh place-items-center pb-16 pt-28 text-center">
      <div className="shell">
        <div className="flex items-center justify-center text-[clamp(8rem,27vw,26rem)] font-bold leading-[0.8] tracking-[-0.05em]" aria-hidden>
          4<Slot className="mx-[0.03em] size-[0.8em]" />4
        </div>
        <h1 className="t-h2 mt-10">This page has moved or never existed.</h1>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/services" variant="white">Explore services</Button>
        </div>
      </div>
    </section>
  );
}
