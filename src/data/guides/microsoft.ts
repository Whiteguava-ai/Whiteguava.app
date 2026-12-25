import type { Guide } from './types';

const D = '2026-12-24';
const M365 = { href: '/services/workplace-productivity', name: 'Workplace Productivity' };
const COPILOT_SRC = { name: 'Microsoft 365 Copilot pricing, India (Microsoft)', url: 'https://www.microsoft.com/en-in/microsoft-365-copilot/pricing' };

export const MICROSOFT_GUIDES: Guide[] = [
  {
    slug: 'microsoft-365-business-plans-price-india',
    title: 'Microsoft 365 Business plans and prices in India',
    metaTitle: 'Microsoft 365 Business Price in India 2026: Plans Compared',
    metaDescription: 'Microsoft 365 Business Basic, Standard and Premium prices in India per user, with GST, Copilot bundles and a calculator for your team size.',
    topic: 'Microsoft 365',
    tags: ['microsoft 365 business plans', 'microsoft 365 business basic price in india', 'microsoft 365 business standard price', 'microsoft 365 business premium price'],
    published: D, updated: D, service: M365,
    answer: 'In India, Microsoft 365 Business Basic lists at about ₹170, Business Standard at about ₹860 and Business Premium at about ₹1,830 per user per month on an annual plan, before 18% GST. Basic gives you web and mobile apps, Standard adds the desktop apps, and Premium adds device management and advanced security. All three stop at 300 users.',
    body: `
## Prices at a glance

| Plan | Per user per month | With 18% GST | Best for |
| Business Basic | ₹170 | ₹201 | Staff who work in the browser and on phones |
| Business Standard | ₹860 | ₹1,015 | Teams that need desktop Word, Excel and Outlook |
| Business Premium | ₹1,830 | ₹2,159 | Companies that must secure laptops, phones and data |
| Business Standard with Copilot | ₹1,955 | ₹2,307 | Desktop apps plus the Copilot AI assistant |
| Business Premium with Copilot | ₹2,660 | ₹3,139 | Full security plus Copilot |

These are annual-commitment prices with Teams included, checked in December 2026. The Copilot bundle prices come from Microsoft's India site. The three base plan prices are the list prices that several Indian sellers were quoting in late 2026, so confirm them on your quote before you buy.

{{m365-calc}}

## What each plan includes

| Feature | Basic | Standard | Premium |
| Business email on your own domain | Yes | Yes | Yes |
| Teams, SharePoint and OneDrive | Yes | Yes | Yes |
| Word, Excel and PowerPoint on web and mobile | Yes | Yes | Yes |
| Desktop apps for Windows and Mac | No | Yes | Yes |
| Device management with Intune | No | No | Yes |
| Defender for Business | No | No | Yes |
| Conditional access with Entra ID P1 | No | No | Yes |
| User limit | 300 | 300 | 300 |

## Business Basic vs Standard: which one do you need?

The real difference is the desktop apps. If someone builds large Excel models, works offline or relies on Outlook add-ins, they need Standard. If they mostly read email, join Teams calls and make small edits, Basic is enough.

You do not have to choose one plan for everyone. A 60-person company with 20 office staff and 40 field staff can put 20 people on Standard and 40 on Basic. At list price that comes to ₹24,000 a month instead of ₹51,600.

## When is Business Premium worth it?

Premium costs about ₹970 more than Standard per user. It earns that when any of these are true:

- Staff read company email on personal phones, and you need to wipe that data when they leave.
- Laptops leave the office and you cannot prove they are encrypted.
- Clients or auditors ask for conditional access, device control or data loss prevention.
- You already pay separately for antivirus and a device management tool.

For most growing companies the last point decides it. Add up what you pay today for endpoint security and device management, then compare. Our [security service](/services/security) starts with exactly that check.

## Annual or monthly commitment?

Microsoft charges more for the freedom to cancel each month. On its India site, Business Standard with Copilot is ₹1,955 a month on an annual plan and ₹2,346 on a monthly one, which is 20% more. A common pattern is to put permanent staff on annual licences and keep a few monthly ones for interns and short projects.

## Four ways companies overpay

1. **Licences for people who left.** Check the admin centre each quarter and remove unassigned seats before renewal.
2. **Everyone on the same plan.** Match the plan to the job, not to the company.
3. **Shared mailboxes with paid licences.** Addresses like info@ or accounts@ usually do not need one.
4. **Buying Copilot separately.** The bundles are cheaper than Standard plus the add-on. See [Copilot licence costs in India](/blog/microsoft-copilot-license-cost-india).

> Over 300 users? Business plans stop at 300 seats. Beyond that you move to the enterprise plans, such as Microsoft 365 E3 or E5, though you can mix enterprise and business plans in one tenant.
`,
    faqs: [
      { q: 'What is the price of Microsoft 365 Business Basic in India?', a: 'About ₹170 per user per month on an annual plan before GST, or roughly ₹201 with 18% GST, as quoted in late 2026.' },
      { q: 'What is the difference between Business Basic and Business Standard?', a: 'Business Standard adds the installable desktop versions of Word, Excel, PowerPoint and Outlook. Both include business email, Teams, SharePoint and OneDrive.' },
      { q: 'Can I mix different Microsoft 365 plans in one company?', a: 'Yes. You can assign a different plan to each user in the same tenant, which is the simplest way to cut cost.' },
      { q: 'Can I claim input tax credit on Microsoft 365?', a: 'GST-registered businesses can generally claim input tax credit on software used for business, if the invoice carries their GSTIN. Confirm with your accountant.' },
    ],
    sources: [COPILOT_SRC, { name: 'Microsoft 365 price in India, checked November 2026 (ProductGrowth)', url: 'https://productgrowth.in/tools/product-management/microsoft-365/' }, { name: 'Microsoft 365 Business Basic vs Standard in India (Hostminute)', url: 'https://hostminute.com/microsoft-365-business-basic-vs-standard/' }],
    related: ['microsoft-copilot-license-cost-india', 'microsoft-365-vs-google-workspace', 'google-workspace-to-microsoft-365-migration'],
  },
  {
    slug: 'microsoft-copilot-license-cost-india',
    title: 'Microsoft Copilot licence cost in India',
    metaTitle: 'Microsoft Copilot License Cost in India (2026 Prices)',
    metaDescription: 'What a Microsoft 365 Copilot licence costs in India: add-on and bundle prices in rupees, which plan you need first, and who should get a licence.',
    topic: 'Microsoft 365',
    tags: ['copilot license cost in india', 'microsoft 365 copilot license', 'copilot price in india'],
    published: D, updated: D, service: M365,
    answer: 'Microsoft 365 Copilot Business costs ₹1,745 per user per month in India on an annual plan, with an introductory price of ₹1,495.73 showing in December 2026. It is an add-on, so you also need a Microsoft 365 Business plan. Business Standard with Copilot built in costs ₹1,955, which is cheaper than buying the two separately. All prices are before GST.',
    body: `
## Copilot prices in India

| Option | Annual plan, per month | Monthly plan |
| Copilot Business add-on | ₹1,495.73 introductory, ₹1,745 regular | ₹2,094 |
| Business Standard with Copilot | ₹1,955 | ₹2,346 |
| Business Premium with Copilot | ₹2,660 | ₹3,192 |
| Business Standard with Copilot, no Teams | ₹1,690 | Not checked |
| Business Premium with Copilot, no Teams | ₹2,395 | Not checked |

Prices are per user, exclude GST and were read from Microsoft's India site in December 2026. Microsoft also notes that some advanced AI features carry usage-based charges.

{{m365-calc}}

## The bundle is almost always the better buy

Business Standard at about ₹860 plus the regular ₹1,745 add-on comes to ₹2,605. The bundle is ₹1,955. That saves ₹650 per user every month, or ₹3.9 lakh a year for 50 people.

The result is just as striking for Business Basic. Basic plus the regular add-on is about ₹1,915, only ₹40 less than Standard with Copilot, which also includes the desktop apps. If someone needs Copilot, move them to a bundle.

## Which Copilot is which?

Microsoft uses the name for several products, and this is where budgets go wrong.

| Product | What it does | Who it is for |
| Copilot Chat | AI chat grounded in the web | Included with many work accounts |
| Microsoft 365 Copilot | Works inside Word, Excel, Outlook and Teams, using your company files | Knowledge workers |
| Copilot Studio | Builds custom agents, billed separately by usage | Teams that automate a process |
| GitHub Copilot | Writes and reviews code | Software developers |

## Who should get a licence first?

Do not start with everyone. Start with 10 to 20 people whose work is mostly meetings, documents and email, such as sales managers, finance leads, HR and project managers. Measure for six weeks.

At ₹1,745 a month, a person whose time costs the company ₹500 an hour needs to save about three and a half hours a month to break even. Ask your pilot group whether they do. If fewer than half say yes, fix the training before you buy more.

## Clean up permissions before you switch it on

Copilot can only show people files they already have access to. The trouble is that many companies have years of folders shared with everyone. A salary sheet that nobody noticed becomes easy to find.

1. Review SharePoint sites that are open to the whole company.
2. Remove old "anyone with the link" shares.
3. Label confidential files with Microsoft Purview.
4. Turn on multi-factor authentication for every account.

This is the part we spend the most care on in a [workplace productivity](/services/workplace-productivity) project.
`,
    faqs: [
      { q: 'How much does a Copilot licence cost in India?', a: 'Copilot Business is ₹1,745 per user per month on an annual plan before GST, with an introductory price of ₹1,495.73 shown on the Microsoft India site in December 2026.' },
      { q: 'Do I need Microsoft 365 to use Copilot Business?', a: 'Yes. It is an add-on for customers with an eligible Microsoft 365 Business plan. You can also buy a plan with Copilot built in.' },
      { q: 'Can I buy Copilot for only a few employees?', a: 'Yes. Licences are assigned per user, so you can start with a small pilot group.' },
      { q: 'Does Copilot train on our company data?', a: 'Microsoft states that prompts, responses and data accessed through Microsoft 365 Copilot are not used to train its foundation models.' },
    ],
    sources: [COPILOT_SRC],
    related: ['microsoft-365-business-plans-price-india', 'ai-agents-for-business', 'dpdp-act-compliance-checklist'],
  },
  {
    slug: 'microsoft-365-vs-google-workspace',
    title: 'Microsoft 365 vs Google Workspace for Indian businesses',
    metaTitle: 'Microsoft 365 vs Google Workspace: India Prices Compared',
    metaDescription: 'Microsoft 365 or Google Workspace? Compare rupee prices, storage, apps and security for Indian small and mid-sized businesses, and see who should pick which.',
    topic: 'Microsoft 365',
    tags: ['microsoft 365 vs google workspace', 'google workspace price india', 'microsoft 365 business basic vs google workspace'],
    published: D, updated: D, service: M365,
    answer: 'Choose Microsoft 365 if your team depends on desktop Excel, needs to manage company laptops, or shares files with clients who use Office. Choose Google Workspace if you work mostly in the browser and care most about live co-editing. On list price in India, Microsoft is cheaper at the entry tier (about ₹170 against ₹270) and in the middle (about ₹860 against ₹1,080).',
    body: `
## Price comparison in rupees

| Level | Microsoft 365 | Google Workspace |
| Very small teams | No equivalent | Base: ₹99, up to 20 users, 20 GB each |
| Entry | Business Basic: ₹170, 1 TB OneDrive | Starter: ₹270, 30 GB each |
| Middle | Business Standard: ₹860, desktop apps | Standard: ₹1,080, 2 TB each |
| Security focused | Business Premium: ₹1,830 | Enterprise: on request |

Prices are per user per month before GST, checked in December 2026. Google was also showing introductory discounts for new customers. Google's prices are from its India site, and Microsoft's are list prices quoted by Indian sellers.

## Where Microsoft 365 is stronger

- **Excel.** Large models, Power Query and macros still need the desktop app. Google Sheets does not replace it for most finance teams.
- **Device management.** Business Premium manages laptops and phones with Intune and adds endpoint protection in the same licence.
- **Working with clients.** Banks, government bodies and large manufacturers send Word and Excel files and expect them back intact.
- **Power BI.** If you want dashboards, the [Power BI licences](/blog/power-bi-pro-price-india) sit in the same tenant.

## Where Google Workspace is stronger

- **Live editing.** Several people in one document still feels smoother in Docs.
- **Low training.** New staff already know Gmail and Drive.
- **Very small teams.** The ₹99 Base plan has no direct Microsoft match.
- **Simple administration.** There are fewer settings, which helps if nobody owns IT.

## Security and compliance

Both platforms offer multi-factor authentication, encryption and admin controls. The gap appears when you need to control the device as well as the account. Microsoft includes that in Business Premium. With Google you often add another product.

Under India's data protection law your company is responsible for personal data whichever platform you use. Read our [DPDP Act checklist](/blog/dpdp-act-compliance-checklist) before you decide where customer data lives.

## A quick way to decide

1. List every person who needs desktop Excel or Word. If that is more than a third of the company, pick Microsoft 365.
2. Count company laptops. If you must be able to lock or wipe them, pick Microsoft 365 Business Premium.
3. If you have fewer than 20 people and none of the above applies, Google Workspace is a fair choice.

> Switching costs more than licences. Moving email, files and habits takes weeks. If your current platform works, the better investment is often to use it properly. If you do want to move, see our [step-by-step migration guide](/blog/google-workspace-to-microsoft-365-migration).
`,
    faqs: [
      { q: 'Is Microsoft 365 cheaper than Google Workspace in India?', a: 'At list price, yes for comparable tiers. Business Basic is about ₹170 against ₹270 for Google Workspace Starter, and Business Standard is about ₹860 against ₹1,080 for Google Workspace Standard.' },
      { q: 'Can I use Outlook with Google Workspace?', a: 'Yes, but calendar and contact sync needs an extra Google tool and is less smooth than using Outlook with Exchange Online.' },
      { q: 'Which is better for a small business in India?', a: 'Browser-first teams under 20 people often do well on Google Workspace. Companies that rely on Excel, manage laptops or work with large clients usually fit Microsoft 365 better.' },
    ],
    sources: [{ name: 'Google Workspace pricing, India (Google)', url: 'https://workspace.google.com/intl/en_in/pricing' }, COPILOT_SRC, { name: 'Microsoft 365 Business Basic vs Standard in India (Hostminute)', url: 'https://hostminute.com/microsoft-365-business-basic-vs-standard/' }],
    related: ['google-workspace-to-microsoft-365-migration', 'microsoft-365-business-plans-price-india', 'microsoft-copilot-license-cost-india'],
  },
  {
    slug: 'google-workspace-to-microsoft-365-migration',
    title: 'Google Workspace to Microsoft 365 migration, step by step',
    metaTitle: 'Google Workspace to Microsoft 365 Migration: Step by Step',
    metaDescription: 'How to move from Google Workspace to Microsoft 365: the seven steps, what does not migrate, how to avoid lost email, and a cutover checklist.',
    topic: 'Microsoft 365',
    tags: ['google workspace to microsoft 365 migration', 'google workspace to microsoft 365 migration step by step', 'microsoft 365 migration'],
    published: D, updated: D, service: { href: '/services/office-365-migration', name: 'Office 365 migration' },
    answer: 'To migrate from Google Workspace to Microsoft 365, verify your domain, create users and licences, move mail, calendars and contacts in batches with the Exchange admin centre, move Drive files to OneDrive and SharePoint, then switch your MX records. Mail keeps flowing during the move if you migrate in batches and change MX last.',
    body: `
## The seven steps

1. **Take stock.** List users, aliases, groups, shared mailboxes, Drive size and any app that signs in with Google.
2. **Prepare Microsoft 365.** Verify the domain, create users, assign licences and turn on multi-factor authentication. Do not touch MX records yet.
3. **Run a pilot.** Move five people from different teams. Fix what breaks while it is still small.
4. **Move mail in batches.** The Exchange admin centre has a built-in Google Workspace migration that copies mail, rules, calendars and contacts.
5. **Move files.** Personal Drive content goes to OneDrive. Shared drives go to SharePoint sites with fresh permissions.
6. **Switch MX records.** Lower the DNS time-to-live a day or two before, then point mail to Microsoft 365 on a quiet evening.
7. **Finish the batches and close down.** Sync the last messages, keep Google licences for a short safety period, then cancel.

## What does not come across

Microsoft documents these limits for its built-in tool. Tell your staff about them before the move, not after.

| Item | What happens |
| Vacation and automatic replies | Not migrated |
| Mail rules | Migrated, but turned off until users enable them |
| Shared calendars and event colours | Not migrated |
| Meeting room bookings | Not migrated |
| Contacts | Up to three email addresses each, and no Gmail tags |
| Very large messages | 35 MB is the default limit |

Google Docs, Sheets and Slides are converted to Office formats. Check complex Sheets by hand, especially those with Apps Script, because scripts do not convert.

## How long does it take?

It depends more on data and decisions than on headcount. Google limits how fast data can be copied out, so large mailboxes take days. The copying runs in the background while people keep working. What takes real time is agreeing on the SharePoint structure and deciding who gets access to what.

## Cutover checklist

- Every user can sign in and has multi-factor authentication set up
- SPF, DKIM and DMARC records are ready for Microsoft 365
- Printers, scanners and websites that send email have new settings
- Apps that used "Sign in with Google" have another way to log in
- Phones have the Outlook app installed and tested
- Someone is on call the next morning

> Watch the forgotten senders. Website forms, billing software and office scanners often send mail through Gmail. They fail silently after cutover, so find them in step one.

## Should you do it yourself?

A team of 10 with simple email can use the built-in tool over a weekend. Get help if you have shared drives with complex permissions, compliance needs, or more than about 50 people. Our [Microsoft 365 team](/services/workplace-productivity) plans the move, runs the batches and trains your staff.
`,
    faqs: [
      { q: 'Will we lose emails during the migration?', a: 'Not if the move is done in batches and the MX records change last. Old mail is copied in the background, new mail keeps arriving, and a final sync picks up the difference.' },
      { q: 'Can we keep our email addresses?', a: 'Yes. Your domain moves to Microsoft 365, so every address stays the same.' },
      { q: 'Do Google Docs work in Microsoft 365?', a: 'They are converted to Word, Excel and PowerPoint files. Simple files convert well. Apps Script automation has to be rebuilt.' },
      { q: 'Is the Microsoft migration tool free?', a: 'The Google Workspace migration in the Exchange admin centre is part of Exchange Online. You still need Microsoft 365 licences for the users.' },
    ],
    sources: [{ name: 'Perform a Google Workspace migration (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-g-suite-migration' }],
    related: ['microsoft-365-vs-google-workspace', 'microsoft-365-business-plans-price-india', 'dpdp-act-compliance-checklist'],
  },
];
