import type { Guide } from './types';

/** Buyer questions about business software and automation. Facts checked on 31 December 2026. */
export const BUSINESS_GUIDES: Guide[] = [
  {
    slug: 'pay-once-vs-subscription-software',
    title: 'One-time payment or subscription software: which costs less?',
    metaTitle: 'One-Time Payment vs Subscription Software: Cost in India',
    metaDescription: 'Is one-time payment software cheaper than a subscription? See the full cost over 3 years, a worked example in rupees and when each one makes sense.',
    topic: 'Business software', tags: ['one time payment software', 'one time payment CRM', 'CRM without subscription', 'software cost India'],
    published: '2026-12-31', updated: '2026-12-31',
    service: { href: '/guava', name: 'Guava products' },
    answer: 'Paying once usually costs less when many people use the software for several years. A subscription usually costs less for a small team or a short time. With paid-once software you still pay for a server, support and changes, so compare the full cost over three years and not only the first bill.',
    body: `
## What does each one include?
| Cost | Subscription | One-time payment |
| Start | Small or nothing | Setup, data and training |
| Each new person | Higher monthly bill | Usually no extra licence |
| Server | Included | You pay the cloud provider |
| Updates and support | Mostly included | Agreed separately |
| Leaving | Export your data | You keep the system and the data |

## A worked example
These numbers are only an example. They are not a quotation.

A company has 20 people who need a CRM. A subscription at ₹1,400 for each person costs ₹28,000 a month. A one-time setup costs ₹3,00,000, with ₹3,000 a month for the server and ₹60,000 a year for support.

| Time | Subscription | Paid once |
| 1 year | ₹3,36,000 | ₹3,96,000 |
| 3 years | ₹10,08,000 | ₹5,88,000 |
| 5 years | ₹16,80,000 | ₹7,80,000 |

Paying once becomes cheaper after 15 months. Now try it with 4 people. The subscription is ₹5,600 a month, but the server and support alone cost ₹8,000. Paying once never catches up.

Put in your own numbers in the [software cost calculator](/tools/software-cost-calculator).

## When is a subscription better?
- You have a small team, or need the software for less than two years.
- A ready product already fits the way you work.
- Nobody in the company wants to think about servers.

## When is paying once better?
- Many people need access, and some of them only look things up.
- You want the data in your own cloud account.
- You need changes that a ready product does not allow.

## Questions to ask before you pay once
1. What exactly is included in the setup, and what is not?
2. Who installs security updates, and what does that cost?
3. Do we get the source code and the database?
4. What happens if your company closes?
5. Can we see backups being restored?

> "Lifetime" does not always mean free for life. Ask what the seller will still do in year three, and get it in writing.
`,
    faqs: [
      { q: 'Is one-time payment software really a one-time cost?', a: 'The setup or licence is paid once. The server, support and later changes still cost money. Ask for all of these before you compare.' },
      { q: 'Is there a CRM with no monthly fee for each user?', a: 'Yes. Guava CRM is set up on your own cloud account with a one-time payment and no fee for each user. You pay your cloud provider for the server.' },
      { q: 'Who updates software that we own?', a: 'You choose. Your own IT person can do it, or you can pay a company for support. Without updates, any software becomes unsafe over time.' },
      { q: 'Is a subscription a bad choice?', a: 'No. For a small team it is often cheaper and easier. The cost becomes a problem mainly when the number of users grows.' },
    ],
    related: ['whatsapp-automation-cost-india', 'what-does-an-ai-automation-agency-do', 'microsoft-365-business-plans-price-india'],
  },
  {
    slug: 'ai-chatbot-development-cost-india',
    title: 'How much does an AI chatbot cost in India?',
    metaTitle: 'AI Chatbot Development Cost in India: 2026 Price Guide',
    metaDescription: 'AI chatbot development cost in India: published price ranges in rupees, monthly running costs, a first-year example and what makes a chatbot expensive.',
    topic: 'AI', tags: ['AI chatbot development cost', 'chatbot price India', 'WhatsApp chatbot cost', 'AI chatbot development company'],
    published: '2026-12-31', updated: '2026-12-31',
    service: { href: '/services/ai-chatbot-development', name: 'AI chatbot development' },
    answer: 'One Indian agency publishes about ₹40,000 to ₹1.5 lakh for a simple scripted chatbot, ₹1.5 lakh to ₹6 lakh for an AI chatbot that answers from your documents, and ₹6 lakh to ₹25 lakh or more for one that takes actions in your systems. Running costs come every month on top. These are market examples, not our prices.',
    body: `
## What do chatbots cost in India?
| Type | Published range | Suits |
| Scripted, with buttons | ₹40,000 to ₹1,50,000 | Collecting leads, simple questions, bookings |
| AI that answers from your content | ₹1,50,000 to ₹6,00,000 | Customer support, staff questions |
| AI that takes actions | ₹6,00,000 to ₹25,00,000 or more | Several systems, strict rules, high use |

The ranges are from one agency, Navtechy, read in December 2026. Other sellers publish very different numbers, some much higher. Use them to understand the size of a project, not to judge one quotation.

## Why are the differences so large?
Two companies can use the word chatbot for very different work.

- **Content.** Ten clean pages are easy. Four hundred old PDFs that disagree are not.
- **Connections.** Reading an order from your system costs more than showing a phone number.
- **Languages.** Hindi, Kannada or mixed writing must be tested by people who speak that way.
- **Testing.** For health, money or law, testing can cost as much as building.

## What do you pay every month?
| Cost | Depends on |
| AI model | Number and length of conversations |
| Hosting and search | Amount of content |
| WhatsApp messages | Type of message, paid to Meta |
| Care | Reading chats, correcting answers, small changes |

The same agency gives ₹2,000 to ₹15,000 a month for AI use with low traffic, and ₹1,500 to ₹20,000 for hosting.

## A first-year example
Suppose the build costs ₹3,00,000 and everything monthly costs ₹20,000.

- Build: ₹3,00,000
- Twelve months: ₹2,40,000
- First year: **₹5,40,000**

Ask every seller for this first-year number. A cheap build with an expensive month can cost more. The figures are only an example.

## Is it worth it?
Count one week of messages. If your team answers 100 repeated questions a day and each takes three minutes, that is five hours a day. If the chatbot handles half correctly, you gain about two and a half hours a day.

If you receive ten questions a day, write a better help page first.

## How can you spend less?
1. Start with one channel and the twenty most common questions.
2. Clean the content before the project starts.
3. Show a "talk to a person" button, so the bot need not handle everything.
4. Test with your own old questions before you pay in full.
5. Add bookings or orders in the second stage.
`,
    faqs: [
      { q: 'What is the cheapest way to get a chatbot?', a: 'A scripted chatbot with buttons, or a ready product with a monthly fee. It is enough when customers ask a few simple questions.' },
      { q: 'How much does a WhatsApp chatbot cost?', a: 'The build is similar to a website chatbot. Then Meta charges for messages by type, and some providers add a fee. See our WhatsApp automation cost guide.' },
      { q: 'Can I build an AI chatbot for free?', a: 'You can make a test version with free tools. For real customers you still need checked content, privacy, hosting and somebody who reads the conversations.' },
      { q: 'What does WhiteGuava charge?', a: 'We quote after seeing your real questions and the systems to connect. You get the build price and the expected monthly cost together.' },
    ],
    sources: [
      { name: 'AI chatbot development cost in India (Navtechy)', url: 'https://navtechy.com/blog/ai-chatbot-development-cost-india' },
      { name: 'WhatsApp Business Platform pricing (Meta for Developers)', url: 'https://developers.facebook.com/docs/whatsapp/pricing' },
    ],
    related: ['whatsapp-automation-cost-india', 'what-are-ai-agents', 'what-does-an-ai-automation-agency-do'],
  },
  {
    slug: 'whatsapp-automation-cost-india',
    title: 'How much does WhatsApp automation cost in India?',
    metaTitle: 'WhatsApp Automation Cost in India: Full Price Breakdown',
    metaDescription: 'What WhatsApp automation costs in India: Meta message charges, provider fees, setup and support, with an example and simple ways to keep the bill low.',
    topic: 'Business software', tags: ['WhatsApp automation cost', 'WhatsApp Business API price India', 'WhatsApp chatbot'],
    published: '2026-12-31', updated: '2026-12-31',
    service: { href: '/services/whatsapp-ai', name: 'WhatsApp automation' },
    answer: 'WhatsApp automation has four costs: Meta charges for messages, a possible fee from the WhatsApp provider, the setup, and support. Meta charges for each delivered message, and the price depends on the type of message. Marketing messages cost much more than order updates.',
    body: `
## What does Meta charge for?
Meta charges for each message that is delivered. Messages that customers send to you are free.

| Type | Example | Cost |
| Marketing | Offers, new products | Highest |
| Utility | Order update, bill, reminder | Low |
| Authentication | One-time password | Low |
| Service | Your answers to a customer | First 1,000 a month for each number are free |

Since 1 October 2026, service messages after the first 1,000 in a month are charged too. Messages can also be free for some days after a customer writes to you from a click-to-WhatsApp advertisement.

## What are the rates in rupees?
A price guide for India, checked in December 2026, lists ₹0.8631 for a marketing message and ₹0.1150 for a utility message, before tax. We could not confirm these figures in the text of Meta's own page, so check Meta's rate card before you plan a budget.

## An example
Suppose you send 2,000 marketing messages and 3,000 order updates in a month. At those rates:

- Marketing: 2,000 x ₹0.8631 = ₹1,726
- Utility: 3,000 x ₹0.1150 = ₹345
- Total: about ₹2,071 a month, before tax and any provider fee

## What else will you pay for?
- **Provider fee.** Some companies add a monthly fee, or a little on each message. Ask for both.
- **Setup.** This covers the business account, the number, templates and the connection to your order, booking or CRM system. The connection is usually the largest part.
- **Support.** Answers go out of date, templates change and somebody must read the difficult chats.

## How can you keep the bill low?
1. Send offers only to people who are likely to want them.
2. Use utility templates only for real updates. Meta can move a template to the marketing price if it reads like an offer.
3. Answer a customer in one clear message instead of five short ones.
4. Start with one job, such as order updates, and measure it.

> Avoid tools that control an ordinary WhatsApp account. They look cheap, but your number can be blocked.
`,
    faqs: [
      { q: 'Is the WhatsApp Business app free?', a: 'Yes, the WhatsApp Business app is free for a small shop that answers by hand. Automation that connects to your systems uses the WhatsApp Business Platform, where Meta charges for messages.' },
      { q: 'Are replies to customers free on the WhatsApp Business Platform?', a: 'The first 1,000 service messages a month for each business number are free. Since 1 October 2026 Meta charges for service messages above that.' },
      { q: 'Which WhatsApp message costs the most?', a: 'Marketing messages. Order updates, reminders and one-time passwords cost much less.' },
      { q: 'Can I use my present number?', a: 'Often, yes, but it must be moved to the platform correctly. Check what happens to your old chats before you change anything.' },
    ],
    sources: [
      { name: 'WhatsApp Business Platform pricing (Meta for Developers)', url: 'https://developers.facebook.com/docs/whatsapp/pricing' },
      { name: 'Meta rate cards', url: 'https://business.whatsapp.com/products/platform-pricing' },
      { name: 'India rates checked in December 2026 (productgrowth.in)', url: 'https://productgrowth.in/tools/engagement/whatsapp-business-platform/' },
    ],
    related: ['what-does-an-ai-automation-agency-do', 'pay-once-vs-subscription-software', 'ai-agents-for-business'],
  },
  {
    slug: 'what-does-an-ai-automation-agency-do',
    title: 'What does an AI automation agency do?',
    metaTitle: 'What Does an AI Automation Agency Do? Costs and Checks',
    metaDescription: 'What an AI automation agency does, how it charges, which work to automate first and ten questions to ask before you hire one. A plain guide for owners.',
    topic: 'AI', tags: ['AI automation agency', 'AI automation company', 'business process automation'],
    published: '2026-12-31', updated: '2026-12-31',
    service: { href: '/services/ai-automation', name: 'AI automation' },
    answer: 'An AI automation agency finds repeated work in a business and builds software that does it. AI reads messages, documents and requests. Ordinary rules handle the fixed steps. People approve anything that matters. A good agency also tells you which work should not be automated.',
    body: `
## What work can it take over?
| Work today | After automation | Who still decides |
| Typing supplier bills into the accounts | The bill is read, checked and entered | A person checks doubtful ones |
| Copying enquiries into a CRM | Each enquiry is added and given an owner | Sales |
| Making the same report every morning | The report arrives by itself | Management |
| Asking for approval by message | The request goes to the right person with a reminder | The approver |
| Answering "where is my order?" | The customer gets the answer from your system | Support, for difficult cases |

## How do agencies charge?
- **Fixed price for one process.** The easiest to compare. The steps and the result are written down first.
- **By the month.** Good when work continues, such as support and new automations.
- **By the hour.** Fine for small changes, risky for a whole project.

On top of this you may pay for AI use, workflow tools and a server. Ask for a monthly estimate in writing.

## What should you automate first?
Choose a job that happens every day, follows clear steps and is easy to check. Time it for one week. If it takes less than an hour a week, leave it alone.

## Ten questions to ask an agency
1. Which part would you **not** automate?
2. Who checks the result when AI is unsure?
3. Can we see it work on our own examples before we pay for everything?
4. What happens when a step fails at night?
5. Who owns the code and the accounts?
6. Where does our data go, and is it used to train AI?
7. What will it cost each month after launch?
8. How do we switch it off?
9. Who will do the work, and can we speak to them?
10. What do you need from us each week?

## Warning signs
- They promise a saving before they have seen your work.
- They will not say what it costs to run.
- Everything runs in their account, under their name.
- There is no log of what the automation did.

> Start with one process. When it has worked for a month, choose the next one.
`,
    faqs: [
      { q: 'What is the difference between AI automation and ordinary automation?', a: 'Ordinary automation follows fixed rules. AI automation can also read free text, documents and messages. Most useful systems use both.' },
      { q: 'How much does an AI automation agency charge?', a: 'It depends on the number of steps, the systems to connect and how much checking is needed. Ask for a fixed price for one process, and a separate estimate for monthly running costs.' },
      { q: 'Will automation replace our staff?', a: 'It replaces tasks. People still handle exceptions, customers and decisions. Tell your team early, because they know where the real problems are.' },
      { q: 'Do we need new software first?', a: 'Usually not. If your present software has an API, an export or a database that can be reached safely, it can often be connected.' },
    ],
    related: ['ai-agents-for-business', 'what-are-ai-agents', 'whatsapp-automation-cost-india'],
  },
];
