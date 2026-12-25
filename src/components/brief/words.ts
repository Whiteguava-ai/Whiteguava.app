import type { ShapeName } from '@/components/thread/cue';
import type { BriefKind } from '@/lib/brief';

export const COPY: Record<BriefKind, {
  title: string; accent: string; lead: string; shape: ShapeName; word: string; holder: string; go: string;
  starters: { say: string; area?: string }[]; scale: { ask: string; options: string[] }; next: string;
}> = {
  project: {
    title: 'What is slowing you down?', accent: 'slowing you down?',
    lead: 'Say it in your own words. You will see a first plan in seconds, then talk it through with our team.',
    shape: 'bubble', word: 'hello', holder: 'We are 80 people on Gmail and want...', go: 'Show me a plan',
    starters: [
      { say: 'Move our email and files to Microsoft 365', area: 'workplace-productivity' },
      { say: 'Our cloud bill keeps growing and nobody knows why', area: 'cloud-infrastructure' },
      { say: 'Reports take days because everything is in Excel', area: 'data-ai' },
      { say: 'We want AI to read our invoices', area: 'ai-agents' },
      { say: 'Get us ready for the DPDP Act', area: 'security' },
      { say: 'Someone to look after our cloud and Microsoft 365', area: 'managed-support' },
      { say: 'We pay for licences nobody uses', area: 'cloud-marketplace' },
      { say: 'We run out of fast sellers and overstock the rest', area: 'inventory-ai' },
    ],
    scale: { ask: 'How big is your team?', options: ['1 to 50', '51 to 200', '201 to 1,000', 'Over 1,000'] },
    next: 'Talk it through',
  },
  support: {
    title: 'What is not working?', accent: 'not working?',
    lead: 'For existing clients. Describe it the way you would to a colleague, and we will route it to the right engineer.',
    shape: 'buoy', word: 'help', holder: 'Since this morning nobody in sales can...', go: 'Send it to triage',
    starters: [
      { say: 'Some people cannot sign in since this morning' },
      { say: 'Emails to one customer are not arriving' },
      { say: 'Our Power BI dashboard has stopped refreshing' },
      { say: 'A cloud server is slow or not responding' },
    ],
    scale: { ask: 'How urgent is it?', options: ['It can wait', 'Normal', 'Urgent', 'Work has stopped'] },
    next: 'Tell us who you are',
  },
};
