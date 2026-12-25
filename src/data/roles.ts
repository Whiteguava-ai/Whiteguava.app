import type { ShapeName } from '@/components/thread/cue';

export type Role = {
  slug: string;
  title: string;
  /** Last words of the title, shown in red. */
  accent: string;
  team: string;
  type: 'INTERN';
  typeLabel: string;
  pay: string;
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
export const INTERN_PATH = [
  { when: 'Months 1 to 3', title: 'Learn', what: 'You learn by working on real things with our team. These three months are unpaid.' },
  { when: 'Months 4 to 6', title: 'Earn', what: 'Pay starts, and the amount depends on how you perform. We agree it with you before month four begins.' },
  { when: 'After 6 months', title: 'Join', what: 'Interns who do well can receive a pre-placement offer (PPO) for a job with us. It is earned, not automatic.' },
];
export const ROLE_PLACE = 'Bengaluru, India';

export const ROLES: Role[] = [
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
    slug: 'digital-marketing-intern', title: 'Digital Marketing Intern', accent: 'Intern', team: 'Marketing', type: 'INTERN', typeLabel: 'Internship, 6 months', pay: INTERN_PAY,
    short: 'Hands-on marketing from the first week: search, social media, content and real numbers.',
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

export const getRole = (slug: string) => ROLES.find((r) => r.slug === slug);
