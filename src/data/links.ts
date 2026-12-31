import { getGuide, type Guide } from './guides';
import { TOOLS } from './tools';

/** Which guides explain the job each free tool is used for. Read both ways, so tools and guides lead to each other. */
const TOOL_GUIDES: Record<string, string[]> = {
  'microsoft-365-license-calculator': ['microsoft-365-business-plans-price-india', 'microsoft-copilot-license-cost-india', 'power-bi-pro-price-india'],
  'microsoft-tenant-id-lookup': ['google-workspace-to-microsoft-365-migration', 'microsoft-365-business-plans-price-india'],
  'dmarc-checker': ['google-workspace-to-microsoft-365-migration', 'dpdp-act-compliance-checklist'],
  'mx-lookup': ['google-workspace-to-microsoft-365-migration', 'microsoft-365-vs-google-workspace'],
  'email-signature-generator': ['microsoft-365-vs-google-workspace', 'google-workspace-to-microsoft-365-migration'],
  'spf-checker': ['google-workspace-to-microsoft-365-migration', 'microsoft-365-vs-google-workspace'],
  'dkim-checker': ['google-workspace-to-microsoft-365-migration', 'microsoft-365-vs-google-workspace'],
  'email-header-analyzer': ['dpdp-act-compliance-checklist', 'google-workspace-to-microsoft-365-migration'],
  'subnet-calculator': ['cloud-migration-strategy', 'azure-vs-aws'],
  'software-cost-calculator': ['pay-once-vs-subscription-software', 'whatsapp-automation-cost-india'],
  'microsoft-365-health-check': ['microsoft-365-backup', 'microsoft-365-price-increase-2026', 'what-is-a-microsoft-csp-partner'],
  'uptime-calculator': ['azure-vs-aws', 'cloud-migration-strategy'],
};

export const guidesForTool = (tool: string) => (TOOL_GUIDES[tool] ?? []).map(getGuide).filter((g): g is Guide => Boolean(g));
export const toolsForGuide = (guide: string) =>
  Object.keys(TOOL_GUIDES).filter((t) => TOOL_GUIDES[t].includes(guide)).slice(0, 4).flatMap((slug) => TOOLS.filter((t) => t.slug === slug));
