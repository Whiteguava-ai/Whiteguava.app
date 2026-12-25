'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * True once the element enters (or has already scrolled past) the viewport.
 * IntersectionObserver plus a scroll fallback, so content can never stay hidden.
 */
export function useInView<T extends Element>(margin = '0px 0px -10% 0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && hit(), { rootMargin: margin });
    const stop = () => {
      io.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
    const hit = () => {
      if (done) return;
      done = true;
      setInView(true);
      stop();
    };
    function check() {
      if (el!.getBoundingClientRect().top < window.innerHeight * 0.92) hit();
    }
    io.observe(el);
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    const raf = requestAnimationFrame(check);
    return () => {
      cancelAnimationFrame(raf);
      stop();
    };
  }, [margin]);
  return [ref, inView] as const;
}
