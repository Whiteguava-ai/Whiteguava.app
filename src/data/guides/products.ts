import type { Guide } from './types';

/** Plain explanations of Microsoft products, checked against Microsoft Learn on 25 December 2026. */
export const PRODUCT_GUIDES: Guide[] = [
  {
    slug: 'what-is-copilot-studio',
    title: 'What is Copilot Studio? A plain-English guide',
    metaTitle: 'What Is Copilot Studio? Uses, Licensing and Examples',
    metaDescription: 'Copilot Studio explained simply: what it is, what you can build, how licensing with Copilot Credits works, and how it differs from Microsoft 365 Copilot.',
    topic: 'AI', tags: ['Copilot Studio', 'Microsoft Copilot Studio', 'AI agents', 'Copilot Credits'],
    published: '2026-12-25', updated: '2026-12-25',
    service: { href: '/services/ai-development-services', name: 'AI development' },
    answer: 'Microsoft Copilot Studio is a low-code tool for building AI agents and automated workflows. You describe what the agent should do, connect it to your company information and systems, test it, and publish it to places such as Microsoft Teams, Microsoft Copilot or your website.',
    body: `
## What can you build with it?

- **Agents:** AI assistants that follow your instructions, use the knowledge you connect and take actions through tools.
- **Workflows:** automations made in a drag-and-drop designer, where a step can use AI or wait for a person.
- **Agent flows:** automations similar to Power Automate that run alone or as a tool inside an agent.

## Copilot Studio or Microsoft 365 Copilot?

| Question | Microsoft 365 Copilot | Copilot Studio |
| What is it? | A ready assistant inside Word, Excel, Outlook and Teams | A tool for building your own agents |
| Who uses it? | Everyone with a licence | The person who builds and manages agents |
| Best for | Everyday writing, meetings and email | One specific job or process |
| Setup | Clean up file permissions, then switch on | Design, connect, test and publish |

They work together. An agent made in Copilot Studio can be used from inside Microsoft Copilot.

## Good first agents

1. **HR questions:** answers from your leave, travel and benefits policies.
2. **IT helpdesk:** solves common problems, then raises a ticket if it cannot.
3. **Sales support:** finds the right product sheet or past proposal.
4. **Website help:** answers customer questions from your published pages.

Choose one with a clear source of truth. If the policy itself is out of date, the agent will repeat the old answer with great confidence.

## How does licensing work?

Copilot Studio usage is measured in **Copilot Credits**. They replaced messages as the unit on 1 September 2025. You can get credits in three ways: pay as you go, a prepurchase plan, or prepaid packs. People who build agents also need access, for example through a Copilot Studio user licence or a Microsoft 365 Copilot licence.

How many credits you use depends on the type of agent, its traffic and its tools. Microsoft has an online estimator, and it is worth using before launch. See our [Copilot licence cost guide](/blog/microsoft-copilot-license-cost-india) for Microsoft 365 Copilot prices in India.

## Before you publish an agent

- Connect only the sites and files it needs.
- Try questions it should refuse, as well as ones it should answer.
- Decide who gets a message when it is unsure.
- Set a spending limit and look at usage in the first weeks.

> Copilot Studio is a good fit when most of your information is already in Microsoft 365. When an agent must work deep inside other systems, a [custom AI build](/services/ai-development-services) can be simpler to control.
`,
    faqs: [
      { q: 'Is Copilot Studio free?', a: 'There is a trial licence. For real use you need Copilot Credits or a licence that covers your use, such as Microsoft 365 Copilot for certain internal scenarios. Check Microsoft\'s current licensing guide before you plan a budget.' },
      { q: 'Do I need to code to use Copilot Studio?', a: 'No. You can build a simple agent by describing it. Connecting business systems safely usually needs someone technical.' },
      { q: 'What was Copilot Studio called before?', a: 'It grew out of Power Virtual Agents, Microsoft\'s earlier chatbot builder.' },
      { q: 'Can a Copilot Studio agent work in Microsoft Teams?', a: 'Yes. Agents can be published to Microsoft Teams, Microsoft Copilot, websites, mobile apps and other channels.' },
    ],
    sources: [{ name: 'Copilot Studio overview (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio' }, { name: 'Copilot Studio licensing (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing' }],
    related: ['what-are-ai-agents', 'microsoft-copilot-license-cost-india', 'ai-agents-for-business'],
  },
  {
    slug: 'what-is-microsoft-intune',
    title: 'What is Microsoft Intune, and does your company need it?',
    metaTitle: 'What Is Microsoft Intune? MDM, MAM and Setup Explained',
    metaDescription: 'Microsoft Intune explained simply: how it manages laptops and phones, MDM vs MAM, supported devices, licences and a safe order for setting it up.',
    topic: 'Security', tags: ['Microsoft Intune', 'Intune MDM', 'mobile device management', 'MAM', 'BYOD'],
    published: '2026-12-25', updated: '2026-12-25',
    service: { href: '/services/security', name: 'Security' },
    answer: 'Microsoft Intune is a cloud service for managing and protecting the laptops, phones and apps your staff use for work. It can set security rules, install apps and updates, check that a device is healthy before it opens company data, and wipe a lost device.',
    body: `
## What does Intune do?

- Sets rules such as a PIN, disk encryption and screen lock.
- Installs work apps and keeps them up to date.
- Checks whether a device is safe before it opens email or files.
- Wipes company data from a lost phone or a leaver's device.
- Prepares new laptops, so an employee can sign in and start work.

There is no server to run in your office. IT staff manage everything from a web page.

## MDM vs MAM: which one do you need?

| | MDM (whole device) | MAM (work apps only) |
| Best for | Company laptops and phones | Personal phones used for work |
| IT controls | Settings, apps and security of the device | Only work apps and the data inside them |
| If someone leaves | The device can be wiped | Only work data is removed |
| Personal photos and chats | Use a company device for work only | Stay private and untouched |

Many companies use both: MDM for the laptops they own and MAM for staff phones. This also answers the most common worry, because with MAM the company does not manage the rest of a personal phone.

## Which devices are supported?

Intune works with Windows, macOS, iOS and iPadOS, Android, Linux and more. Each has a minimum version that changes over time, so check Microsoft's list before you begin.

## Do you already own it?

Possibly. Intune Plan 1 is the base service, and it comes inside several Microsoft 365 bundles, such as Business Premium, E3 and E5. Plan 2 and the Intune Suite add advanced features. Our [Microsoft 365 plan comparison](/blog/microsoft-365-business-plans-price-india) shows what each business plan includes.

## A safe order for setting it up

1. **Turn on multi-factor sign-in** for everybody.
2. **Protect work apps on phones** with app protection rules. It is quick and people barely notice.
3. **Enrol a few IT laptops** and test encryption, updates and apps.
4. **Add teams one by one**, with a short note about what changes.
5. **Block unsafe devices last.** Watch the reports first, or you will lock out people who did nothing wrong.

> The usual mistake is switching on blocking rules on the first day. Start in report-only mode, fix what you find, then enforce. Our [security team](/services/security) can plan this with you.
`,
    faqs: [
      { q: 'What is Microsoft Intune used for?', a: 'It is used to manage and protect company laptops, phones and apps from one place: security settings, app installation, updates, access rules and wiping lost devices.' },
      { q: 'Can Intune see my personal photos or messages?', a: 'No. On a personal phone where only work apps are managed, the company controls the work apps and their data, not your personal content.' },
      { q: 'Is Intune included in Microsoft 365 Business Premium?', a: 'Yes. Business Premium includes Intune. Business Basic and Business Standard do not include the full service.' },
      { q: 'What is the difference between Intune and Entra ID?', a: 'Entra ID manages people and sign-in. Intune manages devices and apps. Together they let you allow access only for the right person on a safe device.' },
    ],
    sources: [{ name: 'What is Microsoft Intune? (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune' }, { name: 'Microsoft Intune licensing (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/licenses' }, { name: 'Supported operating systems (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/supported-devices-browsers' }],
    related: ['what-is-microsoft-purview', 'microsoft-365-business-plans-price-india', 'dpdp-act-compliance-checklist'],
  },
  {
    slug: 'what-is-microsoft-purview',
    title: 'What is Microsoft Purview? Labels, DLP and more',
    metaTitle: 'What Is Microsoft Purview? DLP, Labels and Uses',
    metaDescription: 'Microsoft Purview explained simply: sensitivity labels, data loss prevention, governance, how it helps with the DPDP Act, and where to start.',
    topic: 'Security', tags: ['Microsoft Purview', 'data loss prevention', 'sensitivity labels', 'data governance', 'DPDP'],
    published: '2026-12-25', updated: '2026-12-25',
    service: { href: '/services/security', name: 'Security' },
    answer: 'Microsoft Purview is a set of tools that helps a company find, protect and govern its data. It can label confidential files, stop sensitive details from being shared by mistake, keep or delete records on schedule, and show what data you hold and who uses it.',
    body: `
## The three jobs Purview does

| Job | What it means | Example |
| Data security | Stop data leaving by accident or on purpose | Block an email that contains Aadhaar numbers |
| Data governance | Know what data you have and who owns it | A catalogue of tables with a named owner |
| Compliance | Keep, delete and find records correctly | Keep contracts for the period your policy sets |

## Sensitivity labels

A label such as Public, Internal or Confidential is attached to a file or email. It can add a watermark, encrypt the content and limit what people may do with it. Labels work in Word, Excel, PowerPoint and Outlook on Windows, Mac, web and phones.

## Data loss prevention (DLP)

DLP looks for sensitive content, such as card numbers or ID numbers, and acts when somebody tries to share it. It can show a gentle warning, ask for a reason or block the action. Start with the warning. Most leaks are honest mistakes, and a small message at the right moment prevents many of them.

## Why it matters more with AI

Assistants such as Copilot can find anything a user is allowed to open, including files shared too widely years ago. Clean permissions and labels should come first. Purview also has protections made for AI apps and agents.

## Does Purview help with the DPDP Act?

It helps with the technical part: finding personal data, limiting who can open it, keeping logs and deleting on time. It does not write your notices or collect consent for you. Our [DPDP checklist](/blog/dpdp-act-compliance-checklist) covers the rest.

## Where to start

1. Agree three or four labels in words everybody understands.
2. Try them with one team, such as finance or HR.
3. Turn on DLP in test mode for one type of sensitive data.
4. Read the results for a few weeks and remove false alarms.
5. Switch on warnings, then blocking where it is truly needed.

> Which features you get depends on your Microsoft 365 plan, and the advanced ones need higher plans or add-ons. Check your licence first. If you would like help, see our [security service](/services/security).
`,
    faqs: [
      { q: 'What is Microsoft Purview used for?', a: 'It is used to protect sensitive files and email, prevent data leaks, manage how long records are kept, and understand what data a company holds.' },
      { q: 'Is Microsoft Purview the same as Azure Purview?', a: 'Azure Purview was the earlier name of the data governance part. Microsoft joined it with its compliance tools under the name Microsoft Purview.' },
      { q: 'What is DLP in Microsoft Purview?', a: 'Data loss prevention finds sensitive information, such as card or ID numbers, and warns or blocks people when they try to share it in a way your rules do not allow.' },
      { q: 'What is the difference between Purview and Defender?', a: 'Defender protects against attacks such as malware and phishing. Purview protects the data itself: who can use it, where it can go and how long it is kept.' },
    ],
    sources: [{ name: 'Learn about Microsoft Purview (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/purview/purview' }, { name: 'Learn about sensitivity labels (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/purview/sensitivity-labels' }],
    related: ['dpdp-act-compliance-checklist', 'what-is-microsoft-intune', 'microsoft-copilot-license-cost-india'],
  },
];
