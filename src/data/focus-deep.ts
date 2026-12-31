import type { Focus } from './focus';

/** What buyers ask after the first look: where it is used, what changes the price and how to choose a company. */
export type Deep = {
  answer?: string;
  uses: { title: string; body: string }[];
  /** What makes it cheaper or more expensive. */
  cost: [string, string, string][];
  choose: string[];
  faqs?: { q: string; a: string }[];
  guides?: string[];
};

export const DEEP: Record<string, Deep> = {
  'ai-chatbot-development': {
    answer: 'An AI chatbot development company builds a chatbot that understands normal language and answers from your own content. It can work on a website, WhatsApp or Microsoft Teams, check orders or bookings in your systems, and pass the conversation to a person. WhiteGuava builds these in Bengaluru for businesses across India.',
    uses: [
      { title: 'Online shops', body: 'Where is my order, can I return this, is it in stock? Answered from the order system.' },
      { title: 'Clinics and hospitals', body: 'Timings, departments and appointments. Medical advice stays with the doctor.' },
      { title: 'Real estate', body: 'Budget, area and visit time collected before your sales person calls.' },
      { title: 'Schools and colleges', body: 'Admission dates, fees and documents during the busy months.' },
      { title: 'Finance and insurance', body: 'Product questions and document lists, with account matters sent to staff.' },
      { title: 'HR and IT inside a company', body: 'Leave rules, password help and policies in Microsoft Teams.' },
    ],
    cost: [
      ['Source of answers', 'A few clean pages', 'Many old PDFs that disagree'],
      ['Channels', 'Website only', 'Website, WhatsApp and Teams'],
      ['Actions', 'Only answers questions', 'Checks orders, books and updates records'],
      ['Languages', 'English', 'Several Indian languages, tested with speakers'],
      ['Checking', 'Low-risk questions', 'Health, money or legal subjects'],
    ],
    choose: ['Can we test it with 50 of our own real questions before the full payment?', 'What does it say when it does not know?', 'How does a customer reach a person?', 'Where are the conversations stored, and is our data used to train AI?', 'What will it cost each month after launch?', 'Who owns the code, the prompts and the accounts?'],
    faqs: [
      { q: 'How long does it take to build an AI chatbot?', a: 'A chatbot that answers from clean, approved content can often be tried within a few weeks. Connections to order or booking systems, more languages and careful testing add time. We give dates after we see your content.' },
      { q: 'What is the difference between a rule-based and an AI chatbot?', a: 'A rule-based chatbot follows buttons and fixed paths. An AI chatbot understands free text and finds the answer in your content. Many good chatbots use both: buttons for common tasks and AI for the rest.' },
      { q: 'Do you build enterprise AI chatbots?', a: 'Yes. For larger companies we add single sign-on, different answers for different roles, a record of conversations and a data location you approve.' },
      { q: 'What is a RAG chatbot?', a: 'RAG means retrieval-augmented generation. The chatbot first finds the right part of your documents, then writes an answer from it. This lowers the risk of invented answers and lets us show the source.' },
      { q: 'Do you build chatbots for companies in Bangalore only?', a: 'No. We are in Bengaluru and work online with companies across India. We can meet in person in Bengaluru.' },
    ],
    guides: ['ai-chatbot-development-cost-india', 'whatsapp-automation-cost-india', 'what-are-ai-agents'],
  },
  'ai-development-services': {
    answer: 'An AI development company designs, builds and maintains software that uses AI, such as agents, document search, chatbots and forecasting. The useful part is rarely the AI model itself. It is connecting the model to your data, checking its answers and deciding where a person must approve.',
    uses: [
      { title: 'Accounts', body: 'Bills read, matched with purchase orders and prepared for approval.' },
      { title: 'Sales', body: 'Enquiries sorted, company details collected and first replies drafted.' },
      { title: 'Operations', body: 'Forecasts for stock, demand or late orders from your own history.' },
      { title: 'Legal and purchase', body: 'Contracts compared with your standard terms, with changes marked.' },
      { title: 'Customer service', body: 'Answers suggested to staff from manuals and earlier cases.' },
      { title: 'Management', body: 'Questions about company numbers asked in normal language.' },
    ],
    cost: [
      ['Data', 'Clean and in one place', 'Scattered, scanned or incomplete'],
      ['Systems to connect', 'One, with an API', 'Several older systems'],
      ['Accuracy needed', 'A person checks everything', 'It must work alone'],
      ['Where it runs', 'A cloud service', 'A private setup with strict rules'],
      ['Use', 'A few people', 'Many customers at the same time'],
    ],
    choose: ['Which part of our problem does not need AI?', 'How will you measure if the answers are right?', 'May we see a small version working on our own data first?', 'What happens when the AI model is changed or withdrawn?', 'What will each month cost at our volume?', 'Will we own the source code?'],
    faqs: [
      { q: 'What is generative AI development?', a: 'Building software that writes, summarises or answers by using large language models, such as those in Azure OpenAI or Amazon Bedrock. Most of the work is in your data, permissions and tests.' },
      { q: 'Do you train your own AI models?', a: 'Rarely. For language tasks, an existing model with your documents is usually cheaper and better. For forecasting we do train models on your history.' },
      { q: 'Can you improve an AI project that is stuck?', a: 'Often, yes. We look at the examples it gets wrong first. The cause is usually unclear data or a task that is too wide, not the model.' },
    ],
    guides: ['what-are-ai-agents', 'ai-agents-for-business', 'ai-chatbot-development-cost-india'],
  },
  'ai-consulting-services': {
    answer: 'AI consulting helps a company decide where AI is worth the money and where it is not. A good consultant ranks ideas by value, effort and risk, checks your data, tests the best idea on real examples and leaves you with a plan you can follow with any supplier.',
    uses: [
      { title: 'Owners with too many ideas', body: 'Twenty suggestions become one that is tested and three that wait.' },
      { title: 'Companies that bought Copilot', body: 'Find out who uses it, who does not and why.' },
      { title: 'Teams already using free AI tools', body: 'Set simple rules before private data is pasted somewhere.' },
      { title: 'Projects that stalled', body: 'An outside look at what is missing: data, owner or goal.' },
    ],
    cost: [
      ['Scope', 'One department', 'The whole company'],
      ['Data check', 'Two or three systems', 'Many systems and owners'],
      ['Proof', 'Paper plan only', 'A working test on your data'],
      ['Training', 'One short session', 'Several groups by job'],
    ],
    choose: ['Do you earn money from the tools you recommend?', 'Can you name a case where you would say no?', 'Will the plan work if we build it with somebody else?', 'Who will do the work, and may we speak to them now?', 'What do we have in our hands at the end?'],
    faqs: [
      { q: 'What do we receive at the end of AI consulting?', a: 'A ranked list of ideas, notes on data and risks, a test result where useful, and a short plan with costs and owners. It belongs to you.' },
      { q: 'Do you earn from the tools you suggest?', a: 'We sell Microsoft licences, including Copilot, so sometimes yes. We tell you when that is the case, and we compare other choices too.' },
    ],
    guides: ['ai-agents-for-business', 'microsoft-copilot-license-cost-india', 'what-does-an-ai-automation-agency-do'],
  },
  'ai-automation': {
    answer: 'An AI automation agency finds work that people repeat and builds a workflow that does it. AI reads messages and documents, ordinary rules handle the fixed steps, and a person approves anything important. The best first choice is a daily task with clear steps and a result that is easy to check.',
    uses: [
      { title: 'Accounts teams', body: 'Bills, payment reminders and matching entries.' },
      { title: 'Sales teams', body: 'Leads from the website, IndiaMART or email added to the CRM with an owner.' },
      { title: 'HR teams', body: 'Sorting applications, collecting documents and joining checklists.' },
      { title: 'Distributors and factories', body: 'Orders from WhatsApp or email entered into the system.' },
      { title: 'Management', body: 'Morning numbers sent before the first meeting.' },
      { title: 'Service companies', body: 'Requests sorted, assigned and followed until they are closed.' },
    ],
    cost: [
      ['Steps', 'Three or four', 'Many, with exceptions'],
      ['Systems', 'Modern, with an API', 'Old, with no safe access'],
      ['Input', 'The same form each time', 'Photos, scans and free text'],
      ['Approval', 'One person', 'Different people by amount or area'],
    ],
    choose: ['Which step would you not automate?', 'Who is told when it fails at night?', 'Can we switch it off and work by hand?', 'Do the tool accounts belong to us?', 'What does it cost each month to run?'],
    faqs: [
      { q: 'Is AI automation useful for a small business?', a: 'Yes, if one task takes several hours every week. Below that, a better form or a simple rule in the software you already have is often enough.' },
    ],
  },
  'whatsapp-ai': {
    answer: 'WhatsApp automation is software that sends, reads and answers WhatsApp messages for your business on the official WhatsApp Business Platform. It can take orders, book appointments, send reminders and answer common questions, and it passes the chat to a person when needed. Meta charges for messages, and the setup is separate.',
    uses: [
      { title: 'Distributors', body: 'Dealers send an order as a message. It arrives in your system for approval.' },
      { title: 'Clinics and salons', body: 'Bookings, changes and reminders that reduce missed visits.' },
      { title: 'Real estate', body: 'New enquiries answered at once, with budget and area collected.' },
      { title: 'Travel companies', body: 'Dates, documents and trip updates in one chat.' },
      { title: 'Shops', body: 'Order status, delivery updates and return requests.' },
      { title: 'Schools and training centres', body: 'Fee reminders, class changes and admission questions.' },
    ],
    cost: [
      ['Message type', 'Order updates and answers', 'Many marketing messages'],
      ['Conversation', 'Buttons and fixed answers', 'Free text understood by AI'],
      ['Connection', 'A sheet or a simple system', 'Billing, CRM and stock together'],
      ['Languages', 'One', 'Several, including mixed writing'],
    ],
    choose: ['Do you use the official WhatsApp Business Platform?', 'Is the number registered in our name?', 'What do you add on top of Meta’s charges?', 'Can we keep the chat history if we leave?', 'How does a customer reach a person?'],
    faqs: [
      { q: 'Do you build WhatsApp chatbots?', a: 'Yes. A WhatsApp chatbot is one part of WhatsApp automation. It answers customers, while the automation behind it reads and updates your order, booking or CRM system.' },
    ],
  },
  'custom-erp-development': {
    answer: 'Custom ERP development means building or changing one system for stock, buying, sales, production and accounts so that it follows your process. Most companies should start from an existing base and change only what makes them different. Building everything new costs more and takes longer.',
    uses: [
      { title: 'Manufacturers', body: 'Material, production steps, scrap and job work in one place.' },
      { title: 'Distributors', body: 'Many warehouses, dealer prices, batches and credit limits.' },
      { title: 'Project companies', body: 'Purchase, labour and billing tracked for each project.' },
      { title: 'Companies that outgrew Tally and Excel', body: 'Accounts stay correct while stock and orders finally match.' },
    ],
    cost: [
      ['Process', 'Close to the standard', 'Special rules in every department'],
      ['Data', 'Clean item and customer lists', 'Many copies and spellings'],
      ['Places', 'One office', 'Several warehouses or companies'],
      ['Connections', 'None at first', 'Machines, shops, banks and portals'],
    ],
    choose: ['Which of our requests would you refuse?', 'May we see our own data in a test system?', 'Who does the work after go-live?', 'Do we own the database and the source code?', 'What will updates cost each year?'],
    faqs: [{ q: 'What happens during ERP implementation?', a: 'We agree the process, set up the system, clean and move data, train each team and run a short period beside the old system. The ERP implementation ends when people can close a month in it.' }, { q: 'Is a custom ERP right for a small business?', a: 'Sometimes. If you have one location and simple stock, good accounting software may be enough. An ERP helps when stock, orders and accounts stop agreeing.' }],
  },
  'crm-development': {
    answer: 'Custom CRM development means setting up a customer system around the way your team sells: your stages, quotations, follow-ups and reports. Starting from an existing base such as Guava CRM is usually faster than building from nothing, and you can run it without a fee for each user.',
    uses: [
      { title: 'Business-to-business sales', body: 'Long deals with many contacts, visits and quotations.' },
      { title: 'Real estate', body: 'Enquiries, site visits, units and brokers.' },
      { title: 'Education', body: 'Applications followed from the first call to admission.' },
      { title: 'Dealers and distributors', body: 'Dealer accounts, targets and repeat orders.' },
    ],
    cost: [
      ['Sales stages', 'One simple path', 'Different paths by product or area'],
      ['Data', 'One clean sheet', 'Old CRM plus many sheets'],
      ['Connections', 'Email', 'WhatsApp, calls, accounts and website'],
      ['Portals', 'Staff only', 'Customers or dealers sign in too'],
    ],
    choose: ['Can a sales person add a lead in under one minute?', 'How do we get our data out?', 'What is charged for each new user?', 'Can we change a field without calling you?', 'Who trains new people?'],
    faqs: [{ q: 'When is a ready-made CRM better?', a: 'When you have a small team and a normal sales process. A subscription is then often cheaper. Our software cost calculator shows where the difference turns.' }],
  },
  'power-bi-consulting-services': {
    uses: [
      { title: 'Sales', body: 'Targets, areas and products compared each morning.' },
      { title: 'Finance', body: 'Cash, dues and profit without copying from Tally.' },
      { title: 'Factories', body: 'Output, rejects and stopped machines by shift.' },
      { title: 'Retail', body: 'Stock and sales for every shop on one page.' },
    ],
    cost: [
      ['Sources', 'One or two clean files', 'ERP, CRM and many sheets'],
      ['Rules', 'Everyone agrees on the numbers', 'Each team counts differently'],
      ['Access', 'All see the same page', 'Each manager sees only their area'],
      ['Refresh', 'Once a day', 'Near real time'],
    ],
    choose: ['Will you agree on the meaning of each number first?', 'Who can change a report after you leave?', 'Which licences do viewers need?', 'How do you check that totals match our books?'],
  },
  'data-engineering-services': {
    answer: 'Data engineering brings data from different systems into one reliable place, cleans it and keeps it up to date. Reports, forecasting and AI depend on it. If two reports show different sales for the same day, this is usually the work that is missing.',
    uses: [
      { title: 'One version of sales', body: 'Shops, website and marketplaces counted in the same way.' },
      { title: 'Ready for AI', body: 'Clean history before anyone builds a forecast.' },
      { title: 'Faster month end', body: 'Data arrives by itself, so people check it and do not collect it.' },
      { title: 'Old systems', body: 'History kept and searchable after a system is closed.' },
    ],
    cost: [
      ['Number of sources', 'Two or three', 'Ten or more'],
      ['Quality', 'Stable and complete', 'Missing or changing fields'],
      ['Speed', 'Overnight', 'Every few minutes'],
      ['Amount', 'A few GB', 'Many TB'],
    ],
    choose: ['How will we know when a load fails?', 'Can our team run it without you?', 'What is the monthly cloud cost?', 'How is personal data protected?'],
  },
  'azure-consulting-services': {
    uses: [
      { title: 'First move to the cloud', body: 'A safe base before the first server goes in.' },
      { title: 'Office servers near the end of life', body: 'Compare new hardware with Azure over three years.' },
      { title: 'A bill that grows', body: 'Find what runs without a reason.' },
      { title: 'AI on Azure', body: 'Private use of Azure OpenAI with your own data.' },
    ],
    cost: [
      ['Systems', 'A few standard servers', 'Many connected applications'],
      ['Network', 'Internet access only', 'Private links to several offices'],
      ['Rules', 'Normal business data', 'Audits and strict data rules'],
      ['Downtime', 'A weekend is fine', 'Almost none allowed'],
    ],
    choose: ['Will the subscription be in our name?', 'What will it cost each month, with backup?', 'How do we go back if it fails?', 'Who may change production, and how is it recorded?'],
  },
  'aws-consulting-services': {
    uses: [
      { title: 'Software companies', body: 'Accounts, security and releases set up to grow.' },
      { title: 'Websites with peaks', body: 'Capacity that rises for a sale and falls after it.' },
      { title: 'Backup away from the office', body: 'Copies stored under separate access.' },
      { title: 'Inherited accounts', body: 'Find out what runs, who has keys and what can go.' },
    ],
    cost: [
      ['Accounts', 'One, well ordered', 'Many, with unknown owners'],
      ['Design', 'Simple servers', 'Containers and many services'],
      ['Traffic', 'Steady', 'Sudden peaks'],
      ['Support', 'Working hours', 'Longer hours agreed'],
    ],
    choose: ['Who holds the root account? It should be you.', 'Is everything written as code?', 'Which costs grow with use?', 'What is the recovery time if one zone fails?'],
  },
  'devops-consulting-services': {
    uses: [
      { title: 'Releases at midnight', body: 'Make them small, tested and possible during the day.' },
      { title: '“It works on my computer”', body: 'The same environment for everyone.' },
      { title: 'One person knows everything', body: 'Knowledge moves from a head into code and notes.' },
      { title: 'Growing teams', body: 'New developers release safely in their first week.' },
    ],
    cost: [
      ['Applications', 'One or two', 'Many, in different languages'],
      ['Tests', 'Already there', 'None yet'],
      ['Environment', 'One cloud', 'Cloud and office together'],
      ['Approval', 'Simple', 'Audits and separate roles'],
    ],
    choose: ['Will our own team be able to run it?', 'How do we undo a bad release?', 'Where are passwords and keys kept?', 'What do you measure before and after?'],
  },
  'cloud-migration-services': {
    uses: [
      { title: 'A server room that must close', body: 'Move before the lease, warranty or cooling ends.' },
      { title: 'One old office server', body: 'Files and accounts protected before it fails.' },
      { title: 'A move between clouds', body: 'When price, skills or location change.' },
      { title: 'New offices', body: 'Everyone reaches the same systems safely.' },
    ],
    cost: [
      ['Servers', 'A few, well known', 'Many, with unknown connections'],
      ['Applications', 'Can move as they are', 'Must be changed first'],
      ['Data', 'Can be copied in a night', 'Needs weeks of copying in the background'],
      ['Stop time', 'A weekend', 'Minutes'],
    ],
    choose: ['Which systems should not move?', 'Have you tested the way back?', 'What is the monthly cost after the move?', 'When can we switch off the old servers?'],
  },
  'office-365-migration': {
    uses: [
      { title: 'From Google Workspace', body: 'Mail, calendars, contacts and Drive files.' },
      { title: 'From Zoho Mail or cPanel', body: 'Mailboxes and addresses moved with the domain.' },
      { title: 'From an old Exchange server', body: 'Mail moved in groups while people keep working.' },
      { title: 'Two companies becoming one', body: 'Two tenants joined, with both addresses working.' },
    ],
    cost: [
      ['Mailboxes', 'Ten small ones', 'Hundreds, or very large ones'],
      ['Files', 'Mail only', 'Shared drives with old permissions'],
      ['Source', 'A common system', 'An old server with special rules'],
      ['Help', 'Written guide', 'Support at every desk'],
    ],
    choose: ['What will not be moved?', 'Who controls the domain settings?', 'What happens to mail that arrives during the switch?', 'Who helps people on the first morning?'],
  },
  'sharepoint-development-services': {
    uses: [
      { title: 'Intranet', body: 'News, policies and people in one place.' },
      { title: 'Quality documents', body: 'Approved versions only, with a history for audits.' },
      { title: 'Project files', body: 'The same folder structure for every project.' },
      { title: 'Requests and approvals', body: 'Leave, purchase and travel without email chains.' },
    ],
    cost: [
      ['Design', 'Standard pages', 'Special design and parts'],
      ['Files', 'New start', 'Many years of old folders'],
      ['Approvals', 'One step', 'Rules by amount and department'],
      ['Permissions', 'By team', 'By person and document'],
    ],
    choose: ['What can we change ourselves later?', 'Does it need extra licences?', 'Who will own each site?', 'How do people find a document in ten seconds?'],
  },
};

