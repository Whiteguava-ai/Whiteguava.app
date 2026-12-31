'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { CLARITY_ID, GA_ID, assistantFrom, onRealSite, pageGroup, prepare, track } from '@/lib/analytics';

const START = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;

function addScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

let loaded = false;

/** Counts page views and clicks to book, write or leave. The scripts wait until the page is ready, so they do not slow it down. */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!onRealSite()) return;
    prepare();
    const assistant = assistantFrom(document.referrer, window.location.search);
    if (assistant) track('ai_referral', { assistant, landing: window.location.pathname });
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = () => {
      START.forEach((e) => window.removeEventListener(e, load));
      window.removeEventListener('load', wait);
      clearTimeout(timer);
    };
    const load = () => {
      stop();
      if (loaded) return;
      loaded = true;
      addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
      addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
    };
    const wait = () => { timer = setTimeout(load, 3000); };
    START.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    if (document.readyState === 'complete') wait();
    else window.addEventListener('load', wait, { once: true });

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      if (!a || !href) return;
      if (href.startsWith('mailto:')) track('contact_click', { method: 'email' });
      else if (href.startsWith('tel:')) track('contact_click', { method: 'phone' });
      else if (href.startsWith('/book-consultation')) track('cta_click', { link_url: href, from: window.location.pathname });
      else if (/^https?:/.test(href) && a.hostname !== window.location.hostname) track('outbound_click', { link_domain: a.hostname });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => {
      stop();
      document.removeEventListener('click', onClick, { capture: true });
    };
  }, []);

  useEffect(() => {
    // Wait a tick, so the new page has set its title.
    const t = setTimeout(() => track('page_view', { page_location: window.location.origin + pathname + window.location.search, page_path: pathname, page_title: document.title, content_group: pageGroup(pathname) }), 50);
    // How far people read: counted once at half way and once near the end.
    const seen = new Set<number>();
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h < 200) return;
      const at = (window.scrollY * 100) / h;
      for (const p of [50, 90]) if (at >= p && !seen.has(p)) { seen.add(p); track('read_depth', { percent: p, page_group: pageGroup(pathname) }); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [pathname]);

  return null;
}
