import type { ShapeName } from '@/components/thread/cue';
import { EXAMPLES, OWN_WORK } from './case-studies-more';
import { HOSPEX } from './hospex';

type Point = { title: string; body: string };
export type CaseStudy = {
  path: string;
  /** Short name for menus, breadcrumbs and cards. */
  name: string;
  kind: string;
  shape: ShapeName;
  word: string;
  title: string;
  accent: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  short: string;
  statement: string;
  facts: readonly (readonly [string, string])[];
  problems: readonly Point[];
  tableTitle: string;
  tableLead: string;
  tableHead: readonly [string, string, string];
  table: readonly (readonly [string, string, string])[];
  choicesTitle: string;
  choicesAccent: string;
  choices: readonly Point[];
  today: string;
  faqs: readonly { q: string; a: string }[];
  cta: string;
  about?: { name: string; url: string };
  published: string;
  /** Pages that show this study: a service slug, 'microsoft' or 'industries/name'. */
  services: readonly string[];
  /** Not real work: a plan for a typical project. Its page and cards must say so. */
  example?: boolean;
  plan?: { title: string; head: string[]; rows: string[][] };
};

/**
 * A proposal, not a client project: no pilot is confirmed. This repository is
 * public and the proposal is confidential, so the university is not named in
 * code, comments or commits. Add its name only after it has agreed in writing.
 */
const MESS: CaseStudy = {
  path: '/case-studies/smart-mess-access',
  name: 'Smart mess access',
  kind: 'Design study',
  shape: 'rings',
  word: 'scan',
  title: 'One QR for mess, gate and hostel.',
  accent: 'gate and hostel.',
  metaTitle: 'Smart Mess Access With QR: University Design Study',
  metaDescription: 'How we would run seven student messes, the main gate and the hostels of a university on one personal QR: the scan, the photo check, privacy and a pilot.',
  lead: 'A design we prepared for a residential university in India: seven messes, one student record, and a photo on the staff screen, so each plate goes to the student it was paid for.',
  short: 'A design for a residential university in India. One personal QR and a photo check for seven messes, the main gate and the hostels. The university keeps the keys to its data.',
  statement: 'A card proves that somebody is holding a card. It does not prove that the card is theirs. So we check the person, not the card.',
  facts: [
    ['For', 'A residential university, not named here'],
    ['Field', 'Student messes, main gate and hostels'],
    ['Prepared', 'December 2026'],
    ['Size', '7 messes, 3 kinds of checkpoint'],
    ['Status', 'Proposal with a clickable prototype, pilot not started'],
  ],
  problems: [
    { title: 'Cards get shared', body: 'A printed card can be lent to a friend. With a long queue, nobody at the counter compares a face with a tiny print.' },
    { title: 'Second plates', body: 'Without a shared record, nothing stops the same person from eating twice, or in two messes.' },
    { title: 'Two different counts', body: 'The caterer counts plates and the university counts students. The bill sits in the middle.' },
    { title: 'Three separate lists', body: 'The mess, the gate and the hostel each keep their own. None of them can say who was on campus at nine.' },
  ],
  tableTitle: 'Who sees what',
  tableLead: 'Each person sees what the job needs, and nothing else. Every scan and every change by an administrator is logged.',
  tableHead: ['Role', 'Can do', 'Sees'],
  table: [
    ['Student', 'Show the QR, check own meals', 'Own record only'],
    ['Mess staff', 'Scan at their counter', 'Photo, name, meal type, status'],
    ['Caterer', 'View counts, download bills', 'Counts for the own mess, no photos'],
    ['Warden', 'Review alerts, update mess or block', 'Students of the own block'],
    ['Security guard', 'Scan at gate and hostel', 'Photo, hosteller or day scholar'],
    ['Our support', 'Keep the system running', 'No personal data'],
  ],
  choicesTitle: 'How student data stays with the university.',
  choicesAccent: 'with the university.',
  choices: [
    { title: 'The QR expires in seconds', body: 'It is signed in the app, so a screenshot is worth nothing. Students without a phone get a printed QR, and the photo check still protects it.' },
    { title: 'It runs in their cloud, in India', body: 'Azure or Google Cloud in an Indian region, inside the account of the university. Not in ours.' },
    { title: 'They hold the keys', body: 'The data is encrypted, and the keys sit in a vault that the university controls. Photos are never saved on the scanning phone.' },
    { title: 'No biometric data', body: 'A QR with a photo check works on any ordinary phone. Fingerprints and face scans need special devices and far more care under the DPDP Act.' },
  ],
  today: 'This is a proposal from December 2026 with a clickable prototype that runs on invented names. The pilot has not started, so there are no savings, counts or quotes to show. We suggest three weeks in one mess before anything bigger.',
  faqs: [
    { q: 'Is this system in use?', a: 'No. It is a design with a clickable prototype. No pilot has started, and we do not claim results.' },
    { q: 'What happens in one scan?', a: 'The student opens the pass, the staff member scans it, and the photo, name and meal type appear with one answer: allowed, already eaten or wrong mess. Our design target is about one second.' },
    { q: 'What if a student has no phone?', a: 'The QR can be printed on the ID card. The staff screen shows the same photo and the same answer.' },
    { q: 'Could a factory canteen use the same idea?', a: 'Yes. One meal for each person in each shift is the same rule, and the caterer\'s bill then follows the scans.' },
  ],
  plan: {
    title: 'The pilot we suggest',
    head: ['When', 'What happens', 'What the university learns'],
    rows: [
      ['Before', 'Written approval, privacy review and a student list for one mess', 'Who owns the data and who answers questions'],
      ['Week 1', 'Scan and photo check beside the present cards', 'Time for each scan in a real queue'],
      ['Week 2', 'QR first, cards as reserve', 'Students without a phone, wrong photos, weak network'],
      ['Week 3', 'Counts compared with the caterer’s bill', 'The difference between plates and students'],
      ['After', 'A written decision: stop, change or continue', 'Real numbers instead of our estimates'],
    ],
  },
  services: ['custom-software-development', 'azure-consulting-services'],
  cta: "Let's talk about your campus.",
  published: '2026-12-28',
};

