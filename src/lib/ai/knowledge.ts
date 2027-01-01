import { SERVICES } from '@/data/services';
import { INDUSTRIES } from '@/data/industries';
import { AGENTS, INVENTORY } from '@/data/platforms';
import { HOME_FAQS, PROCESS } from '@/data/company';
import { TOOLS } from '@/data/tools';
import { ROLES, ROLE_PLACE } from '@/data/roles';
import { FOCUS } from '@/data/focus';
import { HOSPEX } from '@/data/hospex';
import { CASE_STUDIES } from '@/data/case-studies';
import { PRODUCTS, productPath } from '@/data/products';
import { GUIDES } from '@/data/guides';
import { LEGAL_ENTITY, SITE_URL, microsoftPartnerLine } from '@/lib/site';

/** Plain-text reference material the assistant is allowed to answer from. */
export function buildKnowledgeBase(): string {
  const a = LEGAL_ENTITY.address;
  const parts: string[] = [];
  parts.push(
    `COMPANY: WhiteGuava (${LEGAL_ENTITY.name}), a cloud, data and AI services company based in ${a.locality}, ${a.region}, India. Serves businesses across India. Partner status: ${microsoftPartnerLine()}. Do not claim Microsoft Partner status, certifications, awards, client names or results beyond what is written here.`,
  );
  parts.push(`CONTACT: Book a consultation at ${SITE_URL}/book-consultation. Existing clients raise support requests at ${SITE_URL}/support.`);

  for (const s of SERVICES) {
    parts.push(
      [
        `SERVICE: ${s.name} (${SITE_URL}/services/${s.slug})`,
        s.summary,
        s.intro,
        `Platforms: ${s.platforms.join(', ')}.`,
        ...s.offerings.map((o) => `- ${o.title}: ${o.body}`),
        ...s.faqs.map((f) => `Q: ${f.q} A: ${f.a}`),
      ].join('\n'),
    );
  }

  parts.push(FOCUS.map((f) => `SERVICE IN DETAIL: ${f.name} (${SITE_URL}/services/${f.slug}): ${f.lead} Covers: ${f.covers.map((c) => c.title).join('; ')}.`).join('\n'));

  for (const i of INDUSTRIES) {
    parts.push([`INDUSTRY: ${i.name} (${SITE_URL}/industries/${i.slug})`, i.intro, ...i.solutions.map((x) => `- ${x.title}: ${x.body}`)].join('\n'));
  }

  parts.push(
    [`PLATFORM: AI Agent Studio (${SITE_URL}/ai-agents). Ready-to-deploy agent templates connected to client systems, deployed on Azure or AWS.`, ...AGENTS.map((g) => `- ${g.name} (${g.fn}): ${g.pitch} Does: ${g.does.join(', ')}.`)].join('\n'),
  );
  parts.push(
    [`PLATFORM: Inventory Intelligence (${SITE_URL}/inventory-ai). AI inventory forecasting on Microsoft Azure and Microsoft Fabric for retail, manufacturing and healthcare.`, ...INVENTORY.pillars.map((p) => `- ${p.title}: ${p.body}`)].join('\n'),
  );
  parts.push(`CLIENT WORK, the only client that may be named: HOSPEX (${SITE_URL}${HOSPEX.path}). ${HOSPEX.short} ${HOSPEX.today}`);
  parts.push(CASE_STUDIES.filter((c) => c.path !== HOSPEX.path).map((c) => `${c.example ? 'EXAMPLE PLAN, never present it as past work or a client' : `CASE STUDY, ${c.kind}, not a client`}: ${c.name} (${SITE_URL}${c.path}). ${c.short} ${c.today}`).join('\n'));
  parts.push(`GUAVA PRODUCTS (${SITE_URL}/guava), our own software. Always give the state, and never promise a date or price:\n${PRODUCTS.map((p) => `- ${p.name}, ${p.short} (${SITE_URL}${productPath(p.slug)}). State: ${p.status}. ${p.lead}`).join('\n')}`);
  parts.push(`HOW WE WORK (${SITE_URL}/how-we-work): ${PROCESS.map((p, i) => `${i + 1}. ${p.title}: ${p.body}`).join(' ')}`);
  parts.push(GUIDES.map((g) => `GUIDE: ${g.title} (${SITE_URL}/blog/${g.slug}): ${g.answer}`).join('\n'));
  parts.push(`FREE TOOLS (${SITE_URL}/tools), no sign-up:\n${TOOLS.map((t) => `- ${t.name} (${SITE_URL}/tools/${t.slug}): ${t.lead}`).join('\n')}`);
  parts.push(`OPEN ROLES (${SITE_URL}/careers), apply on each page:\n${ROLES.map((r) => `- ${r.title} (${SITE_URL}/careers/${r.slug}): ${r.typeLabel}, ${ROLE_PLACE}, pay: ${r.pay}${r.seats ? `, open seats: ${r.seats}` : ''}${r.type === 'INTERN' ? ', a job offer (PPO) is possible after 6 months but not automatic' : ''}. ${r.short}`).join('\n')}`);
  parts.push(`OUTSIDE INDIA (${SITE_URL}/global): the team is in Bengaluru and works remotely for companies in the US, UK, Europe and UAE on licence reviews, migrations, Azure, AWS, data and managed support. It cannot sell Microsoft licences to customers outside India, because Microsoft limits each reseller to its own region.`);
  parts.push(HOME_FAQS.map((f) => `Q: ${f.q} A: ${f.a}`).join('\n'));
  return parts.join('\n\n');
}
