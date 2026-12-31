import type { Guide } from './types';

const D = '2026-12-31';
const LICENCE = { href: '/services/microsoft-licensing', name: 'Microsoft licensing' };

/** Microsoft licence, cloud cost and managed IT guides. Checked against Microsoft pages on 31 December 2026. */
export const LICENSING_GUIDES: Guide[] = [
  {
    slug: 'what-is-a-microsoft-csp-partner',
    title: 'What is a Microsoft CSP partner?',
    metaTitle: 'What Is a Microsoft CSP Partner? Types, Rules and Costs',
    metaDescription: 'What a Microsoft CSP partner does, direct and indirect partners, seat and cancellation rules, and how to move from one CSP partner to another.',
    topic: 'Microsoft 365', tags: ['Microsoft CSP partner', 'Cloud Solution Provider', 'change CSP partner', 'Microsoft indirect reseller'],
    published: D, updated: D, service: LICENCE,
    answer: 'A Microsoft CSP partner is a company allowed to sell Microsoft cloud licences, such as Microsoft 365 and Azure, through the Cloud Solution Provider programme. It orders the licences, sends the bill and supports you first. The product is the same as when you buy from Microsoft, and it stays in your own tenant.',
    body: `
## What are the types of CSP partner?
| Type | Buys from | Who supports the customer |
| Direct-bill partner | Microsoft | The partner itself |
| Distributor, earlier called indirect provider | Microsoft | Supports its resellers |
| Indirect reseller | A distributor | The reseller first, with the distributor behind it |

A direct-bill partner needs at least 12 months as an indirect reseller and US$1 million in yearly CSP sales. So most smaller partners are indirect resellers. WhiteGuava is one of them.

For you the type matters less than the person who answers the phone. Ask who that will be.

## What are the seat and cancellation rules?
These come from Microsoft, so they are the same with every partner.

- You can cancel, or reduce seats, only in the first **seven days** after an order or a renewal.
- After that the number of seats is fixed until the term ends.
- You can add seats at any time.
- A yearly term billed every month is still a yearly term. Microsoft adds about 5% for that kind of billing.

## How do you change your CSP partner?
1. Check the term and renewal date of every subscription.
2. Accept the new partner's relationship request in your admin centre.
3. The new partner starts the transfer. You do not start it yourself.
4. **Your old partner must approve it.** The request ends after 30 days without an answer.
5. After approval the move can take up to 72 hours. Seats and renewal settings stay the same.
6. Remove the old partner's access when everything works.

Users, mail and files stay in the same tenant. Nobody has to move a mailbox.

> The old partner is not forced to approve. If they refuse, the usual way is to wait for the renewal date and start the new subscription with the new partner.

## What if you buy directly from Microsoft today?
A subscription bought on Microsoft's website cannot be transferred to a partner. You buy the same plan through the partner, assign it to your people and then let the old one end. Do it in that order, so nobody loses access.

## Does the partner see your data?
Not automatically. Microsoft uses a system called GDAP, in which you approve specific roles for a limited time. Say no to a partner who asks for permanent global administrator access.

## Questions to ask a CSP partner
1. Who answers when we have a problem, and in which hours?
2. What are the term and renewal date of each licence?
3. Which roles do you need in our tenant, and for how long?
4. If we want to leave, will you approve the transfer?
5. Will you tell us when we have too many licences?
`,
    faqs: [
      { q: 'What does CSP mean in Microsoft?', a: 'CSP means Cloud Solution Provider. It is the Microsoft programme that lets partners sell and support cloud licences.' },
      { q: 'Is it more expensive to buy from a CSP partner?', a: 'Not usually. Partners set their own prices, and many stay close to Microsoft’s list price. Compare the total, including support and tax.' },
      { q: 'Can my CSP partner stop me from leaving?', a: 'They can refuse a transfer in the middle of a term. They cannot stop you from buying from someone else when the term ends.' },
      { q: 'Is WhiteGuava a CSP partner?', a: 'Yes. WhiteGuava is a Microsoft Cloud Solution Provider indirect reseller for businesses in India.' },
    ],
    sources: [
      { name: 'Cloud Solution Provider overview (Microsoft)', url: 'https://learn.microsoft.com/en-us/partner-center/enroll/csp-overview' },
      { name: 'Cancellation policy (Microsoft)', url: 'https://learn.microsoft.com/en-us/partner-center/customers/new-commerce-cancellation-policy' },
      { name: 'Transfer subscriptions between partners (Microsoft)', url: 'https://learn.microsoft.com/en-us/partner-center/customers/transfer-new-commerce-license-based-subscriptions' },
      { name: 'Granular delegated admin privileges (Microsoft)', url: 'https://learn.microsoft.com/en-us/partner-center/customers/gdap-introduction' },
    ],
    related: ['microsoft-365-price-increase-2026', 'microsoft-365-e3-vs-e5', 'microsoft-365-business-plans-price-india'],
  },
  {
    slug: 'microsoft-365-e3-vs-e5',
    title: 'Microsoft 365 E3 or E5: which one do you need?',
    metaTitle: 'Microsoft 365 E3 vs E5: Price in India and Differences',
    metaDescription: 'Microsoft 365 E3 vs E5 in India: price in rupees, security, compliance, Teams Phone and Power BI, and when E3 with an add-on is the better choice.',
    topic: 'Microsoft 365', tags: ['Microsoft 365 E3', 'Microsoft 365 E5', 'E3 vs E5', 'E5 price India'],
    published: D, updated: D, service: LICENCE,
    answer: 'Microsoft 365 E3 is listed at ₹3,245 and E5 at ₹4,990 for each user a month in India, on a yearly plan before GST. E5 adds stronger security, advanced compliance, Teams Phone and Power BI Pro. If you need only the security part, E3 with the Defender Suite add-on costs less.',
    body: `
## What do they cost in India?
| Plan | With Teams | Without Teams |
| Microsoft 365 E3 | ₹3,245 | ₹2,535 |
| Microsoft 365 E5 | ₹4,990 | ₹4,280 |
| Defender Suite add-on for E3 | ₹1,000 | ₹1,000 |
| Purview Suite add-on for E3 | ₹1,000 | ₹1,000 |

For each user a month, yearly plan, before GST. Read from Microsoft's India pages in December 2026. The E5 price is for the version without Audio Conferencing. Confirm on your quotation.

## What does E5 add?
| Area | E3 | E5 |
| Office apps, email, Teams and SharePoint | Yes | Yes |
| Device management with Intune | Yes | Yes |
| Defender for Endpoint | Plan 1 | Plan 2 |
| Defender for Office 365 | Plan 1 | Plan 2 |
| Audit and eDiscovery | Standard | Premium |
| Insider risk management | Add-on | Yes |
| Teams Phone | Add-on | Yes |
| Power BI Pro | Add-on | Yes |

## When is E5 worth it?
The difference is ₹1,745 a month. Count what you would otherwise buy:

- Defender Suite: ₹1,000
- Purview Suite: ₹1,000

If a person needs **both**, E5 is already cheaper than E3 with two add-ons, and Teams Phone and Power BI come with it. If they need **one**, E3 with that add-on is cheaper by ₹745.

## Must everyone have the same plan?
No. A common mix is E5 for administrators, finance and leaders, E3 for office staff and a frontline plan for people who mostly use a phone.

Security tools protect the people who are licensed for them. So ask who would hurt you most if their account was stolen, and begin there.

## Do you need an enterprise plan at all?
Business plans stop at 300 users. Below that number, look at **Business Premium** first. At ₹1,830 it includes Intune, Defender for Business and Entra ID P1, and costs far less than E3. Companies move to E3 mainly because of size, larger mailboxes, Windows Enterprise rights or compliance needs.

Compare the smaller plans in our [Business plan price guide](/blog/microsoft-365-business-plans-price-india).
`,
    faqs: [
      { q: 'What is the price of Microsoft 365 E5 in India?', a: 'Microsoft’s India page listed ₹4,990 for each user a month with Teams, on a yearly plan before GST, in December 2026. The version without Teams was ₹4,280.' },
      { q: 'Can I mix E3 and E5 in one company?', a: 'Yes. Licences are given to each person, so different people can have different plans in the same tenant.' },
      { q: 'Is Microsoft 365 E3 the same as Office 365 E3?', a: 'No. Office 365 E3 has the apps and services. Microsoft 365 E3 also includes Windows Enterprise rights, Intune and more security.' },
      { q: 'Does E5 include Copilot?', a: 'We could not confirm Copilot as a part of E5 on the India price page. Treat it as a separate cost and check your quotation.' },
    ],
    sources: [
      { name: 'Microsoft 365 Enterprise plans, India', url: 'https://www.microsoft.com/en-in/microsoft-365/enterprise/microsoft-365-plans-and-pricing' },
      { name: 'Microsoft Defender pricing, India', url: 'https://www.microsoft.com/en-in/security/microsoft-defender-pricing' },
      { name: 'Microsoft Purview pricing, India', url: 'https://www.microsoft.com/en-in/security/microsoft-purview-pricing' },
    ],
    related: ['microsoft-365-business-plans-price-india', 'what-is-microsoft-purview', 'microsoft-365-price-increase-2026'],
  },
  {
    slug: 'microsoft-365-price-increase-2026',
    title: 'Microsoft 365 price increase 2026: what to do at renewal',
    metaTitle: 'Microsoft 365 Price Increase 2026: New Prices and Checklist',
    metaDescription: 'Microsoft raised Microsoft 365 prices on 1 July 2026. See old and new prices, when it reaches your company and a checklist to use before renewal.',
    topic: 'Microsoft 365', tags: ['Microsoft 365 price increase', 'Microsoft 365 renewal', 'Office 365 price 2026'],
    published: D, updated: D, service: LICENCE,
    answer: 'Microsoft raised the list price of most Microsoft 365 business and enterprise plans on 1 July 2026. Business Basic went up by about 16% and Business Standard by 12% in US dollars. Business Premium did not change. You keep your old price until your first renewal after that date.',
    body: `
## Old and new list prices
| Plan with Teams | Before | From 1 July 2026 |
| Business Basic | US$6.00 | US$7.00 |
| Business Standard | US$12.50 | US$14.00 |
| Business Premium | US$22.00 | US$22.00 |
| Office 365 E3 | US$23.00 | US$26.00 |
| Microsoft 365 E3 | US$36.00 | US$39.00 |
| Microsoft 365 E5 | US$57.00 | US$60.00 |

For each user a month. These are Microsoft's US dollar prices. Rupee prices are set separately and do not follow the same percentages, so use the [India price guide](/blog/microsoft-365-business-plans-price-india) for your budget.

## When will it reach your company?
On your first renewal after 1 July 2026. If you renewed in June 2026 for one year, that is June 2027. Look up the date now. It is under Billing in the Microsoft 365 admin centre, or ask your partner.

## Checklist for 30 days before renewal
1. **Export the user list.** Mark people who left and accounts nobody uses.
2. **Check shared addresses.** Addresses such as info@ often do not need a paid licence.
3. **Look at who uses the desktop apps.** People who only use the browser may need Business Basic.
4. **Compare Standard with Premium.** Premium did not go up, so the difference became smaller.
5. **Look for doubles.** You may be paying for another antivirus, meeting or file tool.
6. **Choose the term.** Yearly for people who will stay, monthly for short-term staff.
7. **Decide before the date.** After renewal you have seven days to reduce seats. Then you wait for the next one.

## An example
A company has 40 Business Standard users. Six people have left and ten use only the browser. At ₹860 and ₹170 a month:

- Today: 40 x ₹860 = ₹34,400
- After the check: 24 x ₹860 + 10 x ₹170 = ₹22,340

That is ₹12,060 less every month, before GST, without taking anything from people who need it. The numbers are only an example.
`,
    faqs: [
      { q: 'Did Microsoft 365 prices go up in 2026?', a: 'Yes. Microsoft raised list prices for most commercial plans from 1 July 2026. Business Premium stayed the same in US dollars.' },
      { q: 'Can I keep the old price?', a: 'Until your current term ends. At the first renewal after 1 July 2026 the new price applies.' },
      { q: 'How can we pay less at renewal?', a: 'Remove unused seats, move light users to a smaller plan and use yearly terms for permanent staff. Do it before the renewal date.' },
    ],
    sources: [
      { name: '2026 Microsoft 365 packaging and pricing updates (Microsoft)', url: 'https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates' },
      { name: 'Microsoft 365 Business plans, India', url: 'https://www.microsoft.com/en-in/microsoft-365/business/microsoft-365-plans-and-pricing' },
      { name: 'Cancellation policy (Microsoft)', url: 'https://learn.microsoft.com/en-us/partner-center/customers/new-commerce-cancellation-policy' },
    ],
    related: ['what-is-a-microsoft-csp-partner', 'microsoft-365-business-plans-price-india', 'microsoft-365-e3-vs-e5'],
  },
  {
    slug: 'what-is-a-managed-service-provider',
    title: 'What is a managed service provider, and do you need one?',
    metaTitle: 'What Is a Managed Service Provider? Cost and Contract Tips',
    metaDescription: 'What a managed service provider does, what managed IT services cost in India, how it compares with your own IT person and what the contract must say.',
    topic: 'Cloud', tags: ['managed service provider', 'managed IT services', 'managed IT services cost India', 'IT outsourcing'],
    published: D, updated: D, service: { href: '/services/managed-support', name: 'Managed IT services' },
    answer: 'A managed service provider looks after some or all of a company’s IT for a regular fee. The work can include user support, laptops, Microsoft 365, cloud, security and backup. You pay for things to keep working, not for each repair. It suits companies that are too large for no IT help and too small for a full IT team.',
    body: `
## What does a managed service provider do?
| Area | Typical work | Often costs extra |
| People | Helpdesk, new accounts, leavers | Night and holiday support |
| Devices | Setup, updates, protection | Hardware and repairs |
| Microsoft 365 | Users, licences, settings | Large migrations |
| Cloud | Monitoring, updates, cost review | New systems |
| Security | Sign-in rules, alerts, email protection | Round-the-clock response |
| Backup | Setup, checks, restore tests | Storage |

## What do managed IT services cost in India?
Few providers publish prices. One cost guide gives US$25 to US$60 for each user a month in India and Southeast Asia. It was written by a company that sells these services, so treat it as a rough idea.

These are not our prices. A quotation depends on people, devices, hours and what is covered.

Licences, laptops and cloud usage are normally separate. When you compare two offers, ask both for the same list.

## Provider or your own IT person?
| Question | Provider | Own IT person |
| Range of skills | A team | One person |
| Knows your office | Learns it | Very well |
| Leave and resignation | Covered | A real risk |
| Sitting in your office | Only when needed | Every day |

Many companies choose both: one person inside, and a provider for cloud, security and cover.

## What must the contract say?
1. What is covered and, more important, **what is not**.
2. Hours of support, and reply times for urgent and normal problems.
3. Who owns the accounts, domains and passwords. It should be you.
4. How security problems are reported to you.
5. How you leave, and what is handed over.

## Warning signs
- Your domain or Microsoft tenant is registered in the provider's name.
- They want one shared administrator password.
- "Unlimited support" with no hours written down.
- Nobody can show a restore test.

> Start with a three-month trial for one area, such as Microsoft 365. You will learn more from that than from ten presentations.
`,
    faqs: [
      { q: 'What does MSP mean in IT?', a: 'It means managed service provider: a company that runs IT for others for a regular fee. In India, MSP also means minimum support price for crops, which is not related.' },
      { q: 'How many employees do you need before a provider makes sense?', a: 'Often around ten. Below that, paid help for each problem and a yearly check can be enough.' },
      { q: 'What is the difference between managed services and outsourcing?', a: 'Outsourcing means giving any work to another company. Managed services is one kind: continuing care with a fixed fee and agreed results.' },
      { q: 'Can a provider work with our present IT team?', a: 'Yes. This is called co-managed IT. The team keeps some work, and the provider takes the rest or covers leave.' },
    ],
    sources: [
      { name: 'Managed IT services cost guide (Aalpha)', url: 'https://www.aalpha.net/blog/how-much-does-managed-it-services-cost/' },
    ],
    related: ['microsoft-365-backup', 'what-is-microsoft-intune', 'azure-cost-optimization'],
  },
  {
    slug: 'microsoft-365-backup',
    title: 'Does Microsoft 365 back up your data?',
    metaTitle: 'Microsoft 365 Backup: What Is Kept, How Long and the Cost',
    metaDescription: 'How long Microsoft 365 keeps deleted mail and files, what Microsoft 365 Backup adds, what it costs and how to decide if your company needs a backup.',
    topic: 'Security', tags: ['Microsoft 365 backup', 'Office 365 backup', 'SharePoint recovery', 'deleted email recovery'],
    published: D, updated: D, service: { href: '/services/backup-disaster-recovery', name: 'Backup and disaster recovery' },
    answer: 'Microsoft keeps your service running and lets you recover deleted items for a limited time: 14 days for permanently deleted mail by default, and 93 days for SharePoint files. It does not keep a long-term backup unless you pay for one. Microsoft 365 Backup and products from other companies fill that gap.',
    body: `
## How long are deleted items kept?
| Data | Normal time | Can you change it? |
| Permanently deleted email | 14 days | Yes, up to 30 days |
| SharePoint files | 93 days | No, use retention rules or a backup |
| Data under a retention rule or legal hold | As long as the rule says | Yes, by an administrator |

After that the item is gone, unless you have a backup or a retention rule.

## Is a retention rule the same as a backup?
No. A retention rule keeps content so it can be found later, often for legal reasons. A backup lets you bring back many files or a whole mailbox as they were at one moment. After ransomware you want the second.

## What does Microsoft 365 Backup add?
It is Microsoft's own paid service for Exchange, OneDrive and SharePoint.

- **Price:** US$0.15 for each GiB of protected content a month. Restores are free.
- **How long:** one year by default. Other periods can be chosen.
- **Mail:** restore points every 10 minutes.
- **Files:** restore points every 10 minutes for the last 14 days, then weekly.

## A cost example
You protect 500 GiB of mail and files. 500 x US$0.15 = US$75 a month. Deleted content is still counted until its period ends, so the amount falls slowly after a clean-up.

You can protect only what matters. The finance site and the leaders' mailboxes are often a better start than everything.

## Microsoft's service or another company's?
| Question | Microsoft 365 Backup | Other products |
| Where the copy is kept | Inside Microsoft's service | Often outside it |
| Speed of large restores | A main strength | Differs |
| Other systems | Microsoft 365 only | Often more |
| Price model | By size | Often by user |

If your policy or a customer asks for a copy outside Microsoft, you need another product.

## Do you need a backup?
Yes, if any of these is true:

- A file deleted four months ago could cost you money or a legal case.
- People leave and their mail may be needed later.
- A customer or auditor asks how you recover from ransomware.

> Whatever you choose, restore something every three months. Pick one mailbox and one folder, and write down how long it took.
`,
    faqs: [
      { q: 'Can I recover an email deleted two months ago?', a: 'Usually not without a backup, a retention rule or a legal hold. Permanently deleted mail is kept for 14 days by default and 30 days at most.' },
      { q: 'How long does SharePoint keep deleted files?', a: '93 days from the time the file was deleted from its original place.' },
      { q: 'How much does Microsoft 365 Backup cost?', a: 'The list price is US$0.15 for each GiB of protected content a month. There is no charge for restoring.' },
      { q: 'What happens to the mail of a person who leaves?', a: 'If you simply delete the account, the mailbox is removed after a short period. Convert it to a shared mailbox or back it up before you remove the licence.' },
    ],
    sources: [
      { name: 'Change how long deleted items are kept (Microsoft)', url: 'https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention' },
      { name: 'Restore deleted items in SharePoint (Microsoft)', url: 'https://support.microsoft.com/en-us/office/restore-deleted-items-from-the-site-collection-recycle-bin-5fa924ee-16d7-487b-9a0a-021b9062d14b' },
      { name: 'Microsoft 365 Backup overview (Microsoft)', url: 'https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview' },
      { name: 'Microsoft 365 Backup pricing (Microsoft)', url: 'https://learn.microsoft.com/en-us/microsoft-365/backup/backup-pricing' },
    ],
    related: ['what-is-a-managed-service-provider', 'what-is-microsoft-purview', 'dpdp-act-compliance-checklist'],
  },
  {
    slug: 'azure-cost-optimization',
    title: 'How to reduce your Azure bill, in the right order',
    metaTitle: 'Azure Cost Optimization: 8 Steps to Cut Your Azure Bill',
    metaDescription: 'Azure cost optimization in the right order: delete, turn off, resize, then buy reservations or a savings plan. With an example and a monthly routine.',
    topic: 'Cloud', tags: ['Azure cost optimization', 'reduce Azure bill', 'Azure reservations', 'Azure savings plan'],
    published: D, updated: D, service: { href: '/services/azure-managed-services', name: 'Azure managed services' },
    answer: 'To reduce an Azure bill, work in this order: delete what nobody uses, turn off what is needed only in office hours, shrink what is too large, and only then buy discounts. Reservations can save up to 72% and savings plans up to 65%, but they lock in waste if you buy them first.',
    body: `
## Where do you start?
Open **Cost Management** in the Azure portal and group the last month by resource. In most small setups five or six items make most of the bill. Work on those and ignore the rest for now.

## The eight steps
1. **Delete leftovers.** Look for disks without a server, old snapshots, unused public addresses and forgotten test databases.
2. **Turn off at night.** A test server needed for 50 hours a week runs 168. Turning it off saves about 70% of its compute cost. The disk still costs money.
3. **Check Azure Advisor.** It lists idle and oversized machines without charge.
4. **Resize.** If a server uses 10% of its processor for a month, try a smaller size.
5. **Move old files.** Data nobody opens can go to a cooler storage level. Reading it back costs more, so check first.
6. **Use licences you own.** Azure Hybrid Benefit can apply to Windows Server and SQL Server licences with Software Assurance.
7. **Buy the discount.** Now you know what really stays.
8. **Set a budget alert.** A mail at 80% of the budget is better than a surprise.

## Reservation or savings plan?
| Question | Reservation | Savings plan |
| Largest saving, says Microsoft | Up to 72% | Up to 65% |
| Term | One or three years | One or three years |
| Best for | A server or database that will not change | Steady use, but machines may change |
| Risk | You pay even if you stop using it | You pay the agreed amount every hour |

"Up to" is the best case. Look at the price for your own size and region.

## An example
A company pays ₹1,00,000 a month: ₹60,000 for two production servers, ₹25,000 for a test server and ₹15,000 for storage.

- The test server is turned off at night and on weekends. Compute falls by about 70%, so roughly ₹17,000 is saved.
- Old disks worth ₹4,000 are deleted.
- The new bill is about ₹79,000, before any discount.

Only the two production servers are now worth a reservation. The numbers are only an example.

## A monthly routine
| Week | Work |
| 1 | Compare the bill with last month and find the three largest changes |
| 2 | Read the Azure Advisor list |
| 3 | Delete or resize, with approval |
| 4 | Check budgets, tags and owners |

> Give every resource an owner tag. If nobody claims it in two weeks, turn it off. If nobody complains in another two, delete it.
`,
    faqs: [
      { q: 'What is the fastest way to reduce Azure costs?', a: 'Turn off test servers outside working hours and delete unused disks. Both can be done today and need no contract.' },
      { q: 'Does a stopped Azure server still cost money?', a: 'If it is stopped and deallocated, compute charges end, but the disk and some addresses still cost money. If you only shut it down inside Windows or Linux, compute can still be charged.' },
      { q: 'Are Azure reservations worth it?', a: 'Yes, for servers and databases that will run for at least a year at the same size. Not for something you may delete or resize next month.' },
      { q: 'Is Azure Advisor free?', a: 'Yes. Its cost recommendations are included with your Azure account.' },
    ],
    sources: [
      { name: 'Cost Management best practices (Microsoft)', url: 'https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/cost-mgt-best-practices' },
      { name: 'Reduce Azure costs with recommendations (Microsoft)', url: 'https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-opt-recommendations' },
      { name: 'Azure pricing overview (Microsoft)', url: 'https://azure.microsoft.com/en-us/pricing' },
    ],
    related: ['azure-vs-aws', 'cloud-migration-strategy', 'what-is-a-managed-service-provider'],
  },
];
