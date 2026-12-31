import { INDUSTRY_LOOK, SERVICE_LOOK, type ShapeName } from '@/components/thread/cue';
import { FOCUS } from '@/data/focus';
import { CASE_STUDIES } from '@/data/case-studies';
import { PRODUCTS, productPath } from '@/data/products';
import { GUIDES, type Guide } from '@/data/guides';
import { INDUSTRIES } from '@/data/industries';
import { ROLES } from '@/data/roles';
import { SERVICES } from '@/data/services';
import { TOOLS } from '@/data/tools';
import { shareKey } from './seo';

/** The words and ribbon form on the picture shown when a page is shared on WhatsApp, LinkedIn, X or Teams. */
export type ShareCard = { title: string; kicker: string; shape: ShapeName };

const TOPIC_SHAPE: Record<Guide['topic'], ShapeName> = { 'Microsoft 365': 'folds', 'Data and Fabric': 'wave', Cloud: 'helix', Security: 'sphere', AI: 'mind', 'Business software': 'coins' };

const pages: [string, ShareCard][] = [
  ['/', { title: 'Cloud, data and AI that move business forward.', kicker: 'Bengaluru, India', shape: 'knot' }],
  ['/services', { title: 'Cloud, data, AI and security services.', kicker: 'Services', shape: 'helix' }],
  ['/industries', { title: 'Solutions shaped by how your industry works.', kicker: 'Industries', shape: 'gears' }],
  ['/ai-agents', { title: 'Ready-to-deploy AI agents for everyday work.', kicker: 'AI agents', shape: 'mind' }],
  ['/inventory-ai', { title: 'Know what will run out before it does.', kicker: 'Inventory AI', shape: 'crate' }],
  ['/book-consultation', { title: 'Talk to someone who can actually build it.', kicker: 'Free consultation', shape: 'bubble' }],
  ['/blog', { title: 'Straight answers, with prices in rupees.', kicker: 'Guides', shape: 'book' }],
  ['/tools', { title: 'Free tools for busy IT teams.', kicker: 'Free tools', shape: 'crate' }],
  ['/global', { title: 'A cloud team in India, for companies anywhere.', kicker: 'Outside India', shape: 'sphere' }],
  ['/about', { title: 'Technology that makes business simpler.', kicker: 'About us', shape: 'infinity' }],
  ['/how-we-work', { title: 'Seven steps from first call to steady state.', kicker: 'How we work', shape: 'steps' }],
  ['/microsoft', { title: 'Your Microsoft partner, with engineers attached.', kicker: 'Microsoft services', shape: 'folds' }],
  ['/guava', { title: 'Business software you own.', kicker: 'Guava products', shape: 'crate' }],
  ['/case-studies', { title: 'Our work, and where it stands.', kicker: 'Case studies', shape: 'arches' }],
  ...CASE_STUDIES.map((c): [string, ShareCard] => [c.path, { title: c.title, kicker: c.kind, shape: c.shape }]),
  ...PRODUCTS.map((p): [string, ShareCard] => [productPath(p.slug), { title: p.title, kicker: p.name, shape: p.shape }]),
  ['/faq', { title: 'Everything you wanted to ask.', kicker: 'Questions', shape: 'question' }],
  ['/careers', { title: 'Do the best work of your career with us.', kicker: 'Careers', shape: 'arches' }],
  ['/support', { title: 'Tell us what is wrong. We will take it from here.', kicker: 'Support', shape: 'buoy' }],
  ['/privacy', { title: 'Privacy Policy', kicker: 'Legal', shape: 'folds' }],
  ['/terms', { title: 'Terms of Service', kicker: 'Legal', shape: 'folds' }],
  ...SERVICES.map((s): [string, ShareCard] => [`/services/${s.slug}`, { title: s.headline, kicker: s.name, shape: SERVICE_LOOK[s.slug].shape }]),
  ...FOCUS.map((f): [string, ShareCard] => [`/services/${f.slug}`, { title: f.title, kicker: f.name, shape: f.shape }]),
  ...INDUSTRIES.map((i): [string, ShareCard] => [`/industries/${i.slug}`, { title: i.headline, kicker: i.name, shape: INDUSTRY_LOOK[i.slug].shape }]),
  ...ROLES.map((r): [string, ShareCard] => [`/careers/${r.slug}`, { title: r.title, kicker: r.type === 'INTERN' ? 'Internship' : 'Job', shape: r.shape }]),
  ...TOOLS.map((t): [string, ShareCard] => [`/tools/${t.slug}`, { title: t.name, kicker: 'Free tool', shape: t.shape }]),
  ...GUIDES.map((g): [string, ShareCard] => [`/blog/${g.slug}`, { title: g.title, kicker: 'Guide', shape: TOPIC_SHAPE[g.topic] }]),
];

export const SHARE_CARDS = new Map(pages.map(([path, card]) => [shareKey(path), card]));
