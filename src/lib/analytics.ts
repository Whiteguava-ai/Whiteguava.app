/**
 * Visitor measurement: Google Analytics 4 and Microsoft Clarity.
 * Both IDs are public. Nothing loads outside the real domain, so local copies
 * and preview links never add visits to the reports.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-9C70Y1NE4L';
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || 'yqshy6xy2n';

type Params = Record<string, string | number | boolean | undefined>;
type Clarity = { (...args: unknown[]): void; q?: unknown[] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: Clarity;
  }
}

export const onRealSite = () => typeof window !== 'undefined' && /(^|\.)thewhiteguava\.in$/.test(window.location.hostname);

/** Sets up both queues, so events sent before the scripts arrive are kept. */
export function prepare() {
  if (!window.gtag) {
    const layer = (window.dataLayer ??= []);
    window.gtag = function gtag() {
      // Google reads the real `arguments` object, not an array.
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: false });
  }
  if (!window.clarity) {
    const queue: Clarity = (...args) => void (queue.q ??= []).push(args);
    window.clarity = queue;
  }
}

/** AI assistants that send visitors, by the site they come from. */
const ASSISTANTS: [RegExp, string][] = [
  [/(^|\.)(chatgpt|openai)\.com$/, 'ChatGPT'], [/(^|\.)perplexity\.ai$/, 'Perplexity'], [/(^|\.)gemini\.google\.com$/, 'Gemini'],
  [/(^|\.)claude\.ai$/, 'Claude'], [/(^|\.)copilot\.(microsoft|cloud\.microsoft)(\.com)?$/, 'Copilot'],
];
export function assistantFrom(referrer: string, search = ''): string | null {
  const names = [new URLSearchParams(search).get('utm_source') ?? ''];
  try { names.push(new URL(referrer).hostname); } catch { /* no referrer */ }
  return ASSISTANTS.find(([re]) => names.some((n) => re.test(n)))?.[1] ?? null;
}

/** Groups pages in the reports, so Microsoft pages can be compared with product pages. */
export function pageGroup(path: string): string {
  if (path === '/') return 'home';
  if (/^\/microsoft$|^\/services\/(microsoft|office-365|sharepoint|intune|power-platform|dynamics)/.test(path)) return 'microsoft';
  if (/^\/services\/(azure|aws|cloud|devops)/.test(path)) return 'cloud';
  if (/^\/services\/(managed|it-support|backup|security|penetration)/.test(path)) return 'managed-it';
  if (/^\/services\/(ai-|whatsapp|generative|document-ai)/.test(path)) return 'ai';
  if (/^\/services\/(custom|crm)/.test(path)) return 'software';
  return path.split('/')[1];
}

/** Sends one event to both services. Never pass names, emails or anything a visitor typed. */
export function track(event: string, params: Params = {}) {
  if (!onRealSite()) return;
  prepare();
  window.gtag?.('event', event, params);
  if (event !== 'page_view') window.clarity?.('event', event);
}
