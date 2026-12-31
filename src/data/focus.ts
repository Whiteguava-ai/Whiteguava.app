import type { ShapeName } from '@/components/thread/cue';
import { microsoftPartnerAnswer } from '@/lib/site';
import { AGENT_FOCUS, DEEP, type Deep } from './focus-deep';
import { MARKET_FOCUS } from './focus-market';
import { MICROSOFT_FOCUS, SHORT_ANSWERS } from './focus-microsoft';

/** One page per service people search for by name. Each belongs to a main service line. */
export type Focus = {
  slug: string;
  parent: string;
  name: string;
  title: string;
  accent: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  shape: ShapeName;
  word: string;
  /** Direct answer shown first, written to be quotable on its own. */
  answer?: string;
  covers: { title: string; body: string }[];
  table?: { title: string; head: string[]; rows: string[][] };
  /** The honest advice a buyer needs before they call anyone. */
  advice: { title: string; body: string[]; points: string[] };
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** Guides to show. Left out, the page shows its own and its parent service guides. */
  guides?: string[];
  /** Part of the Microsoft pages, so it links back to /microsoft. */
  microsoft?: boolean;
  deep?: Deep;
  /** Our own product for the same job, linked beside the related services. */
  product?: string;
};

const EARLIER: Focus[] = [
  {
    slug: 'cloud-migration-services', parent: 'cloud-infrastructure', name: 'Cloud migration', shape: 'steps', word: 'move',
    title: 'Cloud migration services without the lost weekend.', accent: 'without the lost weekend.',
    metaTitle: 'Cloud Migration Services in India: Azure, AWS | WhiteGuava',
    metaDescription: 'Cloud migration services for Indian businesses: assessment, landing zone, server and database moves to Azure or AWS, tested rollback and support.',
    lead: 'We move servers, databases and apps to Azure or AWS in small planned waves, with a tested way back at every step.',
    covers: [
      { title: 'Cloud migration assessment', body: 'A full list of servers, apps, databases and what depends on what, with a recommended path and a target monthly cost for each.' },
      { title: 'Data centre to cloud', body: 'Physical and virtual servers moved to Azure or AWS, with networks, backups and access rules ready before the first one lands.' },
      { title: 'Database migration', body: 'SQL Server, Oracle, MySQL and PostgreSQL moved with replication running, so the final switch is short and can be reversed.' },
      { title: 'File server to cloud', body: 'Shared drives moved to SharePoint, OneDrive or cloud storage, with old permissions cleaned up on the way.' },
      { title: 'Cloud to cloud', body: 'Workloads moved between AWS, Azure and other hosts when price, skills or data location change.' },
    ],
    advice: {
      title: 'What should you move first?',
      body: ['Start with something useful that would not stop the business if it went wrong: a test system, an internal app or a file share. It teaches everyone how the move feels while the stakes are low.', 'Leave the ERP for later. By then the network, sign-in, backup and support routines have been used for real, and your team trusts them.'],
      points: ['Easy first moves: file shares, websites, test systems, backups', 'Middle: line-of-business apps with one database', 'Last: ERP, core databases and anything with old hardware attached', 'Do not move: systems nobody uses. Switch them off instead'],
    },
    steps: [
      { title: 'Discover', body: 'We list what runs, who uses it and what breaks if it stops.' },
      { title: 'Prepare', body: 'We build the landing zone: network, identity, security, backup and budgets.' },
      { title: 'Rehearse', body: 'Every wave is tested first, including the way back.' },
      { title: 'Move and watch', body: 'We switch over outside working hours, then watch closely before closing the old system.' },
    ],
    faqs: [
      { q: 'What are cloud migration services?', a: 'They cover everything needed to move servers, databases, files and apps from your office or data centre to a cloud such as Azure or AWS: assessment, design, the move itself, testing and support afterwards.' },
      { q: 'How much does cloud migration cost in India?', a: 'It depends on the number of servers, the size of the databases and how much must change in the apps. We price it after a short assessment, and show the one-time cost and the new monthly bill separately.' },
      { q: 'Will our systems be down during the move?', a: 'Most of the copying happens while people work. The final switch is short and planned outside working hours, with a tested way to go back.' },
      { q: 'Can our data stay in India?', a: 'Yes. Azure and AWS both have cloud regions in India, and we can keep data and backups there.' },
      { q: 'Azure or AWS: which is better for migration?', a: 'Azure often suits companies that already use Windows Server, SQL Server and Microsoft 365. AWS often suits teams with AWS skills or Linux-heavy apps. The assessment compares both for your workloads.' },
    ],
    related: ['azure-consulting-services', 'aws-consulting-services', 'office-365-migration'],
  },
  {
    slug: 'azure-consulting-services', parent: 'cloud-infrastructure', name: 'Azure consulting', shape: 'helix', word: 'azure',
    title: 'Azure consulting services that explain every rupee.', accent: 'every rupee.',
    metaTitle: 'Azure Consulting and Managed Services India | WhiteGuava',
    metaDescription: 'Azure consulting and managed services in India: landing zones, migration, security, cost control and daily support from a team in Bangalore.',
    lead: 'Design, build and run Microsoft Azure with clear ownership, sensible security and a bill you can read.',
    covers: [
      { title: 'Azure landing zone', body: 'Subscriptions, networks, identity, policy and tags set up properly once, and written as code so they stay that way.' },
      { title: 'Azure migration services', body: 'Windows Server, SQL Server, Linux and web apps moved in tested waves.' },
      { title: 'Azure cost optimisation', body: 'Right-sized machines, reservations, storage tiers and budgets with alerts, checked against real usage every month.' },
      { title: 'Azure managed services', body: 'Monitoring, patching, backups and access changes handled by a named team.' },
      { title: 'Azure for AI', body: 'Private, controlled environments for Azure OpenAI and Azure AI Foundry, with limits on who can use what.' },
    ],
    advice: {
      title: 'Where do Azure bills usually leak?',
      body: ['Most surprise bills come from ordinary things: test machines that run all night, disks left behind by deleted servers, and databases sized for a launch that ended long ago.', 'None of these need a new platform. They need tags that name an owner, a schedule, and somebody who looks once a month.'],
      points: ['Test servers running at night and at weekends', 'Disks, public addresses and snapshots nobody owns', 'Steady workloads without reservations or savings plans', 'Logs kept far longer than anyone needs'],
    },
    steps: [
      { title: 'Review', body: 'We read your current Azure setup, security and bill.' },
      { title: 'Rank', body: 'You get a list of fixes ordered by risk and saving.' },
      { title: 'Fix or build', body: 'We make the changes with you, starting with the most useful.' },
      { title: 'Run', body: 'We hand over with notes, or keep managing it for you.' },
    ],
    faqs: [
      { q: 'What does an Azure consultant do?', a: 'An Azure consultant plans how your systems should run on Microsoft Azure, sets up networks, identity and security, moves workloads, and keeps cost and performance under control.' },
      { q: 'Do you offer Azure managed services?', a: 'Yes. We can monitor, patch, back up and support your Azure environment for a fixed monthly fee based on its size.' },
      { q: 'Can you take over an Azure setup that somebody else built?', a: 'Yes. We begin with a review, document what exists, fix urgent gaps and then take over support.' },
      { q: 'Are you a Microsoft Partner?', a: microsoftPartnerAnswer() },
    ],
    related: ['cloud-migration-services', 'devops-consulting-services', 'ai-development-services'],
  },
  {
    slug: 'aws-consulting-services', parent: 'cloud-infrastructure', name: 'AWS consulting', shape: 'arches', word: 'aws',
    title: 'AWS consulting services for teams with work to do.', accent: 'with work to do.',
    metaTitle: 'AWS Consulting and Managed Services India | WhiteGuava',
    metaDescription: 'AWS consulting, migration and managed services in India. Account setup, security, cost control, EKS, RDS and daily support from Bangalore.',
    lead: 'We set up, migrate, secure and run AWS, so your developers can spend their day on your product.',
    covers: [
      { title: 'AWS account foundation', body: 'Separate accounts for live and test, single sign-on, logging and guard rails from the first day.' },
      { title: 'AWS migration services', body: 'Servers, databases and apps moved to EC2, RDS, containers or serverless, whichever is simplest to run.' },
      { title: 'AWS cost optimisation', body: 'Savings plans, right sizing, storage classes and budgets, reviewed against what you really use.' },
      { title: 'AWS managed services', body: 'Alerts, patching, backups and incident response through one support channel.' },
      { title: 'Containers and AI on AWS', body: 'Amazon EKS for containers and Amazon Bedrock for AI models, with private networking and access control.' },
    ],
    advice: {
      title: 'Do you really need Kubernetes?',
      body: ['Often you do not. A single web app and a database run well on simpler services with far less to look after.', 'Kubernetes earns its place when several teams release many services, or when you must run the same way in more than one cloud. We will tell you which side of that line you are on.'],
      points: ['One app, small team: managed app hosting or simple containers', 'Uneven traffic and short jobs: serverless functions', 'Many services and teams: Amazon EKS', 'Old Windows app: EC2 first, modernise later'],
    },
    steps: [
      { title: 'Review', body: 'We check accounts, access, security findings and spending.' },
      { title: 'Design', body: 'We agree the simplest setup that meets your needs.' },
      { title: 'Build and move', body: 'Everything is written as code, so it can be repeated and checked.' },
      { title: 'Run', body: 'We support it, or train your team to.' },
    ],
    faqs: [
      { q: 'What do AWS consulting services include?', a: 'Architecture, account setup, migration, security review, cost optimisation, automation and ongoing support for systems on Amazon Web Services.' },
      { q: 'Can you reduce our AWS bill?', a: 'Usually there is something to save. We look for idle resources, oversized servers, missing savings plans and storage in the wrong class, and show the expected saving before we change anything.' },
      { q: 'Do you work with startups?', a: 'Yes. We keep the setup small, write it as code and add more only when you need it.' },
      { q: 'Can you manage AWS and Azure together?', a: 'Yes. Many companies have both, and one team can watch cost, security and backups across the two.' },
    ],
    related: ['cloud-migration-services', 'devops-consulting-services', 'azure-consulting-services'],
  },
  {
    slug: 'devops-consulting-services', parent: 'cloud-infrastructure', name: 'DevOps consulting', shape: 'infinity', word: 'ship',
    title: 'DevOps consulting services for calmer releases.', accent: 'calmer releases.',
    metaTitle: 'DevOps Consulting Services in India | WhiteGuava',
    metaDescription: 'DevOps consulting services in India: CI/CD pipelines, Terraform, Docker, Kubernetes, monitoring and safer releases on Azure and AWS.',
    lead: 'Pipelines, infrastructure as code and monitoring that let your team release on a Tuesday afternoon and go home on time.',
    covers: [
      { title: 'CI/CD pipelines', body: 'Every change is built, tested and released the same way with GitHub Actions or Azure DevOps.' },
      { title: 'Infrastructure as code', body: 'Servers, networks and access written in Terraform, so a new environment is a command instead of a week.' },
      { title: 'Docker and Kubernetes', body: 'Apps packaged in containers and run on Azure Kubernetes Service or Amazon EKS, when that is the right size for you.' },
      { title: 'Monitoring and alerts', body: 'Dashboards and alerts that point to the cause, sent to the person who can fix it.' },
      { title: 'Security in the pipeline', body: 'Checks for leaked secrets, risky packages and unsafe settings before anything goes live.' },
    ],
    advice: {
      title: 'How do you know you need DevOps help?',
      body: ['You do not need a new team or a long programme. You need the painful part of a release to stop being painful.', 'Pick the one app everybody is afraid to release, and fix that one from end to end. The others will copy it.'],
      points: ['Only one person knows how to release', 'Test and live behave differently', 'Going back to the last version takes hours', 'You hear about problems from customers first'],
    },
    steps: [
      { title: 'Follow one release', body: 'We watch a change travel from laptop to live and note every wait and manual step.' },
      { title: 'Automate it', body: 'We build the pipeline for that one app, with tests and a quick way back.' },
      { title: 'Make it standard', body: 'The same pattern becomes a template for your other apps.' },
      { title: 'Hand it over', body: 'Your developers own it, with notes and training.' },
    ],
    faqs: [
      { q: 'What are DevOps consulting services?', a: 'They help development and operations teams release software faster and more safely, using automated pipelines, infrastructure as code, containers and monitoring.' },
      { q: 'Which DevOps tools do you use?', a: 'Mostly GitHub Actions, Azure DevOps, Terraform, Docker, Kubernetes, Azure Monitor and Amazon CloudWatch. If you already use something that works, we keep it.' },
      { q: 'Do small companies need DevOps?', a: 'They need the simple part of it: automatic builds, a safe release and alerts. That can be small and still save hours every week.' },
      { q: 'Can you work with our current developers?', a: 'Yes, and it works best that way. We build the pipeline together, so your team can change it after we leave.' },
    ],
    related: ['azure-consulting-services', 'aws-consulting-services', 'ai-development-services'],
  },
  {
    slug: 'power-bi-consulting-services', parent: 'data-ai', name: 'Power BI consulting', shape: 'wave', word: 'see',
    title: 'Power BI consulting services people open every day.', accent: 'open every day.',
    metaTitle: 'Power BI Consulting Services in India | WhiteGuava',
    metaDescription: 'Power BI consulting services in India: dashboards, data models, DAX, row-level security, Excel replacement and Microsoft Fabric, from Bangalore.',
    lead: 'We turn scattered Excel files into a few clear dashboards with numbers everybody agrees on.',
    covers: [
      { title: 'Power BI dashboard development', body: 'Sales, finance, stock and operations dashboards designed around the decisions people make from them.' },
      { title: 'Data models that agree', body: 'One definition of revenue, margin and stock, shared by every report.' },
      { title: 'Excel and Tally to Power BI', body: 'Manual sheets and exports replaced with automatic refresh, step by step, without losing the numbers people trust.' },
      { title: 'Security and sharing', body: 'Row-level security so each manager sees only their region, and workspaces that keep drafts away from live reports.' },
      { title: 'Slow report repair', body: 'Slow or broken reports fixed by cleaning the model and the DAX behind them.' },
    ],
    advice: {
      title: 'Why do so many dashboards go unused?',
      body: ['Usually because they answer every question a little and no question well. Somebody asked for "everything on one page", and got it.', 'Start with one meeting that happens every week. Build the page that would make that meeting shorter. If people open it without being told to, build the next one.'],
      points: ['Name the decision each page supports', 'Agree how each number is calculated before drawing anything', 'Show five things well, with detail one click away', 'Remove reports nobody has opened in three months'],
    },
    steps: [
      { title: 'Choose one report', body: 'We pick the report that costs the most hours or causes the most arguments.' },
      { title: 'Connect the sources', body: 'ERP, CRM, databases and files feed one clean model.' },
      { title: 'Design with users', body: 'People try a draft with real numbers and tell us what is missing.' },
      { title: 'Launch and teach', body: 'We train users and one or two of your own report builders.' },
    ],
    faqs: [
      { q: 'What does a Power BI consultant do?', a: 'A Power BI consultant connects your data sources, builds a reliable data model, designs dashboards, sets up security and refresh, and trains your team to use and extend the reports.' },
      { q: 'How much does Power BI cost in India?', a: 'There are two parts: the Microsoft licence for each user, and the work to build your reports. Our Power BI price guide lists current licence prices in rupees.' },
      { q: 'Can Power BI connect to our ERP?', a: 'In most cases, yes: through a direct connector, the database behind it or an automatic export. We check this before we quote.' },
      { q: 'Do we need Microsoft Fabric as well?', a: 'Not to begin with. Power BI Pro is enough for many teams. Fabric helps when data is large, comes from many systems or is used by several teams.' },
    ],
    related: ['data-engineering-services', 'ai-consulting-services', 'sharepoint-development-services'],
  },
  {
    slug: 'data-engineering-services', parent: 'data-ai', name: 'Data engineering', shape: 'folds', word: 'flow',
    title: 'Data engineering services that end the copy and paste.', accent: 'end the copy and paste.',
    metaTitle: 'Data Engineering Services in India | WhiteGuava',
    metaDescription: 'Data engineering services in India: pipelines, data warehouse and lakehouse builds on Microsoft Fabric, Azure and Databricks, ready for BI and AI.',
    lead: 'We build the pipelines and the store behind your reports and AI, so data arrives clean, on time and in one place.',
    covers: [
      { title: 'Data pipelines', body: 'Automatic loads from ERP, CRM, websites, machines and files, with a warning when something is late or wrong.' },
      { title: 'Data warehouse consulting', body: 'A design that fits how your business reports, on Microsoft Fabric, Azure SQL or Databricks.' },
      { title: 'Lakehouse on Fabric or Databricks', body: 'Raw, cleaned and ready-to-use data kept in clear layers, for reports and machine learning alike.' },
      { title: 'Data quality', body: 'Checks for missing, duplicate and impossible values before they reach a report.' },
      { title: 'Governance', body: 'Who owns each table, who may see it and where it came from, recorded in Microsoft Purview.' },
    ],
    advice: {
      title: 'Warehouse, lakehouse or just a database?',
      body: ['Pick the smallest thing that will still fit in two years. A mid-sized company with one ERP and one CRM is often well served by a simple warehouse.', 'A lakehouse makes sense when you also keep files, sensor data or logs, or when a data science team needs the raw history.'],
      points: ['A few systems, mostly tables: a simple warehouse', 'Many sources and file types: a lakehouse', 'Already paying for Power BI at scale: look at Microsoft Fabric', 'Heavy data science or streaming: look at Databricks'],
    },
    steps: [
      { title: 'Map', body: 'We list your sources, owners and the reports that depend on them.' },
      { title: 'Build one line', body: 'One subject, such as sales, goes from source to finished report.' },
      { title: 'Check', body: 'Totals are compared with your source systems until finance agrees.' },
      { title: 'Add subjects', body: 'Stock, finance and customers follow on the same foundation.' },
    ],
    faqs: [
      { q: 'What is data engineering?', a: 'Data engineering is the work of collecting data from different systems, cleaning it, and storing it so reports, analysts and AI can use it reliably.' },
      { q: 'What is the difference between data engineering and data analytics?', a: 'Data engineering prepares and moves the data. Data analytics uses that data to answer questions. Good analytics depends on good engineering underneath.' },
      { q: 'Do we need a data warehouse if we have an ERP?', a: 'If all your reports come from the ERP, perhaps not. When you combine it with CRM, website or Excel data, a small warehouse saves a lot of manual work.' },
      { q: 'Which is better, Microsoft Fabric or Databricks?', a: 'Fabric suits teams that live in Power BI and Microsoft 365 and want one simple service. Databricks suits larger engineering and machine learning teams. Both can work well together.' },
    ],
    related: ['power-bi-consulting-services', 'ai-development-services', 'azure-consulting-services'],
  },
  {
    slug: 'ai-development-services', parent: 'data-ai', name: 'AI development', shape: 'mind', word: 'build',
    title: 'AI development company in India, for work that must be right.', accent: 'for work that must be right.',
    metaTitle: 'AI Development Company in India, Bangalore | WhiteGuava',
    metaDescription: 'AI development company in India, based in Bangalore. AI agents, generative AI apps, document search and machine learning on Azure and AWS.',
    lead: 'We build AI agents, generative AI apps and machine learning that work on your real documents and show where each answer came from.',
    covers: [
      { title: 'AI agent development', body: 'Agents that read, check and act across your systems, and stop to ask a person when they are not sure.' },
      { title: 'Generative AI development', body: 'Assistants that draft, summarise and search, built on Azure OpenAI or Amazon Bedrock inside your own cloud.' },
      { title: 'Document AI and RAG', body: 'Answers taken from your own policies, contracts and manuals, with the source page shown.' },
      { title: 'Machine learning', body: 'Forecasting, anomaly detection and scoring trained on your history.' },
      { title: 'Testing and safety', body: 'Accuracy tests, access control, logs and human approval, in place before anyone relies on it.' },
    ],
    advice: {
      title: 'Which AI project should come first?',
      body: ['The best first project is dull. It is a task people do many times a day, with a clear right answer and somebody who would love to stop doing it.', 'Avoid starting with the most important decision in the company. Begin where a mistake is easy to spot and cheap to fix, and let trust grow from there.'],
      points: ['Good first: reading invoices, sorting emails, searching policies', 'Good second: drafting replies, checking contracts, forecasting stock', 'Later: anything that spends money or talks to customers alone', 'Not worth it: tasks done twice a year'],
    },
    steps: [
      { title: 'Pick the task', body: 'We choose one job and measure how long it takes and how often it goes wrong today.' },
      { title: 'Prove it', body: 'A small version runs on your real examples, and we count how often it is right.' },
      { title: 'Connect it', body: 'It joins your systems with permissions, logs and approval steps.' },
      { title: 'Improve it', body: 'We review mistakes every month and test again before each change.' },
    ],
    faqs: [
      { q: 'What does an AI development company do?', a: 'It designs, builds, tests and maintains software that uses AI, such as agents, chatbots, document search and forecasting, and connects it to the systems a business already uses.' },
      { q: 'How much does AI development cost in India?', a: 'It depends on the task, the number of systems to connect and how accurate it must be. We suggest a small paid proof first, so you see results on your own data before a larger budget is agreed.' },
      { q: 'Is our data safe with AI?', a: 'We build inside your own Azure or AWS account with private networking and access control, so you decide where data is stored and who can reach it.' },
      { q: 'What is the difference between an AI agent and a chatbot?', a: 'A chatbot mainly answers questions. An AI agent can also take steps, such as reading a file, updating a record or raising a request, within limits you set.' },
      { q: 'Do you have ready-made AI agents?', a: 'Yes. Our AI Agent Studio has starting points for customer service, contracts, hiring, invoices, compliance and data questions, which we adapt to your systems.' },
    ],
    related: ['ai-agent-development', 'ai-chatbot-development', 'ai-consulting-services'],
  },
  {
    slug: 'ai-chatbot-development', parent: 'data-ai', name: 'AI chatbot development', shape: 'bubble', word: 'reply',
    title: 'AI chatbot development company in India, for bots people like.', accent: 'for bots people like.',
    metaTitle: 'AI Chatbot Development Company in India | WhiteGuava',
    metaDescription: 'AI chatbot development company in India. Chatbots for websites, WhatsApp and Microsoft Teams that answer from your content and hand over to people.',
    lead: 'Chatbots for your website, WhatsApp and Teams that answer from your own content, admit when they do not know, and pass people to a human quickly.',
    covers: [
      { title: 'Website chatbots', body: 'Answers product, price and policy questions from your approved pages, day and night.' },
      { title: 'WhatsApp chatbots', body: 'Order status, bookings and common questions on the app your customers already use.' },
      { title: 'Internal helpdesk bots', body: 'HR and IT answers inside Microsoft Teams, taken from your own policies.' },
      { title: 'Indian languages', body: 'Conversations in English, Hindi and other Indian languages, tested with real speakers before launch.' },
      { title: 'Handover to people', body: 'The full conversation goes to your team, so nobody has to repeat themselves.' },
    ],
    advice: {
      title: 'What makes people hate a chatbot?',
      body: ['Being trapped. A bot that will not say "I do not know" and hides the way to a person does more harm than no bot at all.', 'So we design the exit first. Then we make the bot good at the twenty questions that fill most of your inbox.'],
      points: ['Always show how to reach a person', 'Answer only from approved content', 'Say "I am not sure" and hand over', 'Read real conversations every week and fix the gaps'],
    },
    steps: [
      { title: 'Collect real questions', body: 'We read past emails, chats and calls to find what people really ask.' },
      { title: 'Prepare the answers', body: 'Your team approves the content the bot may use.' },
      { title: 'Test it hard', body: 'We try rude, confused and tricky questions before customers do.' },
      { title: 'Launch and tune', body: 'It starts with a small group, and improves from what they ask.' },
    ],
    faqs: [
      { q: 'How much does it cost to build an AI chatbot in India?', a: 'It depends on the channels, languages and systems it must connect to. A bot that answers from your website costs far less than one that also checks orders and takes bookings. We quote after seeing your questions.' },
      { q: 'Can the chatbot work on WhatsApp?', a: 'Yes, through the official WhatsApp Business Platform. You need a business number and approved message templates, and we help you set them up.' },
      { q: 'Will the chatbot give wrong answers?', a: 'Any AI can make mistakes. We lower the risk by limiting it to approved content, testing it with real questions and making it hand over when it is unsure.' },
      { q: 'Can it connect to our CRM or order system?', a: 'Yes, if that system has an API or a database we can reach safely. The bot can then check an order or create a ticket.' },
    ],
    related: ['ai-agent-development', 'whatsapp-ai', 'ai-automation'],
  },
  {
    slug: 'ai-consulting-services', parent: 'data-ai', name: 'AI consulting', shape: 'question', word: 'decide',
    title: 'AI consulting services with a straight answer.', accent: 'a straight answer.',
    metaTitle: 'AI Consulting Company in Bangalore, India | WhiteGuava',
    metaDescription: 'AI consulting services in Bangalore, India. Find the right AI use cases, check your data, choose tools, plan Copilot and set safe rules before you spend.',
    lead: 'Which AI ideas are worth money for your company, which are not, and what to do first.',
    covers: [
      { title: 'AI use case workshop', body: 'We collect ideas from the people who do the work, then rank them by value, effort and risk.' },
      { title: 'AI readiness check', body: 'A look at your data, access rights and systems, with the gaps that would stop a project.' },
      { title: 'Buy or build advice', body: 'When Copilot or an existing product is enough, and when a custom build is worth it.' },
      { title: 'Microsoft Copilot planning', body: 'Who should get a licence, what must be cleaned up first and how to measure whether it helps.' },
      { title: 'AI policy and training', body: 'Simple rules on what staff may share with AI tools, with short training people remember.' },
    ],
    advice: {
      title: 'When is the answer "do not use AI"?',
      body: ['More often than you might expect. If a rule can be written in one sentence, normal software is cheaper and never guesses.', 'We would rather lose a project than build one you will switch off. If a form, a filter or a better process fixes it, that is what we will say.'],
      points: ['A fixed rule covers it: use ordinary automation', 'The data does not exist yet: collect it first', 'A mistake would be serious and hard to notice: keep a person in charge', 'It happens rarely: leave it alone'],
    },
    steps: [
      { title: 'Listen', body: 'Short talks with the teams that would use it.' },
      { title: 'Score', body: 'Every idea gets a simple score for value, effort and risk.' },
      { title: 'Test one', body: 'The best idea is tried on real examples.' },
      { title: 'Plan', body: 'You leave with a short roadmap, costs and owners.' },
    ],
    faqs: [
      { q: 'What do AI consulting services include?', a: 'Finding and ranking use cases, checking data and security, choosing tools, running a small proof, and planning rollout, training and rules for safe use.' },
      { q: 'Is AI worth it for a small business?', a: 'It can be, if one task takes many hours each week. Start with tools you already pay for, and build something custom only when those fall short.' },
      { q: 'Should we buy Microsoft Copilot or build our own AI?', a: 'Copilot suits everyday work in Word, Excel, Outlook and Teams. A custom build suits a specific process that touches your own systems. Some companies use both.' },
      { q: 'What do we need before starting an AI project?', a: 'One clear problem, someone who owns it, examples of good and bad results, and access to the data involved.' },
    ],
    related: ['ai-development-services', 'ai-chatbot-development', 'data-engineering-services'],
  },
  {
    slug: 'office-365-migration', parent: 'workplace-productivity', name: 'Office 365 migration', shape: 'bow', word: 'switch',
    title: 'Office 365 migration with every email accounted for.', accent: 'every email accounted for.',
    metaTitle: 'Office 365 Migration Services in India | WhiteGuava',
    metaDescription: 'Office 365 migration services in India. Move email, files and calendars from Gmail, Zoho, Exchange or another tenant to Microsoft 365, with support.',
    lead: 'Move email, calendars and files to Microsoft 365 from Gmail, Exchange, Zoho or another tenant, while people keep working.',
    covers: [
      { title: 'Google Workspace to Microsoft 365', body: 'Gmail, calendars, contacts and Drive moved in batches, starting with a small pilot group.' },
      { title: 'Exchange to Exchange Online', body: 'Mailboxes moved from an office server, all at once for small teams or in stages for larger ones.' },
      { title: 'Tenant to tenant migration', body: 'Two Microsoft 365 tenants joined or separated after a merger, sale or rename.' },
      { title: 'File server to SharePoint', body: 'Shared drives sorted, trimmed and moved to SharePoint and OneDrive with sensible permissions.' },
      { title: 'Email security setup', body: 'SPF, DKIM, DMARC and multi-factor sign-in ready on the first day.' },
    ],
    advice: {
      title: 'What goes wrong in email migrations?',
      body: ['The mailboxes are rarely the problem. The trouble comes from what nobody listed: the printer that sends scans, the website form, the shared mailbox only one person knows about.', 'So we list every sender first, and we lower the DNS waiting time a few days before the switch so the change spreads quickly.'],
      points: ['Printers, apps and websites that send email', 'Shared mailboxes, aliases and forwarding rules', 'Files shared with people outside the company', 'Phones that still point to the old account'],
    },
    steps: [
      { title: 'List', body: 'Users, mailboxes, sizes, shared files and everything that sends email.' },
      { title: 'Pilot', body: 'A few people move first and tell us what feels wrong.' },
      { title: 'Copy and switch', body: 'Old mail copies in the background, then the final change is made outside working hours.' },
      { title: 'Help', body: 'We help people sign in on laptops and phones in the first days.' },
    ],
    faqs: [
      { q: 'How long does an Office 365 migration take?', a: 'It depends on the number of mailboxes and how much old mail and files there are. Small teams are quick. Larger moves run in batches. We give you a schedule after listing your mailboxes.' },
      { q: 'Will we lose any email?', a: 'The plan is built to prevent it. Old mail is copied first, new mail is caught during the switch, and we compare counts before the old system is closed.' },
      { q: 'Is Office 365 the same as Microsoft 365?', a: 'Mostly, yes. Microsoft renamed many Office 365 plans to Microsoft 365. People still use both names for the same service.' },
      { q: 'Can you move us from Zoho or cPanel email?', a: 'Yes. Mail from any provider that supports IMAP can be copied. Calendars and contacts may need a separate export.' },
    ],
    related: ['sharepoint-development-services', 'cloud-migration-services', 'power-bi-consulting-services'],
  },
  {
    slug: 'sharepoint-development-services', parent: 'workplace-productivity', name: 'SharePoint development', shape: 'crate', word: 'find',
    title: 'SharePoint development services so people find things.', accent: 'so people find things.',
    metaTitle: 'SharePoint Development Services in India | WhiteGuava',
    metaDescription: 'SharePoint development and consulting in India: intranets, document management, Power Apps, approvals, migration and permission clean-up.',
    lead: 'Intranets, document libraries and approval apps on SharePoint, designed so a new joiner finds the right file on day one.',
    covers: [
      { title: 'SharePoint intranet', body: 'A home page with news, policies, people and quick links that is easy for your own team to update.' },
      { title: 'Document management', body: 'Libraries, metadata, versions and retention rules in place of folders called "final final 2".' },
      { title: 'Power Apps and Power Automate', body: 'Leave requests, purchase approvals and checklists built on the Microsoft 365 you already pay for.' },
      { title: 'Permission clean-up', body: 'Find what is shared too widely and fix it, which matters even more before you switch on Copilot.' },
      { title: 'SharePoint migration', body: 'Old SharePoint servers and file shares moved to SharePoint Online.' },
    ],
    advice: {
      title: 'Why does SharePoint get messy?',
      body: ['Because each team builds its own idea of tidy. After a few years there are forty sites, nobody knows who owns them, and search returns everything.', 'The fix is a small set of rules: one site per team, one owner per site, and a clear home for anything the whole company needs.'],
      points: ['One owner for every site, by name', 'Few folders, with useful columns to filter by', 'One place only for policies and templates', 'A yearly check for sites nobody uses'],
    },
    steps: [
      { title: 'Look', body: 'We review sites, sharing and what people complain about.' },
      { title: 'Sketch', body: 'We agree a simple structure and test it with a few users.' },
      { title: 'Build and move', body: 'Sites, apps and files go in place, one team at a time.' },
      { title: 'Hand over', body: 'Owners learn to keep it tidy without us.' },
    ],
    faqs: [
      { q: 'What does a SharePoint development company do?', a: 'It designs and builds SharePoint sites, intranets, document systems and approval apps, moves existing files into them, and sets up permissions and search.' },
      { q: 'Is SharePoint included in Microsoft 365?', a: 'SharePoint Online is included in Microsoft 365 Business Basic, Standard and Premium and in the main enterprise plans, so many companies already pay for it.' },
      { q: 'Can SharePoint replace our file server?', a: 'For most office documents, yes. Very large design files or apps that need a drive letter may be better in cloud file storage. We check your files first.' },
      { q: 'Do we need custom code?', a: 'Usually not. Standard SharePoint with Power Apps and Power Automate covers most needs and is easier to look after. We write code only when it clearly pays off.' },
    ],
    related: ['office-365-migration', 'power-bi-consulting-services', 'ai-consulting-services'],
  },
  {
    slug: 'ai-automation', parent: 'data-ai', name: 'AI automation', shape: 'infinity', word: 'repeat',
    title: 'AI automation agency for work people repeat.', accent: 'work people repeat.',
    metaTitle: 'AI Automation Agency in Bangalore, India | WhiteGuava',
    metaDescription: 'AI automation agency in Bangalore. We automate invoices, reports, lead follow-up and approvals across the tools you already use, with people in control.',
    lead: 'We turn copying, chasing and checking into workflows that run by themselves. AI reads the messy parts, plain rules do the rest, and a person approves what matters.',
    covers: [
      { title: 'Invoices and documents', body: 'Details read from invoices, forms and PDFs, checked against your rules and sent to the right person.' },
      { title: 'Lead and sales follow-up', body: 'New enquiries sorted, added to your CRM and answered on time, so nobody waits because a message was missed.' },
      { title: 'Reports that build themselves', body: 'Daily and weekly reports put together from live data instead of copied into Excel by hand.' },
      { title: 'Approvals and reminders', body: 'Requests move to the right approver, with reminders and a record of who said yes.' },
      { title: 'Systems that talk to each other', body: 'Your CRM, ERP, email and spreadsheets kept in step without typing the same thing twice.' },
    ],
    advice: {
      title: 'What should you automate first?',
      body: ['Pick the job somebody complains about every week. It happens often, the steps are known and a mistake is easy to fix.', 'Not every step needs AI. If a rule can be written in one sentence, we use the rule. It is cheaper and it never guesses.'],
      points: ['Happens every day or every week', 'Follows steps you can write down', 'Takes information from one system to another', 'A person can check the result quickly'],
    },
    steps: [
      { title: 'Watch the work', body: 'We follow one process from start to end and write down each step.' },
      { title: 'Automate one part', body: 'A small version runs on real examples while your team checks it.' },
      { title: 'Connect it', body: 'It joins your systems, with logs, alerts and approval steps.' },
      { title: 'Hand it over', body: 'You get the workflow, the notes and a person to call.' },
    ],
    faqs: [
      { q: 'What does an AI automation agency do?', a: 'It finds repeated work in a business and builds workflows that do it. AI handles reading, sorting and drafting, ordinary rules handle the fixed steps, and people approve the important ones.' },
      { q: 'How much does AI automation cost in India?', a: 'It depends on the number of steps, the systems to connect and how much checking is needed. We suggest automating one process first, so you see the saving before you spend more.' },
      { q: 'Do you use n8n, Zapier or Power Automate?', a: 'Yes, when one of them fits. We write custom code only when the process needs more control or volume than these tools can handle.' },
      { q: 'What happens when the automation is wrong?', a: 'Each workflow keeps a log and sends an alert when a step fails. Where a mistake would be costly, a person approves the step before it goes ahead.' },
      { q: 'Can you automate work around our current CRM or ERP?', a: 'Yes, if it has an API, an export or a database we can reach safely. You do not need to replace the system first.' },
    ],
    related: ['ai-agent-development', 'whatsapp-ai', 'ai-chatbot-development'],
    guides: ['what-does-an-ai-automation-agency-do', 'ai-agents-for-business', 'dpdp-act-compliance-checklist'],
  },
  {
    slug: 'whatsapp-ai', parent: 'data-ai', name: 'WhatsApp automation', shape: 'bubble', word: 'chat',
    title: 'WhatsApp automation that knows your business.', accent: 'knows your business.',
    metaTitle: 'WhatsApp Automation and AI Chatbots in India | WhiteGuava',
    metaDescription: 'WhatsApp automation for Indian businesses: order updates, bookings, reminders and AI chatbots on the official WhatsApp Business Platform.',
    lead: 'Order updates, bookings, reminders and quick answers on WhatsApp, connected to your own systems and handed to a person when needed.',
    covers: [
      { title: 'Orders and enquiries', body: 'Customers ask in their own words. The order reaches your system without anyone typing it again.' },
      { title: 'Bookings and reminders', body: 'Appointments made, moved and confirmed in the chat, with a reminder before the time.' },
      { title: 'Customer support', body: 'Common questions answered from your approved content, with the full chat passed to your team when it gets difficult.' },
      { title: 'Payment and delivery updates', body: 'Messages sent when something changes in your order or billing system.' },
      { title: 'Setup on the official platform', body: 'Business number, message templates and customer permission arranged the way Meta requires.' },
    ],
    advice: {
      title: 'How do you avoid getting your number blocked?',
      body: ['Use the official WhatsApp Business Platform and write only to people who agreed to hear from you. Tools that control an ordinary WhatsApp account can get the number banned.', 'Useful messages get read. Too many offers get reported, and reports lower how many messages you may send.'],
      points: ['Ask permission before the first message', 'Use the official platform, not a phone robot', 'Make it easy to stop messages', 'Always offer a way to reach a person'],
    },
    steps: [
      { title: 'Choose one conversation', body: 'Orders, bookings or support. We start with the one that takes most of your time.' },
      { title: 'Set up the number', body: 'We help you with the Meta business account, the number and the templates.' },
      { title: 'Connect and test', body: 'It joins your order, CRM or booking system and is tested with real questions.' },
      { title: 'Launch and improve', body: 'We read the conversations with you and fix the gaps.' },
    ],
    faqs: [
      { q: 'What is WhatsApp automation?', a: 'Software that sends, reads and answers WhatsApp messages for a business. It can confirm orders, book appointments, send reminders and answer common questions, and pass the chat to a person.' },
      { q: 'How much does WhatsApp automation cost in India?', a: 'There are two parts. Meta charges for messages and changes its rates from time to time. The setup cost depends on what the automation does and which systems it connects to. We quote after seeing your process.' },
      { q: 'Which businesses use WhatsApp automation?', a: 'Shops that take repeat orders, clinics and salons with appointments, estate agents and travel companies with many enquiries, and distributors whose dealers order by message. It helps most where the same questions come every day.' },
      { q: 'Do you sell WhatsApp Business API access?', a: 'No. Access and message charges come from Meta or one of its providers. We help you set it up and build the automation on top.' },
      { q: 'Are AI chatbots allowed on WhatsApp?', a: 'Yes, when the chatbot serves your own customers, for example with orders, bookings or support. Since January 2026 Meta does not allow general AI assistants on its business platform.' },
      { q: 'Can it connect to our CRM or billing software?', a: 'Yes, if that software has an API or another safe way to read and write data. We check this before we quote.' },
    ],
    related: ['ai-automation', 'ai-chatbot-development', 'ai-development-services'],
    guides: ['whatsapp-automation-cost-india', 'what-does-an-ai-automation-agency-do', 'dpdp-act-compliance-checklist'],
  },
  {
    slug: 'custom-erp-development', parent: 'data-ai', name: 'Custom ERP development', shape: 'gears', word: 'ledger',
    title: 'Custom ERP development around how you work.', accent: 'around how you work.',
    metaTitle: 'Custom ERP Development Company in India | WhiteGuava',
    metaDescription: 'Custom ERP development and implementation in Bangalore: stock, buying, sales, production and accounts around your process, on your own cloud.',
    lead: 'We start from a proven ERP, change the parts that make your business different and leave the rest alone. It runs on your own cloud and you keep the code.',
    covers: [
      { title: 'Stock and warehouses', body: 'Items, batches, transfers and reorder levels, so the number on the screen matches the shelf.' },
      { title: 'Buying and selling', body: 'Quotations, orders, deliveries and bills in one chain, with approvals where you want them.' },
      { title: 'Production', body: 'Bills of material, work orders and job cards for factories and workshops.' },
      { title: 'Accounts and GST', body: 'Ledgers, invoices and tax templates that your accountant checks before the first real entry.' },
      { title: 'Connections and AI', body: 'WhatsApp orders, supplier invoices, attendance machines and online stores joined to the same records.' },
    ],
    advice: {
      title: 'Should you build an ERP from zero?',
      body: ['Almost never. Ledgers, stock and tax are solved problems, and writing them again is slow and risky. Start from an ERP that already works and pay only for what is special about you.', 'If you have fewer than ten people and one location, a good accounting package may be enough. We will say so.'],
      points: ['You type the same order in two places', 'Stock never matches the count', 'Reports wait for one person and one Excel file', 'Fees for each user stop you from adding staff'],
    },
    steps: [
      { title: 'Follow one order', body: 'We trace a real order from enquiry to payment and mark where it slows down.' },
      { title: 'Set up the core', body: 'Items, customers, suppliers and opening balances go in and you test with your own data.' },
      { title: 'Add what is yours', body: 'Your forms, approvals, prints and connections are built and checked.' },
      { title: 'Switch over', body: 'Old and new run side by side until the numbers agree, then the old one stops.' },
    ],
    faqs: [
      { q: 'How much does custom ERP development cost in India?', a: 'It depends on the modules, the data to move and how much must be changed. We follow one real process first and then give a fixed quotation for the first stage.' },
      { q: 'Which ERP do you start from?', a: 'Usually Guava ERP, which is set up from an open-source base. It covers accounts, stock, buying, selling, production and projects. If you already use another ERP, we can build around it instead.' },
      { q: 'Can you implement or repair an ERP we already have?', a: 'Often, yes. We look at the system, the data and the parts people avoid, then tell you what to fix, what to connect and what to leave.' },
      { q: 'What makes an ERP project expensive?', a: 'Changes, untidy data and slow decisions. The number of users matters less. We agree on a short list of changes first and move the rest to a later stage.' },
      { q: 'Do we own the ERP?', a: 'It runs in your own cloud account with your own database, and you get the source code. The open-source parts keep their own licence, which lets you use and change them.' },
      { q: 'Can you move our data from Tally or Excel?', a: 'Yes, if it can be exported. We move a sample first, compare the totals with you and then move the rest.' },
      { q: 'How long does it take?', a: 'That depends on the number of modules and how clean the data is. We put one part into daily use first, because a small ERP that people use beats a big one that they avoid.' },
    ],
    related: ['crm-development', 'ai-automation', 'power-bi-consulting-services'],
    guides: ['pay-once-vs-subscription-software', 'dpdp-act-compliance-checklist'],
    product: 'erp',
  },
  {
    slug: 'crm-development', parent: 'data-ai', name: 'CRM development', shape: 'bow', word: 'sell',
    title: 'CRM development your sales team will use.', accent: 'will use.',
    metaTitle: 'Custom CRM Development Company in India | WhiteGuava',
    metaDescription: 'Custom CRM development in Bangalore: leads, follow-ups, quotations and WhatsApp in one place, on your own cloud, with no fee for each user.',
    lead: 'A CRM with your stages, your fields and your follow-up rules. Leads arrive by themselves, and nobody fills in a form twice.',
    covers: [
      { title: 'Leads from every place', body: 'Website forms, calls, email and WhatsApp land in one list, with an owner for each.' },
      { title: 'Follow-ups that happen', body: 'Tasks and reminders set by your rules, so a warm enquiry does not go cold in someone’s notebook.' },
      { title: 'Quotations and approvals', body: 'Quotes made from your price list, with discounts sent to a manager when they pass your limit.' },
      { title: 'Portals for customers and dealers', body: 'A sign-in where people outside your company can book, order or check status without calling.' },
      { title: 'Reports for the Monday meeting', body: 'Enquiries, open deals and lost reasons taken from the work itself.' },
    ],
    advice: {
      title: 'Custom CRM or a ready one?',
      body: ['If your sales process is ordinary and the team is small, buy a ready CRM and start this week. It is cheaper.', 'Custom work pays when your process is unusual, when dealers or customers need their own access, or when the fee for each user grows faster than your sales.'],
      points: ['You sell in stages a ready CRM cannot show', 'Leads come from WhatsApp and get lost', 'Outside people need a sign-in', 'You pay for users who only look at reports'],
    },
    steps: [
      { title: 'Listen to sales', body: 'We sit with the people who sell and note what they really do between enquiry and order.' },
      { title: 'Set up the pipeline', body: 'Your stages, fields and rules go live with a few people first.' },
      { title: 'Connect it', body: 'Website, email, WhatsApp and billing are joined, and old contacts are cleaned and moved.' },
      { title: 'Train and adjust', body: 'We watch the first weeks of use and remove what nobody needs.' },
    ],
    faqs: [
      { q: 'How much does custom CRM development cost in India?', a: 'It depends on the number of stages, connections and outside users, and on the data to move. After one call and a look at your process we give a fixed quotation.' },
      { q: 'Have you built a CRM for a client?', a: 'We are building a CRM and an exhibitor portal for HOSPEX, a healthcare expo. The case study on this site shows what it covers.' },
      { q: 'Do you build from zero?', a: 'Only when it makes sense. Many projects start from Guava CRM, which has an open-source base, and we change what is different about your sales.' },
      { q: 'Can the CRM work with WhatsApp?', a: 'Yes, through the official WhatsApp Business Platform. Meta charges for some messages, and customers must agree before you send them offers.' },
      { q: 'Can you improve the CRM we already have?', a: 'Often, yes. If it has an API we can connect it, add AI summaries or fix the reports without replacing it.' },
    ],
    related: ['custom-erp-development', 'whatsapp-ai', 'ai-automation'],
    guides: ['pay-once-vs-subscription-software', 'whatsapp-automation-cost-india', 'dpdp-act-compliance-checklist'],
    product: 'crm',
  },
  {
    slug: 'microsoft-365-partner', parent: 'cloud-marketplace', name: 'Microsoft 365 partner', shape: 'crate', word: 'licence',
    title: 'Your Microsoft 365 partner in Bangalore.', accent: 'in Bangalore.',
    metaTitle: 'Microsoft 365 Partner in Bangalore, India | WhiteGuava',
    metaDescription: 'Microsoft 365 partner in Bangalore. Buy, change and manage Microsoft 365, Copilot and Azure licences with help choosing plans, moving and support.',
    lead: 'We supply Microsoft 365, Copilot and Azure licences, help you choose the right plan for each person, and set them up properly.',
    covers: [
      { title: 'Licence supply', body: 'Microsoft 365 Business and Enterprise plans, Copilot, Power BI, Azure and security add-ons through the Cloud Solution Provider programme.' },
      { title: 'Licence review', body: 'What you pay for is compared with what people use, so unused and doubled licences can go.' },
      { title: 'Moving to us', body: 'Subscriptions moved from another provider with your users, mail and files left where they are.' },
      { title: 'Setup and migration', body: 'Mail, Teams, OneDrive and SharePoint set up, or moved from Google Workspace and older servers.' },
      { title: 'Everyday care', body: 'Joiners, leavers, access, devices and questions handled by people you can call.' },
    ],
    advice: {
      title: 'Buy from Microsoft or from a partner?',
      body: ['If you need five mailboxes and know the admin centre well, buying from Microsoft directly is fine.', 'A partner helps when plans must be mixed, licences change often, or nobody inside the company looks after Microsoft 365. Ask any partner who will answer when something breaks.'],
      points: ['People leave and their licences stay', 'Everyone has the same plan, whatever they do', 'Renewal dates come as a surprise', 'Nobody has checked the security settings'],
    },
    steps: [
      { title: 'Send your licence list', body: 'An export from the admin centre is enough to begin.' },
      { title: 'See the plan', body: 'You get a plan for each role and the reason for every change.' },
      { title: 'Move or buy', body: 'You accept the partner link in your own admin centre and licences are added.' },
      { title: 'Review it', body: 'We check use before each renewal, so you only keep what you need.' },
    ],
    faqs: [
      { q: 'Is WhiteGuava a Microsoft Partner?', a: microsoftPartnerAnswer() },
      { q: 'Can we move our Microsoft 365 subscription to another partner?', a: 'Usually, yes. Your present partner must approve a move in the middle of a term. If they do not, you change at the renewal date. Your users, mail and files stay in the same tenant.' },
      { q: 'Does a partner get access to our data?', a: 'Only the access you approve. We ask for limited roles for a limited time, and you can remove them in your admin centre.' },
      { q: 'Which Microsoft 365 plan does a small business need?', a: 'Many offices mix plans: Business Basic for light users, Business Standard for people who need the desktop apps, and Business Premium where device and security controls matter. Our price guide compares them.' },
      { q: 'Do you work only in Bangalore?', a: 'No. We are based in Bengaluru and work with companies across India online.' },
    ],
    related: ['microsoft-licensing', 'microsoft-365-managed-services', 'office-365-migration'],
    guides: ['what-is-a-microsoft-csp-partner', 'microsoft-365-business-plans-price-india', 'microsoft-365-price-increase-2026'],
  },
];

const MICROSOFT_EARLIER = new Set(['microsoft-365-partner', 'office-365-migration', 'azure-consulting-services', 'sharepoint-development-services', 'power-bi-consulting-services']);
const full = (f: Focus): Focus => {
  const deep = f.deep ?? DEEP[f.slug];
  return { ...f, deep, answer: f.answer ?? deep?.answer ?? SHORT_ANSWERS[f.slug], faqs: [...f.faqs, ...(deep?.faqs ?? [])], guides: deep?.guides ?? f.guides, microsoft: f.microsoft ?? MICROSOFT_EARLIER.has(f.slug) };
};
export const FOCUS: Focus[] = [...[...EARLIER, AGENT_FOCUS, ...MARKET_FOCUS].map(full), ...MICROSOFT_FOCUS.map((f) => ({ ...f, microsoft: true }))];
export const getFocus = (slug: string) => FOCUS.find((f) => f.slug === slug);
export const focusFor = (service: string) => FOCUS.filter((f) => f.parent === service);
