import type { ShapeName } from '@/components/thread/cue';

export type Tool = {
  slug: string;
  name: string;
  /** Last words of the headline, shown in red. */
  accent: string;
  menu: string;
  note: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  shape: ShapeName;
  word: string;
  tags: string[];
  body: string;
  faqs: { q: string; a: string }[];
  related: string[];
  help: { title: string; href: string; name: string };
  sources?: { name: string; url: string }[];
  /** When it changed later than TOOLS_UPDATED. */
  updated?: string;
};

export const TOOLS_UPDATED = '2026-12-25';

export const TOOLS: Tool[] = [
  {
    slug: 'microsoft-365-health-check',
    name: 'Microsoft 365 Health Check',
    accent: 'Health Check',
    menu: 'Microsoft 365 health check',
    note: 'Twelve questions, one list',
    metaTitle: 'Microsoft 365 Health Check: Free Security and Licence Test',
    metaDescription: 'Free Microsoft 365 health check. Answer 12 questions on sign-in, sharing, devices, backup and licences, and get a score with a list of what to fix first.',
    lead: 'Answer twelve questions. Get a score and a list of what to fix first. Nothing is saved or sent.',
    shape: 'sphere',
    word: 'check',
    tags: ['12 questions', 'Nothing is saved', 'No sign-up'],
    updated: '2026-12-31',
    body: `
## How is the score calculated?
Each question has a weight. Sign-in, former employees and administrator accounts count most, because they are behind the worst surprises. Your score is the weight of your "yes" answers out of the total.

"Not sure" counts the same as "no". If nobody knows, nobody has checked.

## What does the score mean?
| Score | Meaning |
| 85 to 100 | The basics are in place. Check again in three months |
| 60 to 84 | A few gaps. Fix the red items this week |
| Below 60 | Start with sign-in and former employees today |

The score is our own simple guide. It is not Microsoft Secure Score, which reads your real settings. You can find that one in the Microsoft Defender portal.

## The three things to do first
1. **Multi-factor sign-in for everyone.** A stolen password alone is then not enough.
2. **Block former employees.** Look at the user list next to the salary list.
3. **Reduce global administrators.** Microsoft recommends fewer than five.
`,
    faqs: [
      { q: 'What is a Microsoft 365 health check?', a: 'A review of the settings that matter most: sign-in, administrators, sharing, devices, email protection, backup and licences. It shows risks and money spent on things nobody uses.' },
      { q: 'Do you see my answers?', a: 'No. The answers stay in your browser and disappear when you close the page.' },
      { q: 'Is this the same as Microsoft Secure Score?', a: 'No. Secure Score reads the real settings of your tenant. This check asks you simple questions, and it also covers licences, backup and renewals.' },
      { q: 'How often should we do it?', a: 'Every three months, and after large changes such as many new employees or a new IT provider.' },
    ],
    related: ['microsoft-365-license-calculator', 'dmarc-checker', 'microsoft-tenant-id-lookup'],
    help: { title: 'Want somebody to fix the list?', href: '/services/microsoft-365-managed-services', name: 'Microsoft 365 managed services' },
  },
  {
    slug: 'software-cost-calculator',
    name: 'Software Cost Calculator',
    accent: 'Cost Calculator',
    menu: 'Pay once or monthly?',
    note: 'Subscription against one-time cost',
    metaTitle: 'Software Cost Calculator: One-Time Payment vs Subscription',
    metaDescription: 'Compare subscription software with a one-time payment. Add users, monthly fee, setup, server and support to see the 1, 3 and 5 year cost. Free, no sign-up.',
    lead: 'Type in what a subscription costs you today. See when paying once becomes cheaper, or if it never does.',
    shape: 'coins',
    word: 'cost',
    tags: ['1, 3 and 5 years', 'In rupees', 'No sign-up'],
    updated: '2026-12-31',
    body: `
## How the calculator works
**Subscription** = people x monthly fee x months.

**Paying once** = setup + server cost for every month + support for every year.

Paying once becomes cheaper after this many months: setup divided by the difference between the two monthly costs.

## What people forget to count
- **People who only look.** Managers, drivers and shop staff often need a paid seat just to see one screen.
- **Price rises.** A subscription can become more expensive at renewal. This calculator keeps the fee the same, so the real difference may be larger.
- **Support for software you own.** Somebody must install updates and check backups. Do not leave this box at zero.
- **Moving.** Cleaning and moving data costs time with both choices.

## How to read the result
If paying once needs more than three years to become cheaper, a subscription is usually the safer choice. Your needs may change before then.
`,
    faqs: [
      { q: 'How do I compare a subscription with a one-time payment?', a: 'Add everything you will pay over the same period, usually three years. For paid-once software include setup, server, support and changes, not only the first price.' },
      { q: 'When is a one-time payment cheaper?', a: 'When many people use the software for a long time. For example, 20 people at ₹1,400 a month cost ₹28,000 a month, so a setup of ₹3,00,000 with ₹8,000 a month in running costs pays back in 15 months.' },
      { q: 'Are the numbers in the calculator your prices?', a: 'No. They are example numbers so that you can see how it works. We give a quotation after we understand what you need.' },
    ],
    related: ['microsoft-365-license-calculator', 'uptime-calculator', 'email-signature-generator'],
    help: { title: 'Want software you own?', href: '/guava', name: 'See Guava products' },
  },
  {
    slug: 'microsoft-365-license-calculator',
    name: 'Microsoft 365 License Calculator',
    accent: 'License Calculator',
    menu: 'Microsoft 365 licenses',
    note: 'Find the right plan and the waste',
    metaTitle: 'Microsoft 365 License Calculator: Plans and Costs 2026',
    metaDescription: 'Find the cheapest Microsoft 365 plan that fits, add up your cost in dollars, euros, pounds or rupees, and see what unused licenses cost you. Free.',
    lead: 'Find the cheapest plan that does what your team needs, then see what your current mix really costs.',
    shape: 'coins',
    word: 'plans',
    tags: ['4 currencies', 'Business and Enterprise', 'Unused licenses'],
    body: `
## How to choose a Microsoft 365 plan
Start with three questions. They settle most cases.

1. **Do people need desktop apps?** If they live in a browser or on a phone, Business Basic is enough. If they need desktop Word, Excel and Outlook, start at Business Standard.
2. **Must you manage laptops and phones?** Business Premium adds device management and stronger protection against phishing. Buying those separately usually costs more.
3. **Do you have more than 300 people?** Each Business plan stops at 300 users. Above that you mix in Office 365 or Microsoft 365 Enterprise plans.

## Microsoft 365 prices by country
| Plan | US | UK | Euro | India |
| Business Basic | $7.00 | £5.40 | €6.07 | ₹170 |
| Business Standard | $14.00 | £10.80 | €12.13 | ₹860 |
| Business Premium | $22.00 | £16.90 | €19.06 | ₹1,830 |
| Microsoft 365 E3 | $39.00 | £33.50 | €37.78 | ₹3,245 |
| Microsoft 365 E5 | $60.00 | £51.60 | €58.13 | ₹4,990 |

These are Microsoft's list prices per user per month, paid yearly, before tax. Euro prices are for Ireland. We read them on 25 December 2026.

## Where companies overspend
- **Licenses for people who left.** Check sign-in activity every quarter and remove seats at renewal.
- **One plan for everyone.** Warehouse, shop and field staff rarely need desktop apps.
- **Paying twice for security.** Many teams buy a separate product for something Business Premium or E5 already includes.
- **Month to month by default.** Flexible terms cost about 20% more. Keep them for seasonal staff only.
`,
    faqs: [
      { q: 'Can a company in the US, UK or UAE buy Microsoft 365 at the Indian price?', a: 'Not through a reseller. Microsoft lets each reseller sell only to customers in its own region, and India is a region of its own. A company outside India buys at its local price. The real savings come from picking the right plan and removing unused seats.' },
      { q: 'What is the difference between Business Premium and Microsoft 365 E3?', a: 'Both include desktop apps and device management. Business Premium stops at 300 users and includes stronger email protection. E3 has no user limit, larger mailboxes and more compliance tools. Below 300 users, Business Premium is usually the better value.' },
      { q: 'Can I mix different plans in one company?', a: 'Yes. You can give each person a different plan in the same tenant, and most companies should.' },
      { q: 'Did Microsoft 365 prices go up in 2026?', a: 'Yes. On 1 July 2026 Microsoft raised list prices for several plans. In the US, Business Basic went from $6 to $7 and Business Standard from $12.50 to $14. Business Premium stayed at $22.' },
    ],
    related: ['microsoft-tenant-id-lookup', 'dmarc-checker', 'email-signature-generator'],
    help: { title: 'Want a second look at your licenses?', href: '/services/cloud-marketplace', name: 'Cloud Marketplace' },
    sources: [
      { name: 'Microsoft 365 business plans and pricing (US)', url: 'https://www.microsoft.com/en-us/microsoft-365/business/microsoft-365-plans-and-pricing' },
      { name: 'Microsoft 365 enterprise plans and pricing (US)', url: 'https://www.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-plans-and-pricing' },
      { name: 'Microsoft 365 business plans and pricing (India)', url: 'https://www.microsoft.com/en-in/microsoft-365/business/microsoft-365-plans-and-pricing' },
      { name: 'Reseller regions, Microsoft Partner Center', url: 'https://learn.microsoft.com/en-us/partner-center/enroll/regional-authorization-overview' },
    ],
  },
  {
    slug: 'subnet-calculator',
    name: 'Subnet Calculator for Azure, AWS and any network',
    accent: 'any network',
    menu: 'Subnet calculator',
    note: 'With Azure and AWS rules built in',
    metaTitle: 'Subnet Calculator: IPv4 CIDR for Azure, AWS and More',
    metaDescription: 'Free IPv4 subnet calculator. Get the range, mask and usable hosts for any CIDR, split it into smaller subnets, and see the real count on Azure and AWS.',
    lead: 'Type a CIDR or click the bits. You get the range, the mask and the number of addresses your cloud really leaves you.',
    shape: 'arches',
    word: 'subnet',
    tags: ['CIDR', 'Azure and AWS', 'Subnet splitter'],
    body: `
## Why cloud subnets have fewer addresses
On an ordinary network, two addresses in each subnet are set aside: the network address and the broadcast address. Clouds keep more for themselves.

| Network | Addresses kept | Smallest subnet | Usable in a /24 |
| Ordinary network | 2 | /32 | 254 |
| Azure | 5 | /29 | 251 |
| AWS | 5 | /28 | 251 |
| Google Cloud | 4 | /29 | 252 |

This matters most in small subnets. An Azure /29 has eight addresses, and only three are left for you.

## CIDR cheat sheet
| Prefix | Mask | Addresses | Usable hosts |
| /16 | 255.255.0.0 | 65,536 | 65,534 |
| /20 | 255.255.240.0 | 4,096 | 4,094 |
| /22 | 255.255.252.0 | 1,024 | 1,022 |
| /24 | 255.255.255.0 | 256 | 254 |
| /26 | 255.255.255.192 | 64 | 62 |
| /28 | 255.255.255.240 | 16 | 14 |
| /30 | 255.255.255.252 | 4 | 2 |

## Planning tips
- **Never overlap with your office.** If a cloud network uses the same range as your office or a partner, you cannot connect the two later without renumbering.
- **Leave room.** Give each environment a /16 or /20 and cut subnets out of it. Growing a subnet that is already full is painful.
- **Check the special subnets.** Gateways, firewalls and container clusters often need a minimum size, so look that up before you cut the space.
`,
    faqs: [
      { q: 'How do I work out the number of hosts in a subnet?', a: 'Take 32 minus the prefix and raise 2 to that power. A /26 gives 2 to the power of 6, which is 64 addresses. Then take away the reserved ones: 2 on an ordinary network, 5 on Azure and AWS.' },
      { q: 'What is the smallest subnet in Azure and AWS?', a: 'Azure accepts /29, which leaves 3 usable addresses. AWS stops at /28, which leaves 11.' },
      { q: 'What is a wildcard mask?', a: 'It is the subnet mask turned inside out. For 255.255.255.0 the wildcard mask is 0.0.0.255. Routers and firewalls use it in access rules.' },
      { q: 'Which IP ranges are private?', a: '10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. They are free to use inside any company and are never routed on the public internet.' },
    ],
    related: ['uptime-calculator', 'mx-lookup', 'microsoft-tenant-id-lookup'],
    help: { title: 'Planning a cloud network?', href: '/services/cloud-infrastructure', name: 'Cloud Infrastructure' },
    sources: [
      { name: 'Azure Virtual Network FAQ', url: 'https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq' },
      { name: 'Subnet sizing, Amazon VPC', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html' },
      { name: 'Subnets, Google Cloud VPC', url: 'https://cloud.google.com/vpc/docs/subnets' },
    ],
  },
  {
    slug: 'email-signature-generator',
    name: 'Email Signature Generator for Outlook and Gmail',
    accent: 'Outlook and Gmail',
    menu: 'Email signature generator',
    note: 'Ready for Outlook and Gmail',
    metaTitle: 'Free Email Signature Generator for Outlook and Gmail',
    metaDescription: 'Make a clean, professional email signature in a minute. Works in Outlook and Gmail. Free, no sign-up, no watermark, and it stays in your browser.',
    lead: 'Fill in your details, pick a layout and paste it into your email. No sign-up, no watermark.',
    shape: 'bow',
    word: 'sign',
    tags: ['No sign-up', 'Outlook safe', 'Copy HTML'],
    body: `
## How to add the signature
### New Outlook and Outlook on the web
Open Settings, search for Signatures, choose New signature, paste, and save. Then pick it as the default for new messages and replies.
### Classic Outlook for Windows
Go to File, Options, Mail, then Signatures. Choose New, paste into the box with Ctrl and V, and press OK.
### Gmail
Open Settings, See all settings, and scroll to Signature on the General tab. Create a new one, paste, and save changes at the bottom.

## What makes a good signature
- **Keep it to four or five lines.** Name, role, company, one phone number, one link.
- **Use one colour.** Your brand colour on the name or the line is enough.
- **Do not put everything in one picture.** Many mail apps block images, so the reader sees an empty box and cannot copy your number.
- **Host the logo online.** A web address works everywhere. A picture pasted from your computer often arrives as an attachment.

## Setting one signature for the whole company
Asking everyone to paste a signature never quite works. In Microsoft 365 an administrator can add a standard footer to all outgoing mail with a mail flow rule in the Exchange admin centre. It uses each person's name and title from the directory, so nobody has to do anything.
`,
    faqs: [
      { q: 'Is this email signature generator really free?', a: 'Yes. There is no sign-up, no watermark and no limit. The signature is built in your browser, so your details are not sent to us.' },
      { q: 'Why does my signature look different in Outlook on Windows?', a: 'Classic Outlook shows email with the Word engine, which ignores a lot of modern design. This tool uses simple tables and built-in styles, which Outlook understands.' },
      { q: 'How do I add my logo?', a: 'Put the logo on your website and paste its web address, starting with https. A width of about 200 pixels looks sharp, and the signature shows it at 96.' },
    ],
    related: ['dmarc-checker', 'email-header-analyzer', 'microsoft-365-license-calculator'],
    help: { title: 'Want one signature for the whole company?', href: '/services/workplace-productivity', name: 'Workplace Productivity' },
  },
  {
    slug: 'dmarc-checker',
    name: 'DMARC Checker and Record Generator',
    accent: 'Record Generator',
    menu: 'DMARC checker',
    note: 'Check a record or make one',
    metaTitle: 'DMARC Checker and DMARC Record Generator (Free)',
    metaDescription: 'Check any domain’s DMARC record in seconds and get a plain-English verdict. Then build a correct DMARC record with the free generator. No sign-up.',
    lead: 'See whether criminals can send email in your name, in plain English. Then make the record that stops them.',
    shape: 'sphere',
    word: 'dmarc',
    tags: ['Live DNS check', 'Record generator', 'Plain English'],
    body: `
## What DMARC does
DMARC tells the world what to do with email that claims to be from you but is not. It builds on two other checks. **SPF** lists the servers allowed to send for you. **DKIM** puts a tamper-proof signature on each message. DMARC says that at least one of them must match your domain, and what should happen if neither does.

## The three policies
| Policy | What happens to fake email | When to use it |
| p=none | Delivered as normal, but reported to you | The first few weeks |
| p=quarantine | Goes to the spam folder | Once your own senders pass |
| p=reject | Refused before it arrives | The goal |

## How to get to reject safely
1. Publish a record with p=none and a report address.
2. Read the reports for two to four weeks. List every service that sends as you: newsletters, invoices, support desk, website forms.
3. Fix each one with [SPF](/tools/spf-checker) or [DKIM](/tools/dkim-checker).
4. Move to quarantine, wait, then move to reject.

> Google and Yahoo have asked bulk senders for a DMARC record since February 2024, and Microsoft followed for Outlook.com in May 2025. Without one, large mailings can land in spam or be refused.
`,
    faqs: [
      { q: 'Where do I add a DMARC record?', a: 'In the DNS settings of your domain, usually at the company where you bought it. Add a TXT record with the name _dmarc and paste the record as its value.' },
      { q: 'Is p=none good enough?', a: 'It meets the basic rules of Google, Yahoo and Microsoft, but it does not stop anyone. Fake email is still delivered. Treat it as the first step.' },
      { q: 'Can DMARC block my own email?', a: 'Yes, if you move to quarantine or reject before all your services pass SPF or DKIM. That is why you start with p=none and read the reports.' },
      { q: 'How long does a DMARC change take?', a: 'Often a few minutes, and at most as long as the TTL on the old record, which is commonly one hour.' },
    ],
    related: ['spf-checker', 'dkim-checker', 'email-header-analyzer'],
    help: { title: 'Want to reach reject without losing email?', href: '/services/security', name: 'Security' },
    sources: [
      { name: 'Use DMARC to validate email, Microsoft Learn', url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure' },
      { name: 'Email sender guidelines, Google', url: 'https://support.google.com/a/answer/81126' },
    ],
  },
  {
    slug: 'spf-checker',
    name: 'SPF Checker with lookup counter',
    accent: 'lookup counter',
    menu: 'SPF checker',
    note: 'Counts your 10 lookups',
    metaTitle: 'SPF Checker: Validate Your SPF Record and Count DNS Lookups',
    metaDescription: 'Free SPF record checker. See every service allowed to send email for your domain, count the 10 DNS lookups, and find mistakes that send your email to spam.',
    lead: 'See everyone who may send email as you, and whether you have passed the limit of 10 lookups.',
    shape: 'knot',
    word: 'spf',
    tags: ['Lookup counter', 'Full include tree', 'Live DNS check'],
    body: `
## The rule that breaks most SPF records
An SPF record may trigger at most 10 DNS lookups. Every **include**, **a**, **mx**, **exists** and **redirect** counts, and so do the ones hidden inside the services you include. Pass the limit and SPF fails for all of your email, even the genuine messages. The checker above opens every include and counts them for you.

## A correct record for Microsoft 365
If Microsoft 365 is your only sender, this is all you need:

> v=spf1 include:spf.protection.outlook.com -all

For Google Workspace, use include:_spf.google.com instead. When you use both, or add a newsletter service, put every include in the same record. A domain may have only one.

## How to get back under 10 lookups
- **Remove services you no longer use.** Old newsletter and helpdesk tools are the usual cause.
- **Move bulk mail to a subdomain.** Newsletters sent from news.yourcompany.com get their own record and their own 10 lookups.
- **Drop a and mx** when your website and mail servers do not send email themselves.
- **Lean on DKIM.** If a service signs with DKIM for your domain, DMARC passes even without that service in SPF.
`,
    faqs: [
      { q: 'What is the difference between ~all and -all?', a: '-all tells receivers to reject servers that are not on your list. ~all tells them to accept but mark as suspicious. With DMARC at quarantine or reject, both work well.' },
      { q: 'Can I have two SPF records?', a: 'No. If a domain has two, receivers return a permanent error and SPF fails. Join them into one record.' },
      { q: 'Why does SPF fail when email is forwarded?', a: 'The forwarding server is not on your list, so SPF fails at the final stop. DKIM usually survives forwarding, which is why you should have both.' },
    ],
    related: ['dmarc-checker', 'dkim-checker', 'mx-lookup'],
    help: { title: 'Is your real email landing in spam?', href: '/services/security', name: 'Security' },
    sources: [
      { name: 'Set up SPF for Microsoft 365, Microsoft Learn', url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-spf-configure' },
      { name: 'RFC 7208, Sender Policy Framework', url: 'https://www.rfc-editor.org/rfc/rfc7208' },
    ],
  },
  {
    slug: 'dkim-checker',
    name: 'DKIM Checker that finds your selectors',
    accent: 'finds your selectors',
    menu: 'DKIM checker',
    note: 'Finds keys and their strength',
    metaTitle: 'DKIM Checker: Find Selectors and Test Your DKIM Key (Free)',
    metaDescription: 'Free DKIM record checker. Enter a domain and we try the common selectors for Microsoft 365, Google Workspace and more, then show each key and how strong it is.',
    lead: 'Enter a domain. We try the names that common mail services use, and tell you how strong each key is.',
    shape: 'dna',
    word: 'dkim',
    tags: ['Finds selectors', 'Key strength', 'Live DNS check'],
    body: `
## What a DKIM key does
Your mail service signs each message with a private key. The public half sits in your DNS. When a message arrives, the receiver uses the public key to confirm two things: it came from your domain, and nobody changed it on the way.

## What is a selector?
A selector is just the name of a key, so a domain can have several. The full address looks like this: **selector1._domainkey.yourcompany.com**.

| Service | Usual selector |
| Microsoft 365 | selector1 and selector2 |
| Google Workspace | google |
| Zoho Mail | zoho or zmail |
| Mailchimp | k1, k2 or k3 |
| HubSpot | hs1 and hs2 |

To find yours, open an email you sent, view its headers, and look for **s=** in the DKIM-Signature line. Our [email header analyzer](/tools/email-header-analyzer) helps with the rest.

## Turning on DKIM in Microsoft 365
Microsoft signs with its own onmicrosoft.com name until you switch on signing for your domain. Open the Defender portal, find DKIM under Email authentication settings, and add the two CNAME records it shows to your DNS. Then turn signing on.
`,
    faqs: [
      { q: 'The checker found no key. Is DKIM off?', a: 'Not always. DNS cannot list all selectors, so nobody can see a name they do not guess. Find s= in the headers of an email you sent and enter it in the selector box.' },
      { q: 'Is a 1024-bit DKIM key still safe?', a: 'It still works and receivers accept it, but 2048 bits is the recommended size today. Move to it when you next change your key.' },
      { q: 'Do I need DKIM if I already have SPF?', a: 'Yes. SPF breaks when email is forwarded, while DKIM usually survives. Large mailbox providers also expect bulk senders to have both.' },
    ],
    related: ['dmarc-checker', 'spf-checker', 'email-header-analyzer'],
    help: { title: 'Need DKIM set up properly?', href: '/services/security', name: 'Security' },
    sources: [{ name: 'Set up DKIM for Microsoft 365, Microsoft Learn', url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dkim-configure' }],
  },
  {
    slug: 'mx-lookup',
    name: 'MX Lookup that names the mail provider',
    accent: 'names the mail provider',
    menu: 'MX lookup',
    note: 'Who handles a domain’s email',
    metaTitle: 'MX Lookup: Check MX Records and Find the Email Provider',
    metaDescription: 'Free MX lookup. See the mail servers for any domain, their priority and IPs, and whether it runs on Microsoft 365, Google Workspace or another provider.',
    lead: 'See where a domain’s email goes, and whether it runs on Microsoft 365, Google Workspace or something else.',
    shape: 'folds',
    word: 'mail',
    tags: ['Provider detection', 'Priority and IP', 'Live DNS check'],
    body: `
## What MX records do
MX records tell the internet which servers accept email for a domain. Each has a priority, and the **lowest number is tried first**. The others are backups.

## MX records for common services
| Service | Mail server looks like |
| Microsoft 365 | yourcompany-com.mail.protection.outlook.com |
| Google Workspace | smtp.google.com, or aspmx.l.google.com |
| Zoho Mail | mx.zoho.com or mx.zoho.in |

If you see a security company such as Proofpoint or Mimecast, email passes through its filter first and then goes on to the real mailbox.

## Moving email to a new provider
1. Lower the TTL on your MX records to five minutes a day before the move.
2. Create all mailboxes on the new side and copy the old email.
3. Change the MX records at a quiet time.
4. Update your [SPF](/tools/spf-checker) and [DKIM](/tools/dkim-checker) records on the same day.
5. Keep the old service running for two weeks, because some servers are slow to notice.

Our guide covers the full move: [Google Workspace to Microsoft 365 migration](/blog/google-workspace-to-microsoft-365-migration).
`,
    faqs: [
      { q: 'How long do MX record changes take?', a: 'Up to the TTL on the old record, often one hour and sometimes a day. Lower the TTL before you plan a move.' },
      { q: 'What does it mean when a domain has no MX record?', a: 'It is not set up to receive email. Some servers will try the website address instead, but you should not rely on that.' },
      { q: 'Can I use two email providers on one domain?', a: 'Yes, but not simply by listing both in MX. One provider must receive everything and forward the right mailboxes to the other, which is called split delivery.' },
    ],
    related: ['spf-checker', 'dmarc-checker', 'microsoft-tenant-id-lookup'],
    help: { title: 'Moving your company email?', href: '/services/workplace-productivity', name: 'Workplace Productivity' },
  },
  {
    slug: 'email-header-analyzer',
    name: 'Email Header Analyzer for suspicious mail',
    accent: 'suspicious mail',
    menu: 'Email header analyzer',
    note: 'Spot fakes and slow delivery',
    metaTitle: 'Email Header Analyzer: Trace an Email and Spot Fakes',
    metaDescription: 'Paste email headers to see where a message really came from, whether SPF, DKIM and DMARC passed, and what was slow. Runs in your browser. Free.',
    lead: 'Paste the headers to see who really sent it, whether it passed the checks, and where it was delayed.',
    shape: 'steps',
    word: 'trace',
    tags: ['Private', 'Fraud signs', 'Delay by server'],
    body: `
## How to find the full headers
- **New Outlook and Outlook on the web:** open the message, select the three dots, then View, then View message details.
- **Classic Outlook for Windows:** open the message in its own window, then File, Properties, and copy the Internet headers box.
- **Gmail:** open the message, select the three dots, then Show original.
- **Apple Mail:** choose View, Message, All Headers.

## How to read the result
| What you see | What it means |
| DMARC pass | The sender really controls the domain in the From line |
| DMARC fail | The From line may be fake. Do not trust it |
| Reply-To on another domain | Your answer goes to someone else. A classic sign of payment fraud |
| Spam level 5 or more | Microsoft treated it as spam |
| One slow step | That server held the message. Look there for the delay |

> A pass is not a promise. Criminals can register a look-alike domain and pass every check. Read the domain letter by letter, and confirm any change of bank details by phone.

## Got a suspicious message at work?
Do not click, reply or forward it. Use the Report button in Outlook so your security team sees the original. If someone already paid or typed a password, tell your bank and reset the account at once.
`,
    faqs: [
      { q: 'Is it safe to paste email headers here?', a: 'Yes. The analysis runs in your own browser and nothing is sent to our servers. You can turn off your internet connection after the page loads and it still works.' },
      { q: 'Can email headers show who sent a message?', a: 'They show which servers it passed through and which domain takes responsibility for it. They rarely show the person or their home address, because webmail services hide it.' },
      { q: 'Can headers be faked?', a: 'The lines added before your own provider received the message can be. The lines added by your provider, at the top, can be trusted.' },
    ],
    related: ['dmarc-checker', 'dkim-checker', 'spf-checker'],
    help: { title: 'Seeing more fake email lately?', href: '/services/security', name: 'Security' },
    sources: [{ name: 'Anti-spam message headers, Microsoft Learn', url: 'https://learn.microsoft.com/en-us/defender-office-365/message-headers-eop-mdo' }],
  },
  {
    slug: 'microsoft-tenant-id-lookup',
    name: 'Microsoft Tenant ID Lookup',
    accent: 'Tenant ID Lookup',
    menu: 'Microsoft tenant ID lookup',
    note: 'From any company domain',
    metaTitle: 'Microsoft Tenant ID Lookup for Microsoft 365 and Azure',
    metaDescription: 'Find the Microsoft Entra tenant ID for any domain. Enter a company domain and get the Microsoft 365 or Azure tenant ID and region. Free, with no sign-in.',
    lead: 'Enter a company domain and get its Microsoft 365 or Azure tenant ID. No sign-in and no PowerShell.',
    shape: 'question',
    word: 'tenant',
    tags: ['No sign-in', 'Entra ID', 'Region'],
    body: `
## What is a tenant ID?
A tenant is your company's own space in Microsoft's cloud. It holds your users, groups and settings for Microsoft 365, Azure and Entra ID. The tenant ID is its permanent number: 32 letters and digits that never change, even if you rename the company.

## When you need it
- Connecting an app or website to Microsoft sign-in
- Setting up single sign-on with a supplier
- Giving a partner access to your tenant
- Writing scripts with PowerShell, the Azure CLI or Terraform
- Moving mailboxes between two tenants after a merger

## Finding it from the inside
### In the Entra admin centre
Sign in at entra.microsoft.com. The tenant ID is on the Overview page.
### In the Azure portal
Search for Microsoft Entra ID and look at the Overview page.
### With the Azure CLI
Run az account show and read the tenantId line.
`,
    faqs: [
      { q: 'Is a tenant ID secret?', a: 'No. It is an identifier, like a company registration number. Microsoft publishes it so that sign-in works. Nobody can get in with a tenant ID alone.' },
      { q: 'How does this lookup work?', a: 'It reads the public sign-in document that Microsoft publishes for every connected domain. It does not sign in, and it does not touch the company’s data.' },
      { q: 'Why was no tenant found?', a: 'The domain may not be connected to Microsoft 365 or Azure. Try the domain after the @ in the company’s email addresses, which can differ from its website.' },
      { q: 'Is a tenant ID the same as a subscription ID?', a: 'No. The tenant is the company. A subscription is a billing container for Azure resources inside it, and one tenant can have many.' },
    ],
    related: ['microsoft-365-license-calculator', 'mx-lookup', 'subnet-calculator'],
    help: { title: 'Need help inside your tenant?', href: '/services/managed-support', name: 'Managed Support' },
    sources: [{ name: 'How to find your tenant ID, Microsoft Learn', url: 'https://learn.microsoft.com/en-us/entra/fundamentals/how-to-find-tenant' }],
  },
  {
    slug: 'uptime-calculator',
    name: 'Uptime and SLA Calculator',
    accent: 'SLA Calculator',
    menu: 'Uptime and SLA calculator',
    note: 'What 99.9% really allows',
    metaTitle: 'Uptime Calculator: SLA to Downtime, Plus Composite SLA',
    metaDescription: 'Turn 99.9% into minutes of downtime per day, month and year, combine several services into one composite SLA, and check the uptime you got. Free.',
    lead: 'Turn a promise like 99.9% into real minutes. Then see what happens when several services depend on each other.',
    shape: 'infinity',
    word: 'uptime',
    tags: ['Downtime allowed', 'Composite SLA', 'Actual uptime'],
    body: `
## Uptime in minutes
| Uptime | Downtime a month | Downtime a year |
| 99% | 7 h 18 min | 3 d 15 h 40 min |
| 99.5% | 3 h 39 min | 1 d 19 h 50 min |
| 99.9% | 43 min 50 s | 8 h 45 min 58 s |
| 99.95% | 21 min 55 s | 4 h 22 min 59 s |
| 99.99% | 4 min 23 s | 52 min 36 s |
| 99.999% | 26 s | 5 min 16 s |

## Why your real uptime is lower
A website that needs an app server, a database and a sign-in service is up only when all three are. Three parts at 99.9% each give 99.7% together, which is more than two hours of downtime a month. Every extra part in the chain lowers the total.

Copies work the other way. Two servers at 99.9% that can stand in for each other reach 99.9999% on paper. Real life is a little worse, because copies often share a network, a region or the same faulty update.

## What an SLA does not say
- **It is a refund rule, not a guarantee.** When a provider misses the target you normally get a credit on the bill, not your lost sales.
- **Planned maintenance is often left out** of the calculation.
- **You usually have to claim it** within a set time, with evidence.
`,
    faqs: [
      { q: 'How much downtime does 99.9% uptime allow?', a: 'About 43 minutes and 50 seconds a month, or 8 hours and 46 minutes a year.' },
      { q: 'How do I calculate a composite SLA?', a: 'Multiply the uptime of every part that must work. For example 0.9995 times 0.9999 is 0.9994, or 99.94%.' },
      { q: 'What uptime should a business website have?', a: '99.9% suits most company sites. Online shops and customer portals often aim for 99.95% or more. Each extra nine costs a lot more, so match it to what an hour offline costs you.' },
    ],
    related: ['subnet-calculator', 'microsoft-365-license-calculator', 'mx-lookup'],
    help: { title: 'Want someone watching it for you?', href: '/services/managed-support', name: 'Managed Support' },
  },
];

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);
