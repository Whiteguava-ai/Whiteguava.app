import { msActive } from '@/lib/site';

export type Service = {
  slug: string;
  name: string;
  index: string;
  kicker: string;
  /** H1 on the service page; `accent` is a word inside it shown in red. */
  headline: string;
  accent: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  platforms: string[];
  offerings: { title: string; body: string }[];
  outcomes: string[];
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: 'workplace-productivity',
    name: 'Workplace Productivity',
    index: '01',
    kicker: 'Microsoft 365 · Copilot · Teams · GitHub',
    headline: 'Microsoft 365 services your people actually use.',
    accent: 'actually',
    summary: 'Secure, AI-ready collaboration on Microsoft 365 and Microsoft Copilot, rolled out with the training and governance that makes it stick.',
    metaTitle: 'Microsoft 365 Services and Support in India | WhiteGuava',
    metaDescription: 'Microsoft 365 services and Office 365 support in India: setup, migration, Teams, SharePoint, Copilot readiness and staff training.',
    keywords: ['Microsoft 365 services India', 'Microsoft Copilot readiness', 'Microsoft 365 migration Bengaluru', 'Teams and SharePoint consulting', 'GitHub Copilot enterprise'],
    intro:
      'Most companies already pay for Microsoft 365 and use a fraction of it. We plan, migrate, secure and roll out the whole suite, prepare your data for Copilot, and run the adoption programme so that email, files, meetings and AI assistance work the way your teams work.',
    platforms: ['Microsoft 365', 'Microsoft Copilot', 'Teams', 'SharePoint', 'OneDrive', 'Exchange Online', 'Copilot Studio', 'GitHub Copilot'],
    offerings: [
      { title: 'Microsoft 365 deployment and migration', body: 'Move mail, files and chat from Google Workspace, on-premise Exchange or file servers into Microsoft 365 with a tested cutover plan and zero data left behind.' },
      { title: 'Copilot readiness and rollout', body: 'Permission clean-up, sensitivity labels and data hygiene before Copilot switches on, then a phased rollout with prompts and use cases for each team.' },
      { title: 'Teams, SharePoint and intranet', body: 'A clean information architecture for sites, channels and document libraries, plus a company intranet people open every morning.' },
      { title: 'Custom Teams apps and Copilot agents', body: 'Approvals, bots and line-of-business apps inside Teams, and Copilot Studio agents grounded in your own SharePoint content.' },
      { title: 'GitHub Enterprise and GitHub Copilot', body: 'Set up GitHub Enterprise, policies and Copilot for engineering teams so developers ship faster without leaking code or secrets.' },
      { title: 'Adoption and change management', body: 'Champions network, role-based training, usage dashboards and a feedback loop, so licences turn into habits rather than shelfware.' },
    ],
    outcomes: ['One secure home for mail, files, meetings and chat', 'Copilot switched on with governed, permission-aware data', 'Measurable adoption by team, not just licences assigned', 'Less time hunting for documents and status updates'],
    faqs: [
      { q: 'Can you migrate us from Google Workspace to Microsoft 365?', a: 'Yes. We migrate mail, calendars, contacts, Drive files and shared drives, run a pilot group first, and schedule the final cutover outside working hours so teams start the next day on Microsoft 365.' },
      { q: 'Is our data ready for Microsoft Copilot?', a: 'Usually not on day one. Copilot respects existing permissions, so overshared sites and old files become visible through it. Our readiness assessment finds and fixes oversharing, applies sensitivity labels and sets retention before Copilot is switched on.' },
      { q: 'Do you train our employees?', a: 'Yes. Adoption is part of every rollout: short role-based sessions, a champions group, quick-reference guides and usage reporting so you can see who is getting value.' },
      { q: 'Can you build apps inside Microsoft Teams?', a: 'Yes. We build Teams apps, approval flows and Copilot Studio agents that connect to your systems, so work happens where conversations already are.' },
    ],
  },
  {
    slug: 'cloud-infrastructure',
    name: 'Cloud Infrastructure',
    index: '02',
    kicker: 'Microsoft Azure · Amazon Web Services',
    headline: 'Cloud consulting services built to last.',
    accent: 'last',
    summary: 'Design, migrate and optimise secure, well-governed environments on Microsoft Azure and AWS, sized for today and ready for AI workloads tomorrow.',
    metaTitle: 'Cloud Consulting Services in Bangalore, India | WhiteGuava',
    metaDescription: 'Cloud consulting services for Azure and AWS in India: assessment, landing zones, migration, modern apps and lower cloud bills, from Bangalore.',
    keywords: ['cloud migration services India', 'Azure migration partner Bengaluru', 'AWS migration India', 'cloud landing zone', 'cloud cost optimisation India'],
    intro:
      'Whether you are leaving a data centre, consolidating clouds or preparing for AI, the foundation decides everything that follows. We assess what you run, design a secure landing zone, migrate workloads and databases in planned waves, and then keep your bill and your risk under control.',
    platforms: ['Microsoft Azure', 'Amazon Web Services', 'Azure Kubernetes Service', 'Amazon EKS', 'Azure SQL', 'Amazon RDS', 'Terraform', 'Azure DevOps'],
    offerings: [
      { title: 'Cloud readiness assessment', body: 'An inventory of servers, apps, databases and dependencies, with a migration path, effort estimate and target monthly cost for each workload.' },
      { title: 'Landing zones and governance', body: 'Subscriptions or accounts, networking, identity, policy and tagging set up properly from the start, written as infrastructure as code.' },
      { title: 'Infrastructure and database migration', body: 'Rehost, replatform or refactor in waves, including SQL Server, Oracle, MySQL and PostgreSQL moves with tested rollback.' },
      { title: 'App modernisation', body: 'Containers, Kubernetes, serverless and managed databases where they pay off, with CI/CD pipelines so releases stop being events.' },
      { title: 'AI platform on Azure and AWS', body: 'Secure environments for Azure OpenAI, Azure AI Foundry and Amazon Bedrock with private networking, quotas and cost guardrails.' },
      { title: 'FinOps and cost optimisation', body: 'Rightsizing, reservations, savings plans, storage tiering and budgets with alerts, reviewed every month against real usage.' },
    ],
    outcomes: ['A governed, documented cloud estate you control', 'Workloads moved with planned downtime windows, not surprises', 'A monthly bill you can explain line by line', 'A platform ready for data and AI workloads'],
    faqs: [
      { q: 'What do cloud consulting services include?', a: 'Assessment of what you run today, a design for Azure or AWS, migration, security, cost control and support. You can take one part or the whole journey.' },
      { q: 'Azure or AWS: which should we choose?', a: 'It depends on what you already run. Companies deep in Microsoft 365, Windows Server and SQL Server usually get more value from Azure; teams with existing AWS skills or specific services often stay on AWS. We work on both and recommend based on your workloads and costs, not a preference.' },
      { q: 'How long does a cloud migration take?', a: 'A small estate of a few applications can move in weeks. Larger estates move in waves over a few months. The readiness assessment gives you a wave plan with dates before any work starts.' },
      { q: 'Will our cloud bill go up?', a: 'Not if it is designed well. We size workloads from real usage, use reservations where they make sense and set budgets with alerts. Many companies spend less after migration once idle capacity is removed.' },
      { q: 'Can you host workloads in Indian regions?', a: 'Yes. Both Azure and AWS have regions in India, and we deploy there by default when data residency matters to you.' },
    ],
  },
  {
    slug: 'data-ai',
    name: 'Data and AI',
    index: '03',
    kicker: 'Microsoft Fabric · Databricks · Power BI · Azure AI Foundry',
    headline: 'Data analytics and AI services you can trust.',
    accent: 'trust',
    summary: 'Unify your data on Microsoft Fabric or Databricks, put Power BI in front of every leader, and build governed AI on top.',
    metaTitle: 'Data Analytics and AI Services in India | WhiteGuava',
    metaDescription: 'Data analytics services and consulting in India: Microsoft Fabric, Databricks, Power BI dashboards, machine learning and generative AI.',
    keywords: ['Microsoft Fabric consulting India', 'Power BI services Bengaluru', 'Databricks consulting India', 'Azure OpenAI development', 'data analytics company India', 'generative AI services India'],
    intro:
      'Reports built by hand in Excel, three versions of the truth, AI pilots that never reach production: we see the same pattern everywhere. We start with the data foundation, then the dashboards leaders use daily, then predictive and generative AI, each step delivering value on its own.',
    platforms: ['Microsoft Fabric', 'Azure Databricks', 'Power BI', 'Azure AI Foundry', 'Azure OpenAI', 'Copilot Studio', 'Azure Data Lake', 'Microsoft Purview'],
    offerings: [
      { title: 'Unified data foundation', body: 'A lakehouse on Microsoft Fabric or Azure Databricks that pulls ERP, CRM, spreadsheets and files into one trusted, governed source.' },
      { title: 'Power BI and decision intelligence', body: 'Semantic models and role-based dashboards for leadership, finance, sales and operations, refreshed automatically.' },
      { title: 'Predictive analytics and machine learning', body: 'Forecasting, churn, demand and anomaly models built on your history and deployed into the tools your teams already use.' },
      { title: 'Generative AI and copilots', body: 'Chat with your documents, knowledge assistants and custom copilots on Azure OpenAI and Azure AI Foundry, grounded in your data.' },
      { title: 'AI automation and agents', body: 'Agentic workflows that read documents, match records and act across systems, with human approval where it matters.' },
      { title: 'Data governance and responsible AI', body: 'Lineage, access control, data quality checks and Purview policies so AI scales without creating new risk.' },
    ],
    outcomes: ['One version of the truth across departments', 'Reports that refresh themselves instead of taking days', 'AI that moves from pilot to production', 'Governance built in from the first pipeline'],
    faqs: [
      { q: 'What do data analytics services include?', a: 'Connecting and cleaning your data, building a warehouse or lakehouse, Power BI dashboards, forecasting and AI, plus training so your own team can carry on.' },
      { q: 'What is Microsoft Fabric and do we need it?', a: 'Microsoft Fabric is an all-in-one analytics platform that brings data engineering, warehousing, real-time analytics and Power BI together on one lake. It suits companies already on Microsoft 365 and Azure. If you already run Databricks or another warehouse, we work with that instead.' },
      { q: 'We have data in Excel and an old ERP. Where do we start?', a: 'With a short assessment of your sources and your most painful reports. The first phase usually connects the key systems and replaces the reports that take the longest to build by hand.' },
      { q: 'Can AI use our documents without exposing them?', a: 'Yes. We build on Azure OpenAI and Azure AI Foundry inside your own tenant, with private networking and access controls, so your data is not used to train public models.' },
      { q: 'How soon do we see value?', a: 'The first dashboards or automations typically land within the first phase of work, before the full platform is complete. We sequence the roadmap so every step pays for itself.' },
    ],
  },
  {
    slug: 'security',
    name: 'Security',
    index: '04',
    kicker: 'Entra ID · Defender · Purview · Intune',
    headline: 'Cyber security services that protect people and data.',
    accent: 'protect',
    summary: 'Zero-trust identity, device management, threat protection and data governance using the Microsoft security stack you may already own.',
    metaTitle: 'Cyber Security Services in Bangalore, India | WhiteGuava',
    metaDescription: 'Cyber security company in Bangalore. Identity, device, email and data protection with Microsoft Entra, Defender, Intune and Purview.',
    keywords: ['Microsoft security services India', 'Microsoft Defender deployment', 'Entra ID conditional access', 'Microsoft Purview data protection', 'Intune device management India', 'cybersecurity company Bengaluru'],
    intro:
      'Most breaches start with a stolen password, an unmanaged laptop or a file shared too widely. We close those gaps first with strong identity, managed devices and protected data, then add detection and response so you know when something is wrong.',
    platforms: ['Microsoft Entra ID', 'Microsoft Defender', 'Microsoft Intune', 'Microsoft Purview', 'Microsoft Sentinel', 'AWS Security Hub'],
    offerings: [
      { title: 'Security assessment', body: 'A clear review of identity, devices, email, cloud and data, with a prioritised list of risks and the fix for each.' },
      { title: 'Identity and access management', body: 'MFA, conditional access, single sign-on and privileged access on Entra ID, so the right people get in and nobody else does.' },
      { title: 'Device management', body: 'Laptops and phones enrolled in Intune with encryption, patching, app control and remote wipe for lost devices.' },
      { title: 'Threat protection', body: 'Defender for Endpoint, Office 365 and Cloud tuned to your environment, with alerts routed to people who act on them.' },
      { title: 'Data security and compliance', body: 'Sensitivity labels, data loss prevention and retention in Purview, aligned with the DPDP Act and your industry rules.' },
      { title: 'Secure AI and Copilot governance', body: 'Controls that stop AI tools from surfacing data people should not see, before you roll Copilot out widely.' },
    ],
    outcomes: ['MFA and conditional access across every account', 'Every company device managed and encrypted', 'Sensitive data labelled and protected', 'Clear visibility of threats and who responds'],
    faqs: [
      { q: 'What do your cyber security services include?', a: 'A security assessment, multi-factor sign-in, device management, email and threat protection, and data protection, mostly using Microsoft Entra, Intune, Defender and Purview.' },
      { q: 'We already have Microsoft 365. Do we need extra security tools?', a: 'Often not. Many Microsoft 365 plans include Entra ID, Defender and Intune features that are paid for but switched off. We start by configuring what you already own before suggesting anything new.' },
      { q: 'Does this help with the DPDP Act?', a: 'Yes. Classifying personal data, controlling access, logging and retention are core to the Digital Personal Data Protection Act, and Purview gives you the tools to enforce them. We map controls to your obligations.' },
      { q: 'Can you secure employees working from home?', a: 'Yes. Conditional access, Intune-managed devices and Defender protect people wherever they work, without forcing everyone through a VPN.' },
      { q: 'Do you offer ongoing security monitoring?', a: 'Yes, as part of Managed Support. We monitor alerts, patch devices and review your security posture every month.' },
    ],
  },
  {
    slug: 'managed-support',
    name: 'Managed Support',
    index: '05',
    kicker: 'Monitoring · Support · Optimisation',
    headline: 'Managed IT services that keep you running.',
    accent: 'running',
    summary: 'Proactive monitoring, a named support team and continuous optimisation for your cloud, Microsoft 365 and applications after go-live.',
    metaTitle: 'Managed IT Services and IT Support, Bangalore | WhiteGuava',
    metaDescription: 'Managed IT services, IT support and infrastructure management in Bangalore: cloud, Microsoft 365, monitoring, patching, backups and helpdesk.',
    keywords: ['managed cloud services India', 'managed IT services Bengaluru', 'Microsoft 365 support India', 'Azure managed services', 'AWS managed services India'],
    intro:
      'Go-live is the start, not the finish. Our managed support covers the daily work of keeping cloud, Microsoft 365 and business applications healthy: watching for problems before users notice, fixing what breaks, and improving cost and performance every month.',
    platforms: ['Azure Monitor', 'Amazon CloudWatch', 'Microsoft 365 admin', 'Intune', 'Azure Backup', 'AWS Backup'],
    offerings: [
      { title: 'Proactive monitoring', body: 'Health, performance and cost alerts across cloud and Microsoft 365, triaged by engineers who know your environment.' },
      { title: 'Service desk for IT teams', body: 'A single channel for requests and incidents with agreed response targets and clear ownership until resolution.' },
      { title: 'Patching, backups and recovery', body: 'Scheduled updates, tested backups and documented recovery steps, so a bad day stays a small one.' },
      { title: 'User and licence administration', body: 'Joiners, movers and leavers, mailbox and access changes, and licence clean-up so you only pay for what is used.' },
      { title: 'Monthly optimisation reviews', body: 'Cost, security and performance reviewed with you every month, with recommendations ranked by impact.' },
      { title: 'Application support', body: 'Ongoing fixes and small enhancements for the apps, dashboards and AI agents we build, under one agreement.' },
    ],
    outcomes: ['Problems found before users report them', 'One accountable team instead of many vendors', 'Predictable monthly cost for support', 'An environment that improves every month'],
    faqs: [
      { q: 'What are managed IT services?', a: 'A managed IT service provider looks after your systems for a regular fee: monitoring, updates, backups, user support and small improvements. You get a team and agreed response targets without hiring one.' },
      { q: 'Do you offer IT support for companies in Bangalore?', a: 'Yes. We are based in Bengaluru and support companies here on site when needed, and across India remotely.' },
      { q: 'Do you support environments you did not build?', a: 'Yes. We start with an onboarding review of your current setup, document it, fix the urgent gaps and then take over day-to-day support.' },
      { q: 'What are your support hours?', a: 'Standard support covers Indian business hours, with extended coverage available for critical systems. Response targets are agreed in your support plan.' },
      { q: 'How is managed support priced?', a: 'A fixed monthly fee based on the size and scope of what we manage, so you know the cost in advance. Larger projects are quoted separately.' },
      { q: 'How do we raise a support request?', a: 'Existing clients can raise requests through our support page or the channel agreed during onboarding.' },
    ],
  },
  {
    slug: 'cloud-marketplace',
    name: 'Cloud Marketplace',
    index: '06',
    kicker: 'Microsoft and AWS subscriptions · Marketplace software',
    headline: 'Microsoft 365 and cloud licensing, bought the smart way.',
    accent: 'smart',
    summary: 'Guidance on choosing, buying and managing Microsoft and AWS subscriptions and marketplace software, with licence optimisation built in.',
    metaTitle: 'Microsoft and AWS Licensing Advice in India | WhiteGuava',
    metaDescription: 'Choose the right Microsoft 365, Azure and AWS plans, buy marketplace software and cut licence waste, with plain advice for Indian businesses.',
    keywords: ['Microsoft 365 licensing India', 'Azure marketplace', 'AWS marketplace India', 'cloud licence optimisation', 'Microsoft 365 plans comparison'],
    intro:
      'Licensing is where cloud budgets quietly leak: the wrong plans, unused seats and overlapping tools. We help you pick the right Microsoft 365, Azure and AWS plans, find marketplace software that fits, and keep subscriptions matched to real usage.',
    platforms: ['Microsoft 365 plans', 'Azure subscriptions', 'AWS accounts', 'Azure Marketplace', 'AWS Marketplace'],
    offerings: [
      { title: 'Licence assessment', body: 'A review of every subscription you pay for against actual usage, with the plan changes that save money without losing features.' },
      { title: 'Plan selection', body: 'Plain-language comparison of Microsoft 365, Copilot, Azure and AWS options for your size, security needs and budget.' },
      { title: 'Marketplace software', body: 'Find, evaluate and deploy ISV software from the Microsoft and AWS marketplaces, so purchases can count toward existing cloud commitments where eligible.' },
      { title: 'Ongoing licence management', body: 'Seat clean-up as people join and leave, renewal reminders and quarterly reviews to keep spend in line with use.' },
    ],
    outcomes: ['No paying for seats nobody uses', 'The right plan for each team, not one plan for all', 'Fewer overlapping tools and renewals', 'Clear visibility of cloud spend'],
    faqs: [
      { q: 'Can we buy Microsoft licences from WhiteGuava?', a: msActive() ? 'Yes, for businesses in India. We are a Cloud Solution Provider indirect reseller, so you can buy Microsoft licences through us and get advice on the right plan.' : 'We are joining the Microsoft AI Cloud Partner Program as a Cloud Solution Provider indirect reseller. Until that enrolment is complete we advise on plans and help you buy through your current provider or directly from Microsoft, and we will tell you when direct billing through WhiteGuava is available.' },
      { q: 'Which Microsoft 365 plan do we need?', a: 'It depends on your security requirements and the apps people use. Many companies mix plans by role. Our licence assessment recommends the right plan for each group based on real usage.' },
      { q: 'What is the AWS or Azure Marketplace?', a: 'Online catalogues of third-party software that runs on, or integrates with, AWS and Azure. Buying through them can simplify procurement and billing, and eligible purchases may count toward existing cloud commitments.' },
      { q: 'Can you reduce our current licence costs?', a: 'Usually, yes. Unused seats, over-specified plans and duplicate tools are common. The licence assessment shows the savings before you change anything.' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