/** Our own product. No customer numbers until there are figures we can prove. */
const KITE: CaseStudy = {
  path: '/case-studies/guava-kite',
  name: 'Guava Kite',
  kind: 'Our own product',
  shape: 'bubble',
  word: 'post',
  title: 'A LinkedIn page that does not go quiet.',
  accent: 'go quiet.',
  metaTitle: 'Guava Kite Case Study: AI That Posts on LinkedIn',
  metaDescription: 'How we built Guava Kite, an AI tool that learns a business from its website, then writes, designs and publishes LinkedIn posts: the problem, rules and status.',
  lead: 'Guava Kite learns a business from its website, then writes, designs and publishes its LinkedIn posts on a plan. We built it ourselves, and it is in beta.',
  short: 'Our own product, in beta. Kite learns a business from its website, then writes, designs and publishes LinkedIn posts on the days the customer chooses.',
  statement: 'Writing one post with AI is easy. Posting every week, in your own colours, without repeating yourself or making things up, is the hard part.',
  facts: [
    ['Client', 'None. This is our own product'],
    ['Field', 'LinkedIn marketing for small businesses'],
    ['Our part', 'Product, design, code and hosting'],
    ['Post types', 'Document, image set, single image, poll, text'],
    ['Status', 'Beta, open for LinkedIn'],
  ],
  problems: [
    { title: 'Posting is nobody\'s job', body: 'The owner writes three posts in January, and the page is silent until June.' },
    { title: 'AI text sounds like anyone', body: 'Ask a chatbot for a post and it knows nothing about your services, prices or customers.' },
    { title: 'Design takes longer than writing', body: 'A good carousel needs a layout, pictures and brand colours. Most small teams have no designer.' },
    { title: 'Software mistakes cost money', body: 'If a post fails halfway, the customer should not pay for it.' },
  ],
  tableTitle: 'Who does what',
  tableLead: 'We drew this line first: Kite does the repeated work, and the customer keeps the decisions.',
  tableHead: ['Step', 'Kite', 'The customer'],
  table: [
    ['Learn', 'Reads the website, fills in facts and colours', 'Corrects what is wrong'],
    ['Topics', 'Suggests, and adds more when the list is short', 'Ticks topics, adds their own'],
    ['Plan', 'Finds good hours', 'Chooses days, times and post types'],
    ['Write and design', 'Writes the post and picks a layout', 'Adds own photos or a PDF'],
    ['Publish', 'Posts to LinkedIn', 'Connects or removes the account'],
    ['Pay', 'Returns credits when a post fails', 'Buys credits when needed'],
  ],
  choicesTitle: 'Choices we would make again.',
  choicesAccent: 'make again.',
  choices: [
    { title: 'Layouts drawn in code', body: 'The 18 layouts are drawn by our own code in the customer\'s colours, so the words on a slide are always real, readable text.' },
    { title: 'Real photos before generated ones', body: 'Kite uses the customer\'s photos first, then free photos. It generates a picture only when nothing fits.' },
    { title: 'A layout must rest', body: 'After a layout is used, it sits out the next eight posts. The page keeps changing without anybody planning it.' },
    { title: 'Each customer is walled off', body: 'Every request for data must name the customer it belongs to, or it fails. An automatic test checks this for the whole program.' },
  ],
  today: 'Kite is in beta and publishes to LinkedIn. Instagram and X are built and tested against stand-ins, but not open to customers. We have no customer results to show yet and will add them when we can prove them.',
  faqs: [
    { q: 'Can I try Guava Kite?', a: 'Yes, it is in beta for LinkedIn. Write to us and we will help you start.' },
    { q: 'Does Kite ask for my LinkedIn password?', a: 'No. You connect through LinkedIn\'s own sign-in page, and you can remove the access there.' },
    { q: 'Can you build a tool like this for our company?', a: 'Yes. The same parts, reading your material, writing with rules, designing in your brand and publishing on a plan, can serve proposals, reports or product pages.' },
  ],
  services: ['generative-ai-development', 'ai-development-services', 'ai-automation'],
  cta: "Let's talk about your posts.",
  published: '2026-12-28',
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    ...HOSPEX,
    name: 'HOSPEX',
    kind: 'Client project',
    shape: 'arches',
    word: 'expo',
    tableTitle: 'Who decides what',
    tableLead: 'This table settled most of our questions before a line of code was written.',
    tableHead: ['Step', 'What the exhibitor sees', 'Who decides'],
    table: HOSPEX.table as unknown as CaseStudy['table'],
    facts: HOSPEX.facts as unknown as CaseStudy['facts'],
    choicesTitle: 'Choices we would make again.',
    choicesAccent: 'make again.',
    cta: "Let's talk about your portal.",
    services: ['custom-software-development', 'crm-development', 'custom-erp-development', 'industries/healthcare', 'data-ai'],
    about: { name: 'HOSPEX', url: 'https://hospex.in' },
  },
  ...OWN_WORK,
  KITE,
  MESS,
  ...EXAMPLES,
];

export const caseStatus = (c: CaseStudy) => c.facts.find(([k]) => k === 'Status')![1];
/** Real work first, examples after it. */
export const casesFor = (page: string) => CASE_STUDIES.filter((c) => c.services.includes(page));

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.path === `/case-studies/${slug}`);
