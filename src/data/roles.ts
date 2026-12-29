import type { ShapeName } from '@/components/thread/cue';

export type Role = {
  slug: string;
  title: string;
  /** Last words of the title, shown in red. */
  accent: string;
  team: string;
  /** The names Google uses for job types. */
  type: 'INTERN' | 'FULL_TIME';
  typeLabel: string;
  pay: string;
  /** How many people we are hiring. Left out when we have not said. */
  seats?: number;
  /** Date the role went up, when it is later than ROLES_POSTED. */
  posted?: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  shape: ShapeName;
  word: string;
  intro: string;
  work: string[];
  need: string[];
  plus: string[];
  tools: { group: string; items: string[] }[];
  start: { when: string; what: string }[];
  /** Asked on the application, so the first conversation starts further along. */
  ask: { q: string; hint: string }[];
};

export const ROLES_POSTED = '2026-12-25';
/** The same terms for every internship. Change them here and every page follows. */
export const INTERN_PAY = 'Unpaid for 3 months, then paid on performance';
/** Jobs have no published salary yet. Put the figure here, or on one role, once it is agreed. */
export const JOB_PAY = 'Discussed with you before any offer';
export const INTERN_PATH = [
  { when: 'Months 1 to 3', title: 'Learn', what: 'You learn by working on real things with our team. These three months are unpaid.' },
  { when: 'Months 4 to 6', title: 'Earn', what: 'Pay starts, and the amount depends on how you perform. We agree it with you before month four begins.' },
  { when: 'After 6 months', title: 'Join', what: 'Interns who do well can receive a pre-placement offer (PPO) for a job with us. It is earned, not automatic.' },
];
export const ROLE_PLACE = 'Bengaluru, India';

