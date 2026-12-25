import { MICROSOFT_GUIDES } from './microsoft';
import { DATA_GUIDES } from './data';
import { CLOUD_GUIDES } from './cloud';
import { AI_GUIDES } from './ai';
import { PRODUCT_GUIDES } from './products';
import type { Guide } from './types';

export type { Guide } from './types';

const [fabric, ...restData] = DATA_GUIDES;
export const GUIDES: Guide[] = [fabric, ...MICROSOFT_GUIDES, ...restData, ...CLOUD_GUIDES, ...AI_GUIDES, ...PRODUCT_GUIDES];
export const TOPICS = ['Microsoft 365', 'Data and Fabric', 'Cloud', 'Security', 'AI'] as const;
export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidesFor = (href: string) => GUIDES.filter((g) => g.service.href === href);
export const readingMinutes = (g: Guide) => Math.max(3, Math.round(`${g.answer} ${g.body}`.split(/\s+/).length / 220));
export const guideDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}`;
};
