import type { Guide } from './types';

const D = '2026-12-24';
const CLOUD = { href: '/services/cloud-infrastructure', name: 'Cloud Infrastructure' };

export const CLOUD_GUIDES: Guide[] = [
  {
    slug: 'azure-vs-aws',
    title: 'Azure vs AWS: which cloud should an Indian business choose?',
    metaTitle: 'Azure vs AWS: Which Is Better for Indian Businesses?',
    metaDescription: 'Azure vs AWS compared for Indian companies: services side by side, India regions, cost factors, and five questions that settle the choice.',
    topic: 'Cloud',
    tags: ['azure vs aws', 'aws vs azure', 'azure vs aws which is better', 'azure vs aws services comparison'],
    published: D, updated: D, service: CLOUD,
    answer: 'Choose Azure if you already run Microsoft 365, Windows Server or SQL Server, because identity and existing licences carry over. Choose AWS if you build your own software on Linux and open-source tools and want the widest range of services. Both have data centres in India and both can run almost any business workload, so your existing skills and licences matter more than features.',
    body: `
## Services side by side

| Need | Azure | AWS |
| Virtual machines | Azure Virtual Machines | Amazon EC2 |
| File and object storage | Blob Storage | Amazon S3 |
| Managed SQL database | Azure SQL Database | Amazon RDS |
| Kubernetes | Azure Kubernetes Service | Amazon EKS |
| Serverless code | Azure Functions | AWS Lambda |
| Analytics | Microsoft Fabric | Amazon Redshift and Athena |
| AI models | Azure OpenAI and AI Foundry | Amazon Bedrock |
| Identity | Microsoft Entra ID | AWS IAM |
| Infrastructure as code | Bicep or Terraform | CloudFormation or Terraform |

## Data centres in India

Azure has regions in Pune, Chennai and Mumbai. AWS has regions in Mumbai and Hyderabad. Either lets you keep data inside India and keep a second copy in another city.

Not every service is available in every region, and new AI services often arrive in India later. Check the exact service and region before you design around it.

## Where Azure usually wins

- **You own Microsoft licences.** Azure Hybrid Benefit lets you use eligible Windows Server and SQL Server licences in the cloud, which can cut the bill sharply.
- **Staff already sign in with Microsoft 365.** The same accounts and security rules cover your cloud.
- **You want Power BI and Fabric.** Your data stays on one platform. See [what Microsoft Fabric does](/blog/what-is-microsoft-fabric).

## Where AWS usually wins

- **You build a software product.** AWS has a long record with startups and a deep set of building blocks.
- **Your stack is Linux and open source.** There are no Microsoft licences to reuse.
- **Your team knows it.** Good engineers on a familiar platform beat a small price gap.

## Which is cheaper?

Neither, in general. List prices for similar machines are close. What decides the bill is how you use it:

1. **Size.** Many servers use a fraction of what they are given.
2. **Commitment.** One and three-year plans on both clouds cost far less than pay-as-you-go.
3. **Schedule.** Test servers that sleep at night and on weekends run about a third of the hours.
4. **Data leaving the cloud.** Both charge for outbound traffic. Include it in your estimate.

Price your real workload in both calculators, with the same sizes, region and commitment. Comparing one machine tells you very little.

## Five questions that settle it

1. Do you already pay for Windows Server or SQL Server? Lean Azure.
2. Is your product built on Linux containers? Lean AWS.
3. What do your engineers know today? Follow that.
4. Does a client or regulator name a platform? Follow that.
5. Will reporting run on Power BI? Lean Azure.

> Avoid using both by accident. Running two clouds means two sets of skills, security rules and bills. Do it for a clear reason, such as a client requirement, not because two teams chose differently.

We work with both, so we have no reason to push one. Our [cloud infrastructure service](/services/cloud-infrastructure) starts by pricing your workloads on each.
`,
    faqs: [
      { q: 'Which is better, Azure or AWS?', a: 'Neither is better for everyone. Azure suits companies that already use Microsoft software. AWS suits teams that build software on Linux and open-source tools.' },
      { q: 'Is Azure cheaper than AWS?', a: 'It can be if you already own Windows Server or SQL Server licences, because Azure Hybrid Benefit lets you reuse them. For Linux workloads the prices are usually close.' },
      { q: 'Does AWS or Azure have data centres in India?', a: 'Both do. Azure has regions in Pune, Chennai and Mumbai, and AWS has regions in Mumbai and Hyderabad.' },
      { q: 'Which is better for a career, Azure or AWS?', a: 'Both have strong demand in India. Product companies and startups often ask for AWS, while enterprises and IT services firms often ask for Azure. The core ideas transfer between them.' },
    ],
    related: ['cloud-migration-strategy', 'what-is-microsoft-fabric', 'dpdp-act-compliance-checklist'],
  },
  {
    slug: 'cloud-migration-strategy',
    title: 'Cloud migration strategy: the 7 Rs and a practical plan',
    metaTitle: 'Cloud Migration Strategy: The 7 Rs, Steps and Checklist',
    metaDescription: 'The 7 Rs of cloud migration explained with examples, plus a step-by-step plan, a cost checklist and the mistakes that delay Azure and AWS moves.',
    topic: 'Cloud',
    tags: ['cloud migration strategy', 'azure migration', 'azure migration steps', 'cloud migration strategy 6 rs'],
    published: D, updated: D, service: { href: '/services/cloud-migration-services', name: 'Cloud migration' },
    answer: 'A cloud migration strategy decides, for each application, whether to retire it, keep it, move it as it is, adjust it, replace it or rebuild it. These choices are known as the 7 Rs. Most companies should move simple servers as they are, replace email and file servers with a subscription, and rebuild only the few systems that give them an edge.',
    body: `
## The 7 Rs, with examples

| Strategy | What it means | Example |
| Retire | Switch it off | An old report server nobody opens |
| Retain | Leave it for now | A plant system tied to local machines |
| Rehost | Move it unchanged | A file or application server |
| Relocate | Move a whole virtual platform | A VMware estate |
| Repurchase | Switch to a subscription product | Exchange server to Microsoft 365 |
| Replatform | Small changes, same code | SQL Server to a managed SQL service |
| Refactor | Redesign for the cloud | A customer portal split into services |

AWS uses this list of seven. Microsoft's Azure guidance covers the same ground with slightly different names: it first asks whether to retire, retain, replace or migrate, then offers rehost, replatform, refactor, rearchitect and rebuild.

## How to choose for each application

Ask four questions in this order:

1. **Does anyone use it?** If not, retire it.
2. **Is there a good subscription product?** If so, replace it.
3. **Is it stable and rarely changed?** Rehost it and move on.
4. **Does it hold back the business?** Only then consider a redesign.

Most lists shrink at question one. Every application you retire is one you do not have to test, secure or pay for.

## A step-by-step migration plan

### 1. Discover
List servers, databases, owners and connections. Azure Migrate and AWS discovery tools can scan your servers and map what talks to what. Two weeks of data shows real usage.

### 2. Build the foundation
Set up accounts, networks, identity, backup, logging and budgets before the first server moves. This is called a landing zone. Skipping it is the most expensive shortcut in cloud work.

### 3. Pilot
Move one low-risk application from start to finish, including backup restore and rollback.

### 4. Move in waves
Group applications that depend on each other. Move a group, let it run for a week, then start the next.

### 5. Tune
After a month, resize servers to match real use, then commit to one or three-year plans. Do it in that order, or you lock in the wrong size.

## Costs people forget

- Running old and new systems together during the move
- Network links from offices to the cloud
- Outbound data charges
- Backup copies and log storage
- Staff training
- Software licences that do not allow cloud use

## Why migrations slip

1. **Unknown dependencies.** An old server turns out to feed payroll.
2. **No owner.** Nobody can approve a change or test the result.
3. **Redesigning everything at once.** Each rebuild is a software project with its own delays.
4. **No rollback plan.** Teams postpone because failure looks permanent.

> Rehost first is not a failure. Moving a server unchanged gets you out of an ageing server room quickly. You can improve it later, when it is easier to change.

Not sure which cloud to move to? Read [Azure vs AWS for Indian businesses](/blog/azure-vs-aws), or ask our [cloud team](/services/cloud-infrastructure) for an assessment.
`,
    faqs: [
      { q: 'What are the 7 Rs of cloud migration?', a: 'Retire, retain, rehost, relocate, repurchase, replatform and refactor. Older lists have six, without relocate.' },
      { q: 'What is lift and shift?', a: 'Another name for rehosting: moving a server or application to the cloud without changing it.' },
      { q: 'How long does a cloud migration take?', a: 'A handful of servers can move in a few weeks. A larger estate takes months, mostly because of testing and dependencies rather than copying data.' },
      { q: 'Is Azure Migrate free?', a: 'The core Azure Migrate discovery, assessment and migration tools have no separate charge, but you pay for the Azure resources you use, and partner tools may cost extra.' },
    ],
    sources: [{ name: 'Select your cloud migration strategies (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/select-cloud-migration-strategy' }, { name: 'About the migration strategies (AWS)', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html' }],
    related: ['azure-vs-aws', 'google-workspace-to-microsoft-365-migration', 'dpdp-act-compliance-checklist'],
  },
  {
    slug: 'dpdp-act-compliance-checklist',
    title: 'DPDP Act compliance checklist for Indian businesses',
    metaTitle: 'DPDP Act Compliance Checklist: May 2027 Deadline Explained',
    metaDescription: 'India\'s DPDP Act applies in full from 13 May 2027. See the deadlines, penalties up to ₹250 crore and a 10-point checklist for your business.',
    topic: 'Security',
    tags: ['dpdp act', 'dpdp compliance', 'dpdp compliance deadline', 'dpdp act penalties'],
    published: D, updated: D, service: { href: '/services/security', name: 'Security' },
    answer: 'The Digital Personal Data Protection Act, 2023 applies to almost every business that handles personal data digitally in India. The rules were notified in November 2025, and the main duties apply from 13 May 2027. Before then you need clear consent notices, reasonable security safeguards, a breach response plan and a way for people to see, correct or erase their data. Penalties go up to ₹250 crore.',
    body: `
## Key dates

| Date | What applies |
| 13 November 2025 | Rules notified, Data Protection Board provisions begin |
| 13 November 2026 | Registration of consent managers |
| 13 May 2027 | Notice, consent, security, breach reporting, user rights and penalties |

There were press reports of the government discussing a shorter timeline. We found no confirmed change as of December 2026, so plan for May 2027 and try to finish early.

## Words you need to know

- **Data principal:** the person the data is about, such as your customer or employee.
- **Data fiduciary:** the business that decides why and how the data is used. That is probably you.
- **Data processor:** a company that handles data for you, such as a payroll or cloud provider.

## What are the penalties?

| Failure | Maximum penalty |
| Not taking reasonable security safeguards | ₹250 crore |
| Not reporting a breach | ₹200 crore |
| Breaking the rules on children's data | ₹200 crore |
| Significant data fiduciary duties | ₹150 crore |
| Other breaches of the Act or rules | ₹50 crore |

These are upper limits. The Data Protection Board looks at how serious the breach was and what you did about it.

## The 10-point checklist

1. **Map your data.** List what personal data you hold, where it sits, why you have it and who can open it.
2. **Delete what you do not need.** Old CVs and expired customer lists are risk with no benefit.
3. **Rewrite your notices.** Say in plain language what you collect and why. People must be able to read them in English or any of the 22 scheduled languages.
4. **Fix consent.** No pre-ticked boxes. Withdrawing consent must be as easy as giving it.
5. **Control access.** Use multi-factor authentication and give people only the access their job needs.
6. **Encrypt and back up.** Cover laptops, databases and backup copies.
7. **Keep logs.** The rules expect access logs to be kept for at least a year.
8. **Write a breach plan.** You must inform affected people and the Board without delay, with a detailed report to the Board within 72 hours.
9. **Update vendor contracts.** You stay responsible when a processor makes a mistake.
10. **Name a contact.** Publish who handles data questions and complaints, and set a time limit for replies.

## Employee data counts too

Many companies think only of customers. Payroll files, Aadhaar copies, medical details and attendance records are personal data as well. The Act allows some employment uses without consent, but the security duties still apply.

## How your existing tools can help

If you use Microsoft 365, you may already own part of the answer. Entra ID handles sign-in control. Intune encrypts and wipes devices. Purview labels sensitive files and blocks risky sharing. Which of these you have depends on your licence, and our [plan comparison](/blog/microsoft-365-business-plans-price-india) shows the differences.

Tools alone do not make you compliant. Someone still has to decide what to keep, write the notices and answer requests.

> This is general information, not legal advice. Have a lawyer review your notices and contracts. We handle the technical side: access, encryption, logging and data protection, through our [security service](/services/security).
`,
    faqs: [
      { q: 'What is the DPDP compliance deadline?', a: 'The main obligations apply from 13 May 2027, which is 18 months after the rules were notified in November 2025.' },
      { q: 'What is the full form of DPDP Act?', a: 'Digital Personal Data Protection Act, 2023. It is India\'s law on how organisations handle personal data in digital form.' },
      { q: 'Does the DPDP Act apply to small businesses?', a: 'Yes, in general. The government can exempt certain classes of businesses, including startups, from some duties, but small companies should assume the core duties apply.' },
      { q: 'What is the maximum penalty under the DPDP Act?', a: 'Up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach.' },
    ],
    sources: [{ name: 'Digital Personal Data Protection Act, 2023 (Ministry of Electronics and IT)', url: 'https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf' }, { name: 'Digital Personal Data Protection Rules, 2025 explainer (PIB, Government of India)', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' }, { name: 'DPDP Rules implementation timeline (Taxmann)', url: 'https://www.taxmann.com/post/blog/analysis-indias-dpdp-act-and-rules/' }],
    related: ['microsoft-365-business-plans-price-india', 'cloud-migration-strategy', 'microsoft-copilot-license-cost-india'],
  },
];
