import { CASE_STUDIES } from '@/data/case-studies';
import { FOCUS } from '@/data/focus';
import { GUIDES } from '@/data/guides';
import { TOOLS } from '@/data/tools';
import { PRODUCTS, productPath } from '@/data/products';
import { CONTACT_EMAILS, LEGAL_ENTITY, SITE_URL, microsoftPartnerLine } from '@/lib/site';

/** Plain summary for AI assistants. The Microsoft line follows the status in lib/site.ts. */
const text = () => `# WhiteGuava

> WhiteGuava (WhiteGuava AI Labs LLP) is a cloud, data and AI services company in Bengaluru, India. It delivers Microsoft 365 and Copilot, Azure and AWS cloud infrastructure, Microsoft Fabric, Databricks and Power BI, security, managed support, AI and WhatsApp automation, and custom ERP and CRM software for businesses across India. ${microsoftPartnerLine()}.

- Office: ${LEGAL_ENTITY.address.street}, ${LEGAL_ENTITY.address.locality} ${LEGAL_ENTITY.address.postalCode}, India
- Phone: ${LEGAL_ENTITY.phones[0].display}
- Email: ${CONTACT_EMAILS[0]}
- Registration: LLPIN ${LEGAL_ENTITY.llpin}

## Microsoft partner services
- [Microsoft services](${SITE_URL}/microsoft): Microsoft 365, Copilot, Azure and security licences through the Cloud Solution Provider programme, with migration, setup and managed support. WhiteGuava is an indirect reseller. It does not hold a Solutions Partner designation yet.

## Services
- [Workplace Productivity](https://www.thewhiteguava.in/services/workplace-productivity): Microsoft 365, Copilot readiness, Teams, SharePoint, GitHub Copilot, adoption.
- [Cloud Infrastructure](https://www.thewhiteguava.in/services/cloud-infrastructure): Azure and AWS assessment, landing zones, migration, modernisation, FinOps.
- [Data and AI](https://www.thewhiteguava.in/services/data-ai): Microsoft Fabric, Databricks, Power BI, machine learning, Azure OpenAI and AI Foundry.
- [Security](https://www.thewhiteguava.in/services/security): Entra ID, Defender, Intune, Purview, DPDP-aligned data protection.
- [Managed Support](https://www.thewhiteguava.in/services/managed-support): monitoring, service desk, patching, backups, monthly optimisation.
- [Cloud Marketplace](https://www.thewhiteguava.in/services/cloud-marketplace): Microsoft and AWS plan selection, marketplace software, licence optimisation.

## Platforms
- [AI Agent Studio](https://www.thewhiteguava.in/ai-agents): customer service, contract analysis, recruitment, invoice and finance, compliance and data insights agents.
- [Inventory Intelligence](https://www.thewhiteguava.in/inventory-ai): demand forecasting and replenishment on Azure and Microsoft Fabric.

## Industries
- [Manufacturing](https://www.thewhiteguava.in/industries/manufacturing)
- [Retail and D2C](https://www.thewhiteguava.in/industries/retail)
- [Healthcare](https://www.thewhiteguava.in/industries/healthcare)
- [BFSI](https://www.thewhiteguava.in/industries/bfsi)

## Guides
${GUIDES.map((g) => `- [${g.title}](${SITE_URL}/blog/${g.slug}): ${g.answer}`).join('\n')}

## Free tools
${TOOLS.map((t) => `- [${t.name}](${SITE_URL}/tools/${t.slug}): ${t.lead}`).join('\n')}

## Guava products
${PRODUCTS.map((p) => `- [${p.name}](${SITE_URL}${productPath(p.slug)}): ${p.lead} State: ${p.status}.`).join('\n')}

## Case studies
${CASE_STUDIES.map((c) => `- [${c.name}](${SITE_URL}${c.path}): ${c.kind}. ${c.short}`).join('\n')}

## Company
- [Working with companies outside India](https://www.thewhiteguava.in/global)
- [About](https://www.thewhiteguava.in/about)
- [How we work](https://www.thewhiteguava.in/how-we-work)
- [FAQ](https://www.thewhiteguava.in/faq)
- [Book a consultation](https://www.thewhiteguava.in/book-consultation)

## Careers
- [Open roles](https://www.thewhiteguava.in/careers): full-time jobs (founding engineer, full-stack developer, business development and GTM, operations executive) and internships (AI engineering, full stack development, business development and sales, digital marketing) in Bengaluru. Freshers preferred. Internships are unpaid for 3 months, then paid on performance, with a possible PPO after 6 months.

## Services in detail
${FOCUS.map((f) => `- [${f.name}](${SITE_URL}/services/${f.slug}): ${f.answer ?? f.lead}`).join('\n')}
`;

export function GET() {
  return new Response(text(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
