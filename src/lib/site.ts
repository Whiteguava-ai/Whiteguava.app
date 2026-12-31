/**
 * Site-wide facts. Everything public about the company lives here so the
 * footer, schema, assistant and pages never disagree.
 */

export const SITE_URL = 'https://www.thewhiteguava.in';
export const SITE_NAME = 'WhiteGuava';
export const SITE_LOCALE = 'en_IN';
export const SITE_LANG = 'en-IN';
export const SITE_TAGLINE = 'Cloud, Data and AI for Indian enterprise';
export const SITE_DESCRIPTION =
  'WhiteGuava is a cloud, data and AI services company in Bengaluru. We deliver Microsoft 365 and Copilot, Azure and AWS cloud, Microsoft Fabric and Power BI, AI and WhatsApp automation, custom ERP and CRM, security and managed support for businesses across India.';

export const BRAND_ALTERNATE_NAMES = ['White Guava', 'WhiteGuava AI Labs', 'thewhiteguava'];
export const BRAND_KNOWS_ABOUT = [
  'Microsoft 365',
  'Microsoft Copilot',
  'Microsoft Azure',
  'Amazon Web Services',
  'Microsoft Fabric',
  'Power BI',
  'Azure Databricks',
  'Azure AI Foundry',
  'Microsoft Defender',
  'Microsoft Purview',
  'Microsoft Entra ID',
  'Cloud migration',
  'Managed IT services',
  'Microsoft licensing',
  'Cloud Solution Provider programme',
  'Azure managed services',
  'Microsoft Intune',
  'Backup and disaster recovery',
  'AI agents',
  'AI automation',
  'WhatsApp automation',
  'Custom ERP development',
  'CRM development',
  'Inventory forecasting',
];

/**
 * Microsoft partner status. While 'joining', the site must not call WhiteGuava
 * a Microsoft Partner, show partner badges or official Microsoft logos, or say
 * it bills Microsoft licences. Flip to 'active' only when enrolment completes.
 */
export const MICROSOFT_PARTNERSHIP = {
  status: 'active' as 'joining' | 'active',
  program: 'Microsoft AI Cloud Partner Program',
  model: 'Cloud Solution Provider (CSP) indirect reseller',
} as const;

export const msActive = () => MICROSOFT_PARTNERSHIP.status === 'active';

export function microsoftPartnerLine(): string {
  return msActive()
    ? `Microsoft ${MICROSOFT_PARTNERSHIP.model}, enrolled in the ${MICROSOFT_PARTNERSHIP.program}`
    : `Joining the ${MICROSOFT_PARTNERSHIP.program} as a ${MICROSOFT_PARTNERSHIP.model}`;
}

/** Answer to "Are you a Microsoft Partner?", used by every page that asks it. */
export function microsoftPartnerAnswer(): string {
  return msActive()
    ? `Yes. WhiteGuava is enrolled in the ${MICROSOFT_PARTNERSHIP.program} as a ${MICROSOFT_PARTNERSHIP.model}.`
    : `We are joining the ${MICROSOFT_PARTNERSHIP.program} as a ${MICROSOFT_PARTNERSHIP.model}. We will update this answer once enrolment is complete.`;
}

export const TRADEMARK_NOTICE =
  'Microsoft, Microsoft 365, Azure, Copilot, Teams, SharePoint, Fabric, Power BI, Entra, Intune, Defender and Purview are trademarks of the Microsoft group of companies. AWS and Amazon Web Services are trademarks of Amazon.com, Inc. or its affiliates. Databricks is a trademark of Databricks, Inc. GitHub is a trademark of GitHub, Inc. WhiteGuava is an independent company and is not affiliated with or endorsed by these companies beyond any partner relationship stated on this site.';

export const CONTACT_EMAILS = ['admin@thewhiteguava.in', 'murugavelj@thewhiteguava.in'] as const;
/** Job applications only. */
export const CAREERS_EMAIL = 'hr@thewhiteguava.in';

export const SOCIAL_PROFILES = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/whiteguava' },
  { name: 'Instagram', href: 'https://www.instagram.com/thewhiteguava.in/' },
  { name: 'X', href: 'https://x.com/wearewhiteguava' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61593178927500' },
] as const;
export const SOCIAL_LINKS = SOCIAL_PROFILES.map((p) => p.href);

