import { SERVICES } from '@/data/services';

/** Shared by the contact scene and /api/plan. */
export type BriefKind = 'project' | 'support';
export type Plan = {
  title: string;
  heard: string;
  area: string;
  steps: { title: string; body: string }[];
  question: { ask: string; options: string[] } | null;
  /** One line in English for our own team, whatever language the visitor used. */
  summary: string;
  by: 'ai' | 'site';
};

export const MIN_WORDS = 8;
export const MAX_WORDS = 600;

export const AREAS: { id: string; name: string; href: string }[] = [
  ...SERVICES.map((s) => ({ id: s.slug, name: s.name, href: `/services/${s.slug}` })),
  { id: 'ai-agents', name: 'AI Agent Studio', href: '/ai-agents' },
  { id: 'inventory-ai', name: 'Inventory Intelligence', href: '/inventory-ai' },
  { id: 'other', name: 'Something else', href: '/services' },
];
export const areaOf = (id: string) => AREAS.find((a) => a.id === id) ?? AREAS[AREAS.length - 1];

const EXTRA: Record<string, [string, string][]> = {
  'ai-agents': [
    ['Pick one job', 'We start with the task that costs your team the most hours, and agree what a good result looks like.'],
    ['Connect it safely', 'The agent is linked to the systems it needs, inside your own Azure or AWS account.'],
    ['Try it with real work', 'A small group uses it first, with a person approving anything that matters.'],
  ],
  'inventory-ai': [
    ['Look at your stock history', 'We check which sales, stock and supplier records you have and how clean they are.'],
    ['Forecast a few items', 'A first model runs on a small group of products, next to the way you plan today.'],
    ['Compare and widen', 'We compare both, then add more products, stores or plants.'],
  ],
  other: [
    ['Listen first', 'A short call about what is happening today, who it affects and what you have tried.'],
    ['Look at what you have', 'We review the systems involved and find the real cause.'],
    ['Agree the first step', 'You get a clear recommendation with scope and cost before any work starts.'],
  ],
};

/** The plan shown when the AI is busy or switched off, taken from our own service pages. */
export function sitePlan(area: string, kind: BriefKind): Plan {
  const s = SERVICES.find((x) => x.slug === area);
  if (kind === 'support')
    return {
      title: 'Here is how we will look into it.', heard: 'We have what you wrote, exactly as you wrote it.', area, question: null, summary: '', by: 'site',
      steps: [
        { title: 'Find who it affects', body: 'We check how many people and which systems are involved, so the right engineer picks it up.' },
        { title: 'Trace the cause', body: 'We look at recent changes, alerts and logs around the time it started.' },
        { title: 'Fix it and tell you why', body: 'You hear what went wrong, what we changed and how to stop it coming back.' },
      ],
    };
  return {
    title: s ? s.headline : 'Here is where we would start.',
    heard: s ? s.summary : 'We have what you wrote, exactly as you wrote it.',
    area, question: null, summary: '', by: 'site',
    steps: s ? s.offerings.slice(0, 3).map((o) => ({ title: o.title, body: o.body })) : (EXTRA[area] ?? EXTRA.other).map(([title, body]) => ({ title, body })),
  };
}
