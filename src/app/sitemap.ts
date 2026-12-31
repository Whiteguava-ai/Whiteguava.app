import type { MetadataRoute } from 'next';
import { SERVICES } from '@/data/services';
import { FOCUS } from '@/data/focus';
import { INDUSTRIES } from '@/data/industries';
import { GUIDES } from '@/data/guides';
import { TOOLS, TOOLS_UPDATED } from '@/data/tools';
import { ROLES, ROLES_POSTED } from '@/data/roles';
import { PRODUCTS, productPath } from '@/data/products';
import { CASE_STUDIES } from '@/data/case-studies';
import { absolute } from '@/lib/seo';

const UPDATED = new Date('2026-12-24');
const LATEST = new Date('2026-12-31');
/** Pages whose text changed on 31 December. Move a page here only when its content really changes. */
const CHANGED = new Set([...FOCUS.map((f) => f.slug), '/microsoft', '/services', '/', '/about', '/faq', '/how-we-work', '/case-studies', '/blog', '/tools', 'ai-automation', 'whatsapp-ai', 'custom-erp-development', 'crm-development']);

export default function sitemap(): MetadataRoute.Sitemap {
  const core: [string, number][] = [
    ['/', 1],
    ['/services', 0.9],
    ['/microsoft', 0.9],
    ['/industries', 0.8],
    ['/ai-agents', 0.8],
    ['/inventory-ai', 0.8],
    ['/book-consultation', 0.8],
    ['/blog', 0.8],
    ['/tools', 0.9],
    ['/global', 0.8],
    ['/about', 0.6],
    ['/how-we-work', 0.6],
    ['/faq', 0.6],
    ['/guava', 0.9],
    ['/case-studies', 0.7],
    ['/careers', 0.6],
    ['/support', 0.4],
    ['/privacy', 0.2],
    ['/terms', 0.2],
  ];
  return [
    ...core.map(([p, priority]) => ({ url: absolute(p), lastModified: CHANGED.has(p) ? LATEST : p === '/guava' ? new Date('2026-12-28') : UPDATED, priority })),
    ...SERVICES.map((s) => ({ url: absolute(`/services/${s.slug}`), lastModified: UPDATED, priority: 0.9 })),
    ...FOCUS.map((f) => ({ url: absolute(`/services/${f.slug}`), lastModified: CHANGED.has(f.slug) ? LATEST : new Date('2026-12-25'), priority: 0.9 })),
    ...PRODUCTS.map((p) => ({ url: absolute(productPath(p.slug)), lastModified: new Date('2026-12-28'), priority: p.ready ? 0.8 : 0.5 })),
    ...CASE_STUDIES.map((c) => ({ url: absolute(c.path), lastModified: new Date(c.published), priority: 0.8 })),
    ...INDUSTRIES.map((i) => ({ url: absolute(`/industries/${i.slug}`), lastModified: UPDATED, priority: 0.7 })),
    ...ROLES.map((r) => ({ url: absolute(`/careers/${r.slug}`), lastModified: new Date(r.posted ?? ROLES_POSTED), priority: 0.6 })),
    ...TOOLS.map((t) => ({ url: absolute(`/tools/${t.slug}`), lastModified: new Date(t.updated ?? TOOLS_UPDATED), priority: 0.9 })),
    ...GUIDES.map((g) => ({ url: absolute(`/blog/${g.slug}`), lastModified: new Date(g.updated), priority: 0.8 })),
  ];
}
