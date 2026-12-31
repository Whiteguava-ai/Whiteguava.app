/**
 * HOSPEX case study. Published with the client's consent (26 November 2026).
 * Do not add prices, discount limits, hold lengths, staff names, test links or
 * results until HOSPEX has approved them.
 */
export const HOSPEX = {
  path: '/case-studies/hospex',
  title: 'The portal asks. The CRM decides.',
  accent: 'The CRM decides.',
  metaTitle: 'HOSPEX Case Study: Exhibitor Portal and Expo CRM',
  metaDescription: 'How WhiteGuava is building an exhibitor portal and CRM workflow for HOSPEX, a healthcare expo in Kochi and Ahmedabad: the problem, rules and design.',
  lead: 'HOSPEX is a healthcare and medical-equipment expo in Kochi and Ahmedabad. We are building the portal where exhibitors choose a stall, pay and prepare, while every decision stays with the HOSPEX team.',
  short: 'We are building the exhibitor portal for HOSPEX, a healthcare expo in Kochi and Ahmedabad. Exhibitors choose a stall, pay and prepare online. The HOSPEX team still decides, inside its CRM.',
  statement: 'We do not let the portal decide anything by itself. It shows exhibitors what the CRM knows, and hands each request to the right person.',
  facts: [
    ['Client', 'HOSPEX, run by Trithvam Integris Pvt. Ltd.'],
    ['Field', 'Trade expo for healthcare and medical equipment'],
    ['Started', 'November 2026'],
    ['Our part', 'Exhibitor portal, CRM workflow, stall layouts'],
    ['Status', 'Design chosen, Phase 1 in build'],
  ],
  problems: [
    { title: 'Exhibitors could not see where they stand', body: 'Is my stall held? Has the payment arrived? What is still missing? Each question meant a call to the sales team.' },
    { title: 'The rules already existed', body: 'Who may hold a stall, who extends the hold, who approves a discount. A portal that ignores these rules causes more work than it saves.' },
    { title: 'Messages lived in private phones', body: 'Promises made on WhatsApp are hard to find when somebody else picks up the phone.' },
    { title: 'Every event has its own floor', body: 'Kochi and Ahmedabad have different halls, so each event needs its own page and its own floor plan.' },
  ],
  table: [
    ['Ask for a stall', 'Request sent', 'Sales head assigns the lead'],
    ['Hold', 'Stall held for you', 'Sales; the sales head extends'],
    ['Invoice', 'Invoice ready', 'Finance approves and sends'],
    ['Payment', 'Received, being checked', 'Finance verifies'],
    ['Booking', 'Confirmed, with passes and documents', 'HOSPEX rule in the CRM'],
    ['Requirements', 'Form submitted', 'Sales check, then production builds'],
  ],
  choices: [
    { title: 'We threw away our first plan', body: 'Our first sketch let the portal confirm bookings. That took decisions away from the people HOSPEX had named, so we started again from their process.' },
    { title: 'Three working designs, not three pictures', body: 'We built three versions that could be clicked from start to end. HOSPEX chose the one that matches its own website.' },
    { title: 'One claim for each stall', body: 'A rule we test before opening: when two companies ask for the same stall at the same moment, one gets the hold and the other gets a clear message.' },
  ],
  today: 'The design is chosen and Phase 1, the exhibitor portal, is in build. There are no results to report yet, because the portal has not opened for bookings. We will add numbers after that, and only those HOSPEX approves.',
  faqs: [
    { q: 'What is an exhibitor portal?', a: 'A website where a company that takes part in an expo can choose a stall, pay, send its requirements and get passes and documents, without calling the organiser for each step.' },
    { q: 'Is the HOSPEX portal live?', a: 'Not yet. Phase 1 is in build. Results will be added after it opens, with figures approved by HOSPEX.' },
    { q: 'Do you build exhibition management software for other events?', a: 'Yes. We begin with the table on this page: every step, what the exhibitor sees and who decides. Send us your process, even if it is only a spreadsheet.' },
    { q: 'Is this page published with permission?', a: 'Yes. HOSPEX agreed to a case study. We leave out prices, internal rules and names of staff.' },
  ],
  published: '2026-12-28',
} as const;