/** People search for AI agents separately from chatbots, so it has its own page. */
export const AGENT_FOCUS: Focus = {
  slug: 'ai-agent-development', parent: 'data-ai', name: 'AI agent development', shape: 'dna', word: 'agent',
  title: 'AI agent development company in India, with limits built in.', accent: 'with limits built in.',
  metaTitle: 'AI Agent Development Company in India | WhiteGuava',
  metaDescription: 'AI agent development company in Bangalore, India. Custom AI agents that read, check and act in your systems, with approvals, logs and clear limits.',
  lead: 'Agents that do a real job in your systems, stop when they are unsure, and leave a record of everything they did.',
  answer: 'An AI agent is software that is given a goal, uses tools and takes several steps to reach it, such as reading a bill, checking the order and preparing the payment. An AI agent development company builds the agent, connects it safely to your systems, sets its limits and tests it on real cases before anyone depends on it.',
  covers: [
    { title: 'Custom AI agents', body: 'One agent for one job, written around your steps and your systems.' },
    { title: 'Connections', body: 'Access to CRM, ERP, email or databases, with only the rights it needs.' },
    { title: 'Limits and approvals', body: 'Money, customer promises and deletions wait for a person.' },
    { title: 'Tests on real cases', body: 'We run old cases again and count how often the agent is right.' },
    { title: 'Care after launch', body: 'Logs, costs and mistakes reviewed each month. Tests are repeated before every change.' },
  ],
  table: {
    title: 'Chatbot, automation or AI agent?',
    head: ['', 'Chatbot', 'Automation', 'AI agent'],
    rows: [
      ['Main work', 'Answers questions', 'Follows fixed steps', 'Chooses the steps to reach a goal'],
      ['Best for', 'Customer and staff questions', 'The same task every time', 'Tasks that differ a little each time'],
      ['Main risk', 'A wrong answer', 'Stops when something changes', 'A wrong action'],
      ['Needs', 'Good content', 'Clear rules', 'Limits, logs and approval'],
    ],
  },
  advice: {
    title: 'Do you really need an agent?',
    body: ['Often not. If the steps never change, automation is cheaper and easier to trust.', 'An agent earns its place when a person now reads, thinks a little and then clicks through several systems. Start where a mistake can be seen and undone.'],
    points: ['Fixed steps: use automation', 'Only questions: use a chatbot', 'Reading, judging and acting: consider an agent', 'Large money or safety: keep a person in charge'],
  },
  steps: [
    { title: 'Choose one job', body: 'We sit with the person who does it and write down every step.' },
    { title: 'Build with old cases', body: 'The agent works on past examples where we know the right answer.' },
    { title: 'Run beside a person', body: 'It suggests and a person decides. We count the differences.' },
    { title: 'Give it more freedom', body: 'Only for the steps where it has proved itself.' },
  ],
  faqs: [
    { q: 'What is agentic AI?', a: 'AI that works towards a goal in several steps and uses tools on the way, instead of giving one answer. An AI agent is one such worker. Agentic AI is the general name for this way of building.' },
    { q: 'Are AI agents useful for small and medium businesses?', a: 'Yes, when one repeated job takes hours each week. Begin with an agent that prepares the work and lets a person approve it. If the job takes minutes, leave it as it is.' },
    { q: 'How do I choose an AI agent development company?', a: 'Ask to see the agent work on your own old cases, ask what it may not do and ask how you can stop it. The six questions on this page are a good start.' },
    { q: 'What does an AI agent development company do?', a: 'It chooses a suitable job, builds the agent, connects it to your systems, sets limits, tests it on real cases and looks after it once it is in use.' },
    { q: 'How much does an AI agent cost in India?', a: 'It depends on the number of systems, the actions it may take and how much testing is needed. An agent that only suggests costs less than one that acts alone. We price one job first.' },
    { q: 'Which tools do you use to build AI agents?', a: 'Usually Azure OpenAI, Azure AI Foundry, Copilot Studio or Amazon Bedrock, with ordinary code around them. The choice depends on where your data is and who will look after it.' },
    { q: 'Can an AI agent work with our CRM or ERP?', a: 'Yes, if the system has an API or another safe way in. The agent gets its own account with limited rights, so its actions can be seen and stopped.' },
    { q: 'Is an AI agent safe?', a: 'It is as safe as its limits. We give it few rights, ask for approval before costly actions, keep a log and include a way to stop it.' },
    { q: 'Do you have ready-made agents?', a: 'Our AI Agent Studio has starting points for customer service, contracts, hiring, invoices, compliance and data questions. Each one is adapted and tested before use.' },
  ],
  related: ['ai-chatbot-development', 'ai-automation', 'ai-development-services'],
  guides: ['what-are-ai-agents', 'ai-agents-for-business', 'what-is-copilot-studio'],
};
DEEP['ai-agent-development'] = {
  uses: [
    { title: 'Bills and payments', body: 'Reads the bill, compares it with the order and prepares the entry.' },
    { title: 'Sales research', body: 'Collects public facts about a company and drafts a first message.' },
    { title: 'Customer requests', body: 'Finds the order, checks the policy and suggests a solution.' },
    { title: 'Hiring', body: 'Compares applications with the job and lists open questions. People decide.' },
    { title: 'Purchase', body: 'Collects offers, puts them in one table and points out differences.' },
    { title: 'Reports', body: 'Finds the reason behind a changed number and shows where it looked.' },
  ],
  cost: [
    ['Rights', 'Reads and suggests', 'Changes records or sends messages'],
    ['Systems', 'One', 'Four or five'],
    ['Cases', 'Mostly similar', 'Many exceptions'],
    ['Record keeping', 'Simple log', 'Full audit trail'],
  ],
  choose: ['What is the agent not allowed to do?', 'How do we stop it at once?', 'On how many of our real cases was it tested?', 'What does one completed task cost?', 'Who looks at the mistakes each month?'],
};