export const ROLES: Role[] = [
  {
    slug: 'founding-engineer', title: 'Founding Engineer', accent: 'Engineer', team: 'Technology', type: 'FULL_TIME', typeLabel: 'Full-time job', pay: JOB_PAY, seats: 1, posted: '2026-12-29',
    short: 'Shape the product and its architecture from day one.',
    metaTitle: 'Founding Engineer Job in Bengaluru | WhiteGuava',
    metaDescription: 'Founding engineer job at WhiteGuava in Bengaluru. Shape the product and its architecture from day one. One seat, freshers welcome. Apply online.',
    shape: 'steps', word: 'begin',
    intro: 'Early choices stay in a product for years. You will help make them: what we build first, how the parts fit together, and what we leave out. You will write a lot of the code yourself and live with the results.',
    work: [
      'Work with the founders to decide what to build next and what can wait.',
      'Design the architecture: data, APIs, sign-in, hosting and how the parts talk to each other.',
      'Write production code across the front end, the back end and the AI features.',
      'Set up the basics everyone relies on: code review, tests, releases, logs and backups.',
      'Join client conversations, so what we build matches how people work.',
      'Write down why we chose something, so the next engineer can follow it.',
    ],
    need: [
      'Something real you have built and can explain from the database to the screen. College and personal projects count.',
      'Strong basics in one language such as TypeScript or Python, and in SQL.',
      'Clear thinking about trade-offs: what is simple now, and what will hurt later.',
      'Comfort with open questions and plans that change.',
      'The habit of finishing: tested, released and looked after.',
    ],
    plus: ['A product of your own that people have used', 'Azure or AWS', 'Apps or agents that use AI models', 'Open-source work', 'Experience in a very small team'],
    tools: [
      { group: 'Front end', items: ['React', 'Next.js', 'TypeScript'] },
      { group: 'Back end', items: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs'] },
      { group: 'AI', items: ['Azure OpenAI', 'Azure AI Foundry', 'Vector search'] },
      { group: 'Delivery', items: ['GitHub', 'GitHub Copilot', 'Docker', 'Azure'] },
    ],
    start: [
      { when: 'First month', what: 'Learn the product and the code, release your first changes and tell us what you would do differently.' },
      { when: 'Second month', what: 'Take charge of one core part of the product, from its design to its releases.' },
      { when: 'Third month', what: 'Agree the technical plan for the next stage with the founders, and start building it.' },
    ],
    ask: [
      { q: 'What have you built from nothing?', hint: 'What it does, who used it, and a link if there is one' },
      { q: 'Which technical decision in it would you change today?', hint: 'What you chose, and what you know now' },
    ],
  },
  {
    slug: 'full-stack-developer', title: 'Full-Stack Developer', accent: 'Developer', team: 'Technology', type: 'FULL_TIME', typeLabel: 'Full-time job', pay: JOB_PAY, seats: 5, posted: '2026-12-29',
    short: 'Build web apps end to end, front to back.',
    metaTitle: 'Full-Stack Developer Jobs in Bengaluru | WhiteGuava',
    metaDescription: 'Full-stack developer jobs in Bengaluru with React, Next.js and Node.js. Build web apps end to end. Five seats, freshers welcome. Apply online.',
    shape: 'gears', word: 'ship',
    intro: 'You will take features the whole way: the table in the database, the API, the screen, and the release. You own what you ship, so you also hear from the people who use it and make it better.',
    work: [
      'Build web apps and dashboards with React, Next.js and TypeScript.',
      'Design the APIs and databases behind them.',
      'Connect apps to Microsoft 365, payment, messaging and AI services.',
      'Write tests, review code and release in small, safe steps.',
      'Find and fix problems in live apps, then stop them from coming back.',
      'Keep every page fast and easy to use, on a low-cost phone as well as a laptop.',
    ],
    need: [
      'Good JavaScript or TypeScript, and at least one app built in React.',
      'Backend practice with Node.js or Python.',
      'SQL: you can design a few tables and query them.',
      'Everyday Git, and clear written communication.',
      'Projects you can show and explain. Freshers are welcome.',
    ],
    plus: ['Next.js in a live project', 'Azure, AWS or Vercel', 'Automated tests with Playwright or similar', 'Sign-in and permissions', 'Apps that use AI models'],
    tools: [
      { group: 'Front end', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Back end', items: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs'] },
      { group: 'Cloud', items: ['Azure', 'AWS', 'Vercel', 'Docker'] },
      { group: 'Everyday', items: ['GitHub', 'GitHub Copilot', 'Figma', 'Playwright'] },
    ],
    start: [
      { when: 'First month', what: 'Get to know the codebase and release fixes and small features.' },
      { when: 'Second month', what: 'Build a full feature yourself: database, API and screen.' },
      { when: 'Third month', what: 'Look after one part of an app, including its releases and its bugs.' },
    ],
    ask: [
      { q: 'Which app have you built from front to back?', hint: 'Your part in it, and a link if people can open it' },
      { q: 'How did you design its database or API?', hint: 'A few lines on what you chose and why' },
    ],
  },
  {
    slug: 'business-development-gtm', title: 'Business Development & GTM', accent: '& GTM', team: 'Sales', type: 'FULL_TIME', typeLabel: 'Full-time job', pay: JOB_PAY, seats: 3, posted: '2026-12-29',
    short: 'Find customers and take our products to market.',
    metaTitle: 'Business Development & GTM Jobs, Bengaluru | WhiteGuava',
    metaDescription: 'Business development and go-to-market (GTM) jobs in Bengaluru. Find customers and take our products to market. Three seats, freshers welcome.',
    shape: 'coins', word: 'reach',
    intro: 'GTM means go-to-market: deciding who a product is for, how to reach them and what to say. You will do that and the selling too, so what you hear from customers on Monday can change the pitch by Tuesday.',
    work: [
      'Decide with us which kinds of company each product should go to first.',
      'Find the right people in those companies and start conversations by phone, email, LinkedIn and in person.',
      'Run first meetings and demos, and learn what the customer needs.',
      'Prepare proposals with our engineers and follow each one through to a clear yes or no.',
      'Try different messages and channels, and keep the ones that bring replies.',
      'Bring customer feedback to the product team, and keep the CRM up to date.',
    ],
    need: [
      'Clear, confident spoken and written English. Kannada, Hindi or another Indian language helps a lot.',
      'Comfort with calling and meeting people you do not know.',
      'Honesty about what a product can and cannot do.',
      'Organised follow-up and simple, accurate notes.',
      'Interest in software and AI. Freshers are welcome, and we will teach you the products.',
    ],
    plus: ['Any sales, fundraising or event experience', 'Your own network in Bengaluru or a target industry', 'A product, page or event you have helped launch', 'Knowledge of Microsoft 365 or Azure'],
    tools: [
      { group: 'Finding people', items: ['LinkedIn', 'Google Search', 'Trade directories'] },
      { group: 'Keeping track', items: ['CRM', 'Excel', 'Outlook'] },
      { group: 'Meeting and pitching', items: ['Microsoft Teams', 'PowerPoint', 'Canva'] },
      { group: 'Working faster', items: ['Microsoft Copilot', 'ChatGPT'] },
    ],
    start: [
      { when: 'First month', what: 'Learn the products, join client calls and choose your first group of companies.' },
      { when: 'Second month', what: 'Run your own outreach and first meetings, and see which message works.' },
      { when: 'Third month', what: 'Manage your own list of deals, and share a simple plan for reaching more companies like them.' },
    ],
    ask: [
      { q: 'Tell us about a time you persuaded someone.', hint: 'A sale, a sponsor, a team, or anyone who first said no' },
      { q: 'How would you find our next ten customers?', hint: 'Who they are, and how you would reach them' },
    ],
  },
  {
    slug: 'operations-executive', title: 'Operations Executive', accent: 'Executive', team: 'Operations', type: 'FULL_TIME', typeLabel: 'Full-time job', pay: JOB_PAY, seats: 1, posted: '2026-12-29',
    short: 'Keep people, projects and processes on track.',
    metaTitle: 'Operations Executive Job in Bengaluru | WhiteGuava',
    metaDescription: 'Operations executive job at WhiteGuava in Bengaluru. Keep people, projects and processes on track. One seat, freshers welcome. Apply online.',
    shape: 'infinity', word: 'order',
    intro: 'Good work gets lost when nobody knows who is doing what by when. You will be the person who knows. You keep projects moving, paperwork in order and the team free to do its job.',
    work: [
      'Track project tasks and dates, and chase what is late before it becomes a problem.',
      'Plan meetings, take notes and make sure each action has an owner.',
      'Help with hiring: applications, interview times and joining papers.',
      'Keep documents, invoices, vendor details and records complete and easy to find.',
      'Write simple checklists for work we repeat, and improve them as we learn.',
      'Answer everyday questions from clients and the team, or pass them to the right person.',
    ],
    need: [
      'Organised by habit, with an eye for small mistakes.',
      'Clear, polite spoken and written English.',
      'Comfort with Excel or Google Sheets.',
      'Care with private information about people and money.',
      'The confidence to remind anyone, founders included. Freshers are welcome.',
    ],
    plus: ['Organising a college event, club or team', 'Basics of accounts, GST or HR paperwork', 'A project tool such as Planner, Trello or Jira', 'Kannada, Hindi or another Indian language'],
    tools: [
      { group: 'Planning', items: ['Microsoft Planner', 'Outlook', 'Microsoft Teams'] },
      { group: 'Records', items: ['Excel', 'Word', 'SharePoint'] },
      { group: 'Working faster', items: ['Microsoft Copilot', 'ChatGPT'] },
    ],
    start: [
      { when: 'First month', what: 'Learn how we work, and take over meeting notes, calendars and task lists.' },
      { when: 'Second month', what: 'Run the weekly project check, and put our documents in order.' },
      { when: 'Third month', what: 'Look after everyday operations, and fix one process that slows us down.' },
    ],
    ask: [
      { q: 'Tell us about something messy you put in order.', hint: 'An event, a project, a shared folder, anything' },
      { q: 'How do you keep track of many tasks at once?', hint: 'The method you really use' },
    ],
  },
  {
    slug: 'ai-engineer-intern', title: 'AI Engineer Intern', accent: 'Intern', team: 'Technology', type: 'INTERN', typeLabel: 'Internship, 6 months', pay: INTERN_PAY,
    short: 'Learn to build AI agents that read documents, answer questions and get real work done for businesses.',
    metaTitle: 'AI Engineer Internship in Bengaluru | WhiteGuava',
    metaDescription: 'AI engineer internship in Bengaluru. Build AI agents and LLM apps in Python. Unpaid for 3 months, then paid on performance, PPO possible after 6.',
    shape: 'mind', word: 'think',
    intro: 'Plenty of AI demos look clever and then fail on a real invoice. You will learn the part after the demo: agents and assistants that work on messy company data, show where an answer came from, and ask a person when they are not sure.',
    work: [
      'Help design and build AI agents for jobs such as reading invoices, answering customers and searching contracts.',
      'Build search over company documents, so answers come from the right page and show their source.',
      'Write tests that measure how often an agent is right, and use them before every release.',
      'Connect models to business systems through APIs, with permissions, logs and human approval.',
      'Keep each answer fast and affordable by choosing the right model for the job.',
      'Learn to explain to clients in plain words what the AI can do and what it cannot.',
    ],
    need: [
      'Good basic Python, and a wish to write code other people can read.',
      'Something you have built yourself, even a small college project.',
      'A basic idea of how language models and prompts work.',
      'Some practice with APIs, SQL or Git.',
      'The habit of checking results instead of trusting them.',
    ],
    plus: ['Azure AI Foundry, Azure OpenAI or Amazon Bedrock', 'Machine learning basics: training, evaluation and forecasting', 'Work with Indian languages or speech', 'Docker and cloud deployment'],
    tools: [
      { group: 'Language', items: ['Python', 'TypeScript', 'SQL'] },
      { group: 'AI', items: ['Azure OpenAI', 'Azure AI Foundry', 'Amazon Bedrock', 'LangGraph', 'Vector search'] },
      { group: 'Data', items: ['Microsoft Fabric', 'Databricks', 'PostgreSQL'] },
      { group: 'Delivery', items: ['GitHub', 'GitHub Copilot', 'Docker', 'Azure'] },
    ],
    start: [
      { when: 'First month', what: 'Learn our agents, fix something real and add a test that would have caught it.' },
      { when: 'Second month', what: 'Own one agent skill from idea to release, including how we measure it.' },
      { when: 'Third month', what: 'Build a working agent with our help, and show it to the people who will use it.' },
    ],
    ask: [
      { q: 'What is the best thing you have built with AI?', hint: 'What it does, what broke, and how you fixed it' },
      { q: 'How did you know its answers were right?', hint: 'A few lines are enough' },
    ],
  },
  {
    slug: 'full-stack-developer-intern', title: 'Full Stack Developer Intern', accent: 'Intern', team: 'Technology', type: 'INTERN', typeLabel: 'Internship, 6 months', pay: INTERN_PAY,
    short: 'Learn to build the web apps, dashboards and APIs that people open every working day.',
    metaTitle: 'Full Stack Developer Internship, Bengaluru | WhiteGuava',
    metaDescription: 'Full stack internship in Bengaluru with React, Next.js and Node.js. Unpaid for 3 months, then paid on performance, PPO possible after 6.',
    shape: 'crate', word: 'build',
    intro: 'You will learn to build products from the database to the last pixel. If this website made you want to look at how it works, you will feel at home: we care about speed, small details and software that makes sense the first time someone opens it.',
    work: [
      'Build web apps and internal tools with React, Next.js and TypeScript.',
      'Design APIs and databases that stay simple as they grow.',
      'Connect apps to Microsoft 365, payment, messaging and AI services.',
      'Make pages fast, accessible and pleasant on a low-cost phone as well as a new laptop.',
      'Ship through code review, automated tests and safe releases.',
      'Talk with the people who use your work, and improve it from what you hear.',
    ],
    need: [
      'Good basics in JavaScript, and something built in React.',
      'Some practice with a backend such as Node.js or Python.',
      'Basic SQL.',
      'Basic Git and clear written communication.',
      'An eye for design, and the patience to get the details right.',
    ],
    plus: ['A Next.js project of your own', 'Azure, AWS or Vercel', 'Animation or WebGL', 'Sign-in with Microsoft Entra ID', 'Apps that use AI models'],
    tools: [
      { group: 'Front end', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Back end', items: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs'] },
      { group: 'Cloud', items: ['Azure', 'AWS', 'Vercel', 'Docker'] },
      { group: 'Everyday', items: ['GitHub', 'GitHub Copilot', 'Figma', 'Playwright'] },
    ],
    start: [
      { when: 'First month', what: 'Ship small improvements to a live product and get to know our codebase.' },
      { when: 'Second month', what: 'Own a feature from sketch to release, database included.' },
      { when: 'Third month', what: 'Build a small app from start to finish, with help close by when you want it.' },
    ],
    ask: [
      { q: 'Which project are you proudest of?', hint: 'Add a link if people can open it' },
      { q: 'What was the hardest bug you solved in it?', hint: 'What caused it, and how you found it' },
    ],
  },
  {
    slug: 'business-development-sales-intern', title: 'Business Development and Sales Intern', accent: 'Intern', team: 'Sales', type: 'INTERN', typeLabel: 'Internship, 6 months', pay: INTERN_PAY,
    short: 'Learn to find companies with a problem we can solve, and guide them from first hello to signed project.',
    metaTitle: 'Business Development Internship, Bengaluru | WhiteGuava',
    metaDescription: 'Sales and business development internship in Bengaluru. Unpaid for 3 months, then paid on performance, PPO possible after 6.',
    shape: 'bow', word: 'meet',
    intro: 'You will learn honest sales. Listen first, understand what is costing a company time or money, and bring in our engineers when we can help. When we are not the right fit, we say so. People remember that, and they come back.',
    work: [
      'Research companies in manufacturing, retail, healthcare and finance, and find the right person to speak to.',
      'Start conversations by phone, email, LinkedIn and in person.',
      'Join first meetings, ask good questions and write down what the client needs.',
      'Help prepare proposals and demos together with our engineers.',
      'Follow up on website enquiries and keep every deal up to date in the CRM.',
      'Stay in touch after the project starts, so one good job leads to the next.',
    ],
    need: [
      'Clear, confident spoken and written English. Kannada, Hindi or another Indian language helps a lot.',
      'Curiosity about how businesses run, and the patience to listen.',
      'Comfort with calling people you have not met.',
      'Organised follow-up: you do what you said, on the day you said.',
      'Willingness to learn what cloud, Microsoft 365 and AI can do for a business.',
    ],
    plus: ['Any sales, fundraising or event experience', 'Your own network in Bengaluru or a target industry', 'Knowledge of Microsoft 365 or Azure', 'Experience with tenders or company procurement'],
    tools: [
      { group: 'Finding people', items: ['LinkedIn', 'Google Search', 'Trade directories'] },
      { group: 'Keeping track', items: ['CRM', 'Excel', 'Outlook'] },
      { group: 'Meeting and pitching', items: ['Microsoft Teams', 'PowerPoint', 'Canva'] },
      { group: 'Working faster', items: ['Microsoft Copilot', 'ChatGPT'] },
    ],
    start: [
      { when: 'First month', what: 'Learn our services, join client calls and build your first list of companies.' },
      { when: 'Second month', what: 'Start your own conversations and lead part of a first meeting.' },
      { when: 'Third month', what: 'Look after your own list of prospects and help take one through to a proposal.' },
    ],
    ask: [
      { q: 'Tell us about a time you won someone over.', hint: 'A sale, a client, or anyone who first said no' },
      { q: 'Which kind of company would you call first for us?', hint: 'And why them' },
    ],
  },
  {
    slug: 'digital-marketing-intern', title: 'Digital Marketing Intern', accent: 'Intern', team: 'Marketing', type: 'INTERN', typeLabel: 'Internship, 6 months', pay: INTERN_PAY, seats: 3,
    short: 'Run content, social media and campaigns, and learn from real numbers.',
    metaTitle: 'Digital Marketing Internship in Bengaluru | WhiteGuava',
    metaDescription: 'Digital marketing internship in Bengaluru: SEO, social and content. Unpaid for 3 months, then paid on performance, PPO possible after 6.',
    shape: 'bubble', word: 'share',
    intro: 'This is an internship for someone who wants to learn by doing. You will work on our real website and social pages, try your own ideas and see in the numbers what worked.',
    work: [
      'Plan and write posts for LinkedIn, Instagram, X and Facebook.',
      'Learn SEO: find what people search for, then help write guides that answer it.',
      'Make simple graphics and short videos.',
      'Tell people about our free tools and find websites that may want to link to them.',
      'Read Search Console and analytics each week and share what you learned.',
      'Look at what other companies do well and suggest things to try.',
    ],
    need: [
      'Clear, friendly written English.',
      'Real interest in marketing, shown by anything you have done: a page, a blog, a college event.',
      'Curiosity, and the courage to share ideas.',
      'Your own laptop, and time you can commit for six months.',
    ],
    plus: ['Canva or Figma', 'Video editing on your phone or laptop', 'A page or channel you have grown yourself', 'Kannada, Hindi or another Indian language'],
    tools: [
      { group: 'Search', items: ['Google Search Console', 'Google Analytics', 'Keyword research'] },
      { group: 'Social', items: ['LinkedIn', 'Instagram', 'X', 'Meta Business Suite'] },
      { group: 'Making things', items: ['Canva', 'Figma', 'CapCut'] },
      { group: 'Writing', items: ['Microsoft Word', 'Microsoft Copilot', 'ChatGPT'] },
    ],
    start: [
      { when: 'Month one', what: 'Learn the basics of SEO and social media, and publish your first posts.' },
      { when: 'Month two', what: 'Run a small campaign of your own and help write a guide.' },
      { when: 'Month three', what: 'Improve what worked, then present your results to the team.' },
    ],
    ask: [
      { q: 'Which post, page or advert do you wish you had made?', hint: 'And what makes it good' },
      { q: 'What would you post first for WhiteGuava?', hint: 'One idea is enough' },
    ],
  },
];

export const isIntern = (r: Role) => r.type === 'INTERN';
export const JOBS = ROLES.filter((r) => !isIntern(r));
export const INTERNSHIPS = ROLES.filter(isIntern);
export const seatsLabel = (n: number) => `${n} ${n === 1 ? 'seat' : 'seats'}`;

export const getRole = (slug: string) => ROLES.find((r) => r.slug === slug);