export const INDEXNOW_KEY = '7b078e44e357d0248f0dffd5d8a3a5d2';

/** Registered legal entity (MCA Certificate of Incorporation, 2 Dec 2026). */
export const LEGAL_ENTITY = {
  name: 'WhiteGuava AI Labs LLP',
  /** The LLP's registration number. An LLP has no CIN; that is for companies. */
  llpin: 'ADE-6774',
  /** Fill in after GST registration; the footer and About page then show it. */
  gstin: '' as string,
  incorporated: '2026-12-02',
  address: {
    street: '61, Prestige Bagamane Temple Bells, Sharadhamba School Road, Rajarajeshwari Nagar',
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560098',
    countryCode: 'IN',
    country: 'India',
  },
  phones: [{ label: 'Office', display: '+91 78927 92850', tel: '+917892792850' }],
} as const;

export type NavLink = { href: string; label: string; note?: string };

export const NAV: { label: string; href: string; children?: NavLink[] }[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      { href: '/microsoft', label: 'Microsoft partner', note: 'Licences, setup and support' },
      { href: '/services/workplace-productivity', label: 'Workplace Productivity', note: 'Microsoft 365 and Copilot' },
      { href: '/services/cloud-infrastructure', label: 'Cloud Infrastructure', note: 'Azure and AWS' },
      { href: '/services/data-ai', label: 'Data and AI', note: 'Fabric, Databricks, Power BI' },
      { href: '/services/security', label: 'Security', note: 'Identity, devices and data' },
      { href: '/services/managed-support', label: 'Managed Support', note: 'Run, monitor, improve' },
      { href: '/services/cloud-marketplace', label: 'Cloud Marketplace', note: 'Microsoft and AWS' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { href: '/industries/manufacturing', label: 'Manufacturing' },
      { href: '/industries/retail', label: 'Retail and D2C' },
      { href: '/industries/healthcare', label: 'Healthcare' },
      { href: '/industries/bfsi', label: 'BFSI' },
    ],
  },
  {
    label: 'Platforms',
    href: '/ai-agents',
    children: [
      { href: '/guava', label: 'Guava products', note: 'CRM, ERP, HR and more' },
      { href: '/guava/kite', label: 'Guava Kite', note: 'LinkedIn posts with AI' },
      { href: '/ai-agents', label: 'AI Agent Studio', note: 'Ready-to-deploy agents' },
      { href: '/inventory-ai', label: 'Inventory Intelligence', note: 'Forecasting on Azure and Fabric' },
    ],
  },
  {
    label: 'Free tools',
    href: '/tools',
    children: [
      { href: '/tools/microsoft-365-health-check', label: 'Microsoft 365 health check', note: 'What to fix first' },
      { href: '/tools/microsoft-365-license-calculator', label: 'Microsoft 365 licenses', note: 'Find the right plan' },
      { href: '/tools/subnet-calculator', label: 'Subnet calculator', note: 'Azure and AWS rules' },
      { href: '/tools/email-signature-generator', label: 'Email signature', note: 'Outlook and Gmail' },
      { href: '/tools/dmarc-checker', label: 'DMARC checker', note: 'Stop fake email' },
      { href: '/tools/email-header-analyzer', label: 'Email header analyzer', note: 'Spot a fake' },
      { href: '/tools/microsoft-tenant-id-lookup', label: 'Tenant ID lookup', note: 'From any domain' },
      { href: '/tools/uptime-calculator', label: 'Uptime calculator', note: 'SLA to minutes' },
      { href: '/tools', label: 'See all tools', note: 'SPF, DKIM, MX and more' },
    ],
  },
  { label: 'Company', href: '/about', children: [
    { href: '/blog', label: 'Guides and prices' },
    { href: '/about', label: 'About WhiteGuava' },
    { href: '/how-we-work', label: 'How we work' },
    { href: '/case-studies', label: 'Case studies' },
    { href: '/global', label: 'Outside India' },
    { href: '/careers', label: 'Careers' },
    { href: '/faq', label: 'FAQ' },
    { href: '/support', label: 'Client support' },
  ] },
];

export const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
] as const;
