import type { ShapeName } from '@/components/thread/cue';

type Topic = { shape: ShapeName; word: string; match: RegExp; path?: string; ask?: string };

/** What the ribbon becomes for each subject. `ask` is offered first to visitors already on that page. */
const TOPICS: Topic[] = [
  { shape: 'folds', word: 'work', match: /\b(365|office|teams|outlook|e-?mails?|sharepoint|copilot|workspace|gmail|google|intune)\b/g, path: '/services/workplace-productivity', ask: 'Can you move us from Google Workspace to Microsoft 365?' },
  { shape: 'helix', word: 'cloud', match: /\b(azure|aws|cloud|servers?|migrat\w*|hosting|landing zone)\b/g, path: '/services/cloud-infrastructure', ask: 'How do you plan a move to the cloud?' },
  { shape: 'wave', word: 'data', match: /\b(data|power ?bi|fabric|databricks|dashboards?|reports?|analytics|excel)\b/g, path: '/services/data-ai', ask: 'Our reports are all in Excel. Where do we start?' },
  { shape: 'sphere', word: 'secure', match: /\b(secur\w*|defender|dpdp|privacy|threats?|phish\w*|ransom\w*|complian\w*|zero.?trust|hack\w*|breach\w*)\b/g, path: '/services/security', ask: 'How do you help with the DPDP Act?' },
  { shape: 'rings', word: 'steady', match: /\b(support|help ?desk|monitor\w*|managed|maintenance|downtime|sla)\b/g, path: '/services/managed-support', ask: 'What does managed support include?' },
  { shape: 'knot', word: 'choose', match: /\b(licen[cs]\w*|marketplace|subscriptions?|reseller)\b/g, path: '/services/cloud-marketplace', ask: 'How do we stop paying for unused licences?' },
  { shape: 'gears', word: 'make', match: /\b(manufactur\w*|factor(y|ies)|plants?|production|shop ?floor)\b/g, path: '/industries/manufacturing', ask: 'What can AI do on a factory floor?' },
  { shape: 'bow', word: 'sell', match: /\b(retail\w*|shops?|stores?|d2c|e-?commerce)\b/g, path: '/industries/retail', ask: 'Can you forecast demand store by store?' },
  { shape: 'dna', word: 'care', match: /\b(hospitals?|clinics?|health\w*|pharma\w*|patients?|doctors?|medic\w*|diagnostic\w*)\b/g, path: '/industries/healthcare', ask: 'How do you protect patient data?' },
  { shape: 'coins', word: 'trust', match: /\b(banks?|banking|bfsi|nbfcs?|insur\w*|fintech|loans?|lending|kyc|financial)\b/g, path: '/industries/bfsi', ask: 'Can AI help with KYC and claims?' },
  { shape: 'coins', word: 'rupees', match: /(₹|\b(prices?|pricing|costs?|budget|rupees|how much|cheap\w*|fees?)\b)/g },
  { shape: 'mind', word: 'agents', match: /\b(agents?|chat ?bots?|automat\w*|invoices?|contracts?|gpt|ai)\b/g, path: '/ai-agents', ask: 'Which AI agent should we start with?' },
  { shape: 'crate', word: 'stock', match: /\b(inventory|stock\w*|warehouses?|forecast\w*|supply|reorder)\b/g, path: '/inventory-ai', ask: 'How early can you predict a stockout?' },
  { shape: 'steps', word: 'progress', match: /\b(how long|process|steps?|timeline|get started|weeks|months)\b/g, path: '/how-we-work', ask: 'How long does a typical project take?' },
  { shape: 'bubble', word: 'talk', match: /\b(contact|call|phone|talk|meet\w*|consult\w*|human|person|address|location)\b/g, path: '/book-consultation' },
  { shape: 'bubble', word: 'namaste', match: /^\s*(hi+|hello|hey|namaste|namaskara?)\b/g },
];

const DEFAULTS = [
  'Can you move us from Google Workspace to Microsoft 365?',
  'Azure or AWS: which suits a mid-sized manufacturer?',
  'How do we get our data ready for Copilot?',
  'What can the Invoice and Finance Agent do?',
];

/** The subject mentioned last wins, so the ribbon follows the sentence as it is typed. */
export function topicOf(text: string): Topic | null {
  const t = text.toLowerCase();
  let best: Topic | null = null;
  let at = -1;
  for (const topic of TOPICS) {
    for (const m of t.matchAll(topic.match)) {
      if (m.index > at) {
        at = m.index;
        best = topic;
      }
    }
  }
  return best;
}

export const topicForPath = (path: string) => TOPICS.find((t) => t.path && path.startsWith(t.path)) ?? null;

export function suggestionsFor(path: string) {
  const here = topicForPath(path)?.ask;
  return [...new Set([...(here ? [here] : []), ...DEFAULTS])].slice(0, 4);
}
