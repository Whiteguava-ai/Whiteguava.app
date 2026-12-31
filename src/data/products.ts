import type { ShapeName } from '@/components/thread/cue';

type Point = { title: string; body: string; state?: string };
export type Product = {
  slug: string;
  name: string;
  /** What kind of software it is, in the words people search for. */
  short: string;
  group: 'run' | 'grow' | 'know';
  title: string;
  accent: string;
  word: string;
  shape: ShapeName;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** Honest state, shown on every card and page. Update it when a product moves on. */
  status: string;
  /** True when a customer can start with it now. */
  ready: boolean;
  note: string;
  who: string;
  problem?: string;
  covers: Point[];
  ai?: Point[];
  steps?: Point[];
  faqs: { q: string; a: string }[];
};

export const PRODUCT_GROUPS = [
  { id: 'run', title: 'Run the business' },
  { id: 'grow', title: 'Find and keep customers' },
  { id: 'know', title: 'Learn, decide and build' },
] as const;

export const PRODUCTS: Product[] = [
  {
    slug: "erp",
    name: "Guava ERP",
    short: "ERP Software",
    group: "run",
    title: "Stock, orders and books on one ledger.",
    accent: "one ledger.",
    word: "ledger",
    shape: "gears",
    metaTitle: "One-Time Payment ERP Software in India | Guava ERP",
    metaDescription: "ERP software with a one-time payment and no fee for each user. Accounts, stock, buying, selling and production on your own cloud, set up by WhiteGuava.",
    lead: "Pay once for the setup and add as many users as you need. Accounts, stock, buying, selling, production and projects share one ledger on your own cloud.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Accounting",
        body: "A full double-entry ledger with everything a controller expects, ready to post from every other module. Chart of accounts, cost centres, dimensions and fiscal years. AR / AP with ageing, statements and dunning. Bank reconciliation, payment runs and cash-flow view."
      },
      {
        title: "Stock & warehouses",
        body: "Real-time inventory across any number of warehouses, with the valuation and traceability finance needs. Batch, serial and expiry tracking. FIFO and moving-average valuation. Reorder levels with automatic purchase suggestions."
      },
      {
        title: "Buying",
        body: "From requisition to bill, with supplier comparison built in. Material requests, RFQs and supplier quotations side by side. Purchase orders with schedules and drop-ship. Goods receipt against order with tolerance rules."
      },
      {
        title: "Selling",
        body: "Quotation to invoice, with pricing rules and margins visible at every step. Pricing lists, discount rules and margin checks. Sales orders with partial delivery and billing. Delivery notes and packing slips."
      },
      {
        title: "Manufacturing",
        body: "Bills of material, work orders and shop-floor tracking for makers and assemblers. Multi-level BOMs with scrap and operations. Work orders with material and time capture. Capacity planning and production forecasting."
      },
      {
        title: "Projects & assets",
        body: "Track delivery work and the equipment behind it, costed against the ledger. Projects with tasks, timesheets and billing. Profitability per project in real time. Fixed-asset register with depreciation schedules."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "One click on a purchase order, customer statement or vendor query writes a contextual message using the record's own history."
      },
      {
        title: "Summarize",
        body: "Collapses a long customer or supplier account, orders, payments, disputes, into a few lines so anyone picking it up is caught up instantly."
      },
      {
        title: "Ask AI",
        body: "A sidebar assistant that answers plain-English questions about stock levels, overdue receivables and sales trends, within each user's company and role access."
      },
      {
        title: "Anomaly flags",
        body: "Quietly marks invoices and journal entries that sit outside the normal range for that supplier or account, for a human to check."
      }
    ],
    steps: [
      {
        title: "Quotation",
        body: "A quote is raised against a pricing list, with margin shown before it is sent. AI can draft the covering email from the customer's history."
      },
      {
        title: "Sales order",
        body: "The customer accepts and the quote becomes an order, stock is reserved, and delivery and billing schedules are set."
      },
      {
        title: "Delivery",
        body: "A delivery note ships the goods, stock leaves the warehouse at its valuation rate, and the cost of goods sold is recognised."
      },
      {
        title: "Sales invoice",
        body: "The invoice is raised from the delivery, tax is applied from the template, and revenue and receivables hit the ledger."
      },
      {
        title: "Payment",
        body: "The customer pays, the receipt is matched against the invoice, and the bank ledger and AR ageing update together."
      },
      {
        title: "Close",
        body: "At period end everything is already posted. The trial balance, P&L and balance sheet are live, closing is a review, not a rebuild."
      }
    ],
    faqs: [
      {
        q: "Is Guava ERP a one-time payment?",
        a: "Yes for the software: you pay once for the setup and there is no monthly fee for each user. You still pay your cloud provider for the server, and for support or changes if you ask us for them."
      },
      {
        q: "What is Guava ERP?",
        a: "Guava ERP is ERP software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava ERP cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "hr",
    name: "Guava HR",
    short: "HR Software",
    group: "run",
    title: "HR and payroll without per-employee fees.",
    accent: "per-employee fees.",
    word: "people",
    shape: "arches",
    metaTitle: "Guava HR: HRMS Software in India, No Per-User Fee",
    metaDescription: "Guava HR is HRMS software on your own cloud: employee records, leave, attendance, payroll, hiring and appraisals, with no fee for each employee.",
    lead: "Employee records, onboarding, leave, attendance, payroll, recruitment and appraisals.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Employee records",
        body: "One place for everything about a person, from joining documents to the org chart. Personal, job, salary and bank details with history. Document library with expiry reminders. Org chart and reporting lines."
      },
      {
        title: "Leave & attendance",
        body: "Leave policies, accruals and attendance that managers approve from their phone. Leave types with accrual, carry-forward and encashment rules. Attendance, shift rosters and overtime. Geolocation check-in and biometric import."
      },
      {
        title: "Payroll",
        body: "Salary structures and payroll runs that produce payslips and bank files, in the box. Earning and deduction components with formulas. Payroll entry with review and lock. Payslips, tax statements and bank advice files."
      },
      {
        title: "Recruitment",
        body: "A hiring pipeline from job opening to offer, with the offer letter drafted for you. Job openings tied to headcount plans. Applicant pipeline with stages and scorecards. Interview scheduling and feedback."
      },
      {
        title: "Onboarding & appraisals",
        body: "Structured checklists for joining and leaving, and reviews that actually get done. Onboarding and offboarding task templates. Goals, KRAs and weighted appraisal cycles. 360 and peer feedback."
      },
      {
        title: "HR analytics",
        body: "Headcount, attrition, cost and leave trends without exporting to a spreadsheet. Headcount and attrition dashboards. Payroll cost by department and cost centre. Leave liability and attendance trends."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "Writes offer letters, policy answers and appraisal summaries from the employee's own record and your policy set."
      },
      {
        title: "Summarize",
        body: "Condenses a long employee history or a full appraisal cycle into a few lines for a manager or HR partner."
      },
      {
        title: "Ask AI",
        body: "Answers plain-English questions, leave balances, who is off this week, headcount by team, only within the asker's HR permissions."
      },
      {
        title: "Screening assist",
        body: "Ranks and shortlists applicants against a role's requirements, with the reasoning shown for a recruiter to check."
      }
    ],
    steps: [
      {
        title: "Recruit",
        body: "A job opening moves applicants through stages to an offer. AI drafts the offer letter from the role and package."
      },
      {
        title: "Onboard",
        body: "Accepting the offer creates the employee and kicks off the onboarding checklist, documents, assets, access, introductions."
      },
      {
        title: "Serve",
        body: "The employee books leave, logs attendance, claims expenses and updates details from self-service; managers approve in a tap."
      },
      {
        title: "Appraise",
        body: "Review cycles open with goals and feedback. AI summarises a year of activity so the conversation starts from facts."
      },
      {
        title: "Pay",
        body: "Payroll pulls attendance, leave, claims and structures, produces payslips and bank files, and posts the cost to finance."
      },
      {
        title: "Offboard",
        body: "Exit runs the reverse checklist, final settlement, asset return, access removal, with a full audit trail retained."
      }
    ],
    faqs: [
      {
        q: "What is Guava HR?",
        a: "Guava HR is HR software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava HR cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "lend",
    name: "Guava Lend",
    short: "Loan Management Software",
    group: "run",
    title: "Lending software without a per-loan meter.",
    accent: "per-loan meter.",
    word: "lend",
    shape: "coins",
    metaTitle: "Guava Lend: Loan Management Software for Lenders",
    metaDescription: "Guava Lend handles loan products, applications, underwriting, daily interest, collections and a borrower portal on your own cloud, with no fee per loan.",
    lead: "Loan products, origination, underwriting, servicing, daily accrual, collections and a borrower portal.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Loan products",
        body: "Define every kind of loan you offer once, with the rules that govern it. Rate, tenure, fee and charge configuration. Repayment methods, EMI, bullet, step-up, custom. Eligibility and limit rules."
      },
      {
        title: "Origination",
        body: "From enquiry to a completed application ready for a decision. Application capture with co-borrowers and guarantors. Collateral and security records. Document upload against a checklist."
      },
      {
        title: "Underwriting",
        body: "Score, review and approve with a trail behind every decision. Scorecards and rule-based decisioning. Bureau and bank-statement data hooks. Approval workflow with limits and overrides."
      },
      {
        title: "Servicing",
        body: "The daily engine, schedules, accrual and every change to a live loan. Disbursement, full or tranche. Daily interest and penalty accrual to a ledger. Part-payment, prepayment and restructuring."
      },
      {
        title: "Collections",
        body: "See what is overdue and work it systematically. Ageing buckets and delinquency dashboards. Follow-up queues with call and promise-to-pay logging. Automated reminders by SMS, email and WhatsApp."
      },
      {
        title: "Borrower portal & reports",
        body: "A self-service front for borrowers and a reporting back for regulators. Statements, schedules and online payment. Requests, statement, foreclosure quote, restructuring. Regulatory and portfolio report templates."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "Writes borrower notices, overdue reminders and responses to portal requests from the account's own history."
      },
      {
        title: "Summarize",
        body: "Collapses a borrower account, loans, payments, promises, disputes, and its current risk picture into a short brief."
      },
      {
        title: "Ask AI",
        body: "Answers portfolio questions in plain English, total overdue, exposure by product, concentration by region, within each user's branch and product access."
      },
      {
        title: "Risk flags",
        body: "Marks accounts whose payment behaviour is trending toward default, with the signals shown, for a collections officer to act on."
      }
    ],
    steps: [
      {
        title: "Apply",
        body: "An application is captured with borrowers, collateral and documents, from the portal or a loan officer."
      },
      {
        title: "Underwrite",
        body: "Scorecards and bureau data produce a recommendation; a reviewer approves, adjusts or declines with a reason."
      },
      {
        title: "Approve",
        body: "The sanction is generated with final terms, and the borrower accepts."
      },
      {
        title: "Disburse",
        body: "Funds go out in full or in tranches, the repayment schedule is fixed, and the loan ledger opens."
      },
      {
        title: "Repay",
        body: "Interest and penalties accrue daily; payments are matched to the schedule; overdue accounts flow into collections with AI risk flags."
      },
      {
        title: "Close",
        body: "The final payment, prepayment or write-off closes the loan, with the full account history retained for audit."
      }
    ],
    faqs: [
      {
        q: "What is Guava Lend?",
        a: "Guava Lend is loan management software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "Does Guava Lend handle gold loans?",
        a: "Gold loans have their own app, Guava Gold Loan. The first version is built and in testing: gold weight and purity, a lending limit, interest by the day, receipts, overdue loans and the return of the gold. No lender uses it yet, so ask us for a demo before you plan around it."
      },
      {
        q: "What does Guava Lend cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "plan",
    name: "Guava Plan",
    short: "Project Management Software",
    group: "run",
    title: "Projects everyone can follow.",
    accent: "can follow.",
    word: "plan",
    shape: "steps",
    metaTitle: "Guava Plan: Project Management for the Whole Team",
    metaDescription: "Guava Plan keeps projects, tasks, documents, milestones and written updates together, and sends one daily digest. On your own cloud, with no seat fees.",
    lead: "Projects, threaded updates, tasks, boards, docs, milestones and a daily digest of what changed.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Teams & projects",
        body: "A home per team, projects inside it, and a portfolio view across everything. Teams with their own membership and projects. Project templates for recurring work. Sub-projects and cross-project links."
      },
      {
        title: "Discussions & updates",
        body: "Written updates that keep everyone aligned without a meeting. Threaded project discussions. Regular status updates with a prompt and cadence. @mentions, reactions and following."
      },
      {
        title: "Tasks & boards",
        body: "The work itself, assigned, dated, and viewable however each person thinks. Tasks with assignees, dates, dependencies and subtasks. List, board, table, timeline and calendar views. Custom fields and task types."
      },
      {
        title: "Docs & pages",
        body: "Briefs, specs and notes that live next to the work they describe. Rich pages with embeds and checklists. Docs attached to a project or a task. Version history on every page."
      },
      {
        title: "Milestones & tracking",
        body: "See how far along things are without asking. Milestones with progress roll-up. Workload view by person. Activity feed and full project history."
      },
      {
        title: "Digest & access",
        body: "One daily summary instead of a day of pings, and clean access for outsiders. Personal daily digest of what changed. Notification rules per project. Guest and client access scoped to specific projects."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "Turns a rough note into a structured project brief, or a week of task activity into a status update ready to post."
      },
      {
        title: "Summarize",
        body: "Collapses a long discussion thread into the decisions made, the action items, and the questions still open."
      },
      {
        title: "Ask AI",
        body: "Answers questions across your projects, what is blocked, what shipped this week, what is overdue, within each person's access."
      },
      {
        title: "Catch-up digest",
        body: "After time away, generates a personal summary of everything that moved on the projects you follow."
      }
    ],
    steps: [
      {
        title: "Propose",
        body: "Someone writes up the idea as a project brief, AI can turn a rough paragraph into a structured first draft."
      },
      {
        title: "Plan",
        body: "The project gets tasks, dates, owners and a milestone or two, from a template or from scratch."
      },
      {
        title: "Assign",
        body: "Work lands with the right people; the workload view shows who is over-committed before it becomes a problem."
      },
      {
        title: "Update",
        body: "Owners post regular written updates; changes and comments roll into everyone's daily digest instead of pinging all day."
      },
      {
        title: "Review",
        body: "At a checkpoint, AI summarises the discussion into the decisions made and the open questions left."
      },
      {
        title: "Ship",
        body: "The milestone closes, the project moves to done, and the full history stays searchable for the next time."
      }
    ],
    faqs: [
      {
        q: "What is Guava Plan?",
        a: "Guava Plan is project management software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava Plan cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "mess",
    name: "Guava Mess",
    short: "Catering ERP",
    group: "run",
    title: "Know what each canteen meal costs.",
    accent: "meal costs.",
    word: "meal",
    shape: "rings",
    metaTitle: "Guava Mess: Canteen Management Software, India",
    metaDescription: "Canteen management software for contract caterers, in development: food cost per head, the margin of each site, recipes, menus, stock and an offline app.",
    lead: "A contract catering ERP that shows each site's real margin, food cost per head and the reasons a site lost money.",
    status: "In development",
    ready: false,
    note: "In development. The first phase is largely built; the second is partly built. No paid pilot yet.",
    who: "Contract caterers running industrial, factory and corporate canteens across 5 to 30 sites.",
    covers: [
      {
        title: "Recipes and cost per head",
        body: "Recipes with sub-recipes, versions by effective date and portion factors by worker category.",
        state: "Built"
      },
      {
        title: "Costing engine",
        body: "Units, yield and recipe explosion, with exact decimal money maths.",
        state: "Built"
      },
      {
        title: "Ingredients and vendor prices",
        body: "Effective-dated price lists, so past costs never change when prices do.",
        state: "Built"
      },
      {
        title: "Menu planner and issue sheet",
        body: "Target cost per head with over-target days flagged, and a printable daily issue sheet in Hindi and English.",
        state: "Built"
      },
      {
        title: "Offline storekeeper app",
        body: "Meal counts on the phone, synced later without duplicates.",
        state: "Built"
      },
      {
        title: "Inventory and site P&L",
        body: "Ledger, goods receipts, transfers, weighted average cost, month lock and site P&L with variance.",
        state: "Partly built"
      },
      {
        title: "Biometric meal-count sync",
        body: "A Windows agent pushes counts from attendance devices such as eSSL.",
        state: "Built"
      },
      {
        title: "REST API and webhooks",
        body: "API keys and webhooks for your own systems.",
        state: "Built"
      },
      {
        title: "Invoicing, multi-site dashboard, alerts, purchase orders",
        body: "Not started yet.",
        state: "Planned"
      }
    ],
    problem: "Caterers cannot see what each site really costs per head. Recipes, stock and menus sit in spreadsheets, so month-end margin is a surprise. The goal is one answer: this site made this margin, lost this much, and here are the top three reasons.",
    faqs: [
      {
        q: "Can a hostel mess use Guava Mess?",
        a: "It is being built for contract caterers first. A hostel mess has many of the same needs, such as menus, stock and cost for each meal, but we have not tested it in a hostel yet. Talk to us before you plan around it."
      },
      {
        q: "What is Guava Mess?",
        a: "Guava Mess is a contract catering ERP from WhiteGuava. It costs every recipe per head, plans menus against a target cost, tracks stock by site and shows each site's margin with the reasons it moved."
      },
      {
        q: "Who is it for?",
        a: "Contract caterers running industrial, factory and corporate canteens across roughly 5 to 30 sites."
      },
      {
        q: "Does it work offline?",
        a: "The storekeeper app records meal counts and the issue sheet offline on the phone and syncs later without creating duplicates."
      },
      {
        q: "Is Guava Mess available?",
        a: "It is in development. Most of the first phase is built and the second is partly built. Pricing is still being validated, so we do not quote it. If you run contract canteens, talk to us."
      }
    ]
  },
  {
    slug: "crm",
    name: "Guava CRM",
    short: "CRM Software",
    group: "grow",
    title: "A CRM without a per-user bill.",
    accent: "per-user bill.",
    word: "sell",
    shape: "bow",
    metaTitle: "One-Time Payment CRM Software in India | Guava CRM",
    metaDescription: "CRM software with a one-time payment and no fee for each user. Leads, deals, email, tasks and WhatsApp on your own cloud, set up by WhiteGuava.",
    lead: "Pay once for the setup and add as many users as you need. Leads, deals, email, tasks, calls and WhatsApp stay in one place, on your own cloud.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Leads and deals",
        body: "Leads, deals, contacts and organisations on a drag-and-drop board, with your own stages and saved views."
      },
      {
        title: "Email and activity",
        body: "Two-way email inside each lead or deal, with templates, tasks, notes and one timeline of everything that happened."
      },
      {
        title: "Assignment and rules",
        body: "New enquiries go to the right salesperson by turn or by rule, and workflow rules move the work along."
      },
      {
        title: "Reports",
        body: "Deals by stage, leads by source and a report builder with Excel export."
      },
      {
        title: "Your own fields and modules",
        body: "Add fields, objects and permissions to match how you sell, with an API for your other systems."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "Writes follow-up emails on any lead or deal from its own history."
      },
      {
        title: "Summarize",
        body: "Condenses a long lead or deal history into a few lines before a call."
      },
      {
        title: "Ask AI",
        body: "Plain-English questions over your pipeline, within each user's permissions."
      }
    ],
    steps: [
      {
        title: "Capture",
        body: "Web forms, email and WhatsApp enquiries create leads automatically."
      },
      {
        title: "Assign",
        body: "Round-robin or rule-based assignment to the right salesperson."
      },
      {
        title: "Follow up",
        body: "Tasks, reminders and AI-drafted emails keep every lead moving."
      },
      {
        title: "Qualify",
        body: "Leads convert into deals on a drag-and-drop pipeline."
      },
      {
        title: "Close",
        body: "Won deals feed reports and dashboards by stage and source."
      }
    ],
    faqs: [
      {
        q: "Is Guava CRM a one-time payment?",
        a: "Yes for the software: you pay once for the setup and there is no monthly fee for each user. You still pay your cloud provider for the server, and for support or changes if you ask us for them."
      },
      {
        q: "What is Guava CRM?",
        a: "Guava CRM is CRM software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava CRM cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "desk",
    name: "Guava Desk",
    short: "Helpdesk Software",
    group: "grow",
    title: "A helpdesk with room for every agent.",
    accent: "every agent.",
    word: "help",
    shape: "buoy",
    metaTitle: "Guava Desk: Helpdesk and Ticketing You Own",
    metaDescription: "Guava Desk brings email, portal and chat tickets into one queue, with SLAs, a knowledge base and AI drafts. It runs on your cloud, with no fee per agent.",
    lead: "Ticketing, a knowledge base, a customer portal, SLAs, routing, CSAT and an AI copilot.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Ticketing & queues",
        body: "Everything an agent works from, a shared inbox, saved views and a clear ticket lifecycle. Shared queues with saved, filtered views. Merge, split, link and parent/child tickets. Custom fields, forms and ticket types."
      },
      {
        title: "Multichannel inbox",
        body: "Email, the portal, chat and API requests land in one place with full context. Email piping with threading and attachments. Portal and chat as first-class channels. API to create tickets from your product."
      },
      {
        title: "Knowledge base",
        body: "Deflect the repeat questions with articles customers and agents both use. Categories, versioning and draft workflow. Public and internal-only articles. Article suggestions as the customer types."
      },
      {
        title: "SLA & escalation",
        body: "Promise a response time and have the system hold everyone to it. Response and resolution SLA policies. Business hours, holidays and pause conditions. Escalation rules with notifications."
      },
      {
        title: "Assignment & automation",
        body: "Route the ticket to the right agent and let rules handle the busywork. Round-robin, load-balanced and skill-based routing. Trigger-based automations on any field change. Canned responses and reply templates."
      },
      {
        title: "CSAT & reporting",
        body: "See whether customers are happy and where the team is stretched. CSAT surveys after resolution. Agent, queue and SLA performance dashboards. Volume and first-response-time trends."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "One click builds a reply from the ticket's conversation and the matching knowledge-base articles, for the agent to edit and send."
      },
      {
        title: "Summarize",
        body: "Collapses a long or reassigned thread into a few lines so whoever picks it up is caught up in seconds."
      },
      {
        title: "Ask AI",
        body: "An agent copilot that answers questions from your knowledge base and past tickets, with sources shown."
      },
      {
        title: "Auto-triage",
        body: "Sets a first-pass category, priority and tags the moment a ticket arrives, so routing and SLAs start correctly."
      }
    ],
    steps: [
      {
        title: "Received",
        body: "A customer emails, uses the portal or chats. A ticket is created with their history attached."
      },
      {
        title: "Triaged",
        body: "AI proposes a category, priority and tags; an SLA clock starts based on the type and the customer."
      },
      {
        title: "Assigned",
        body: "Routing rules put it with the right agent or team, round-robin, load-balanced or by skill."
      },
      {
        title: "Responded",
        body: "The agent gets an AI-drafted reply built from the ticket and the knowledge base, edits it, and sends."
      },
      {
        title: "Resolved",
        body: "The issue is fixed and the ticket closed; if it reopens, the full thread, summarised, travels with it."
      },
      {
        title: "Reviewed",
        body: "A CSAT survey goes out, the result lands on the agent and queue dashboards, and patterns feed back into the knowledge base."
      }
    ],
    faqs: [
      {
        q: "What is Guava Desk?",
        a: "Guava Desk is helpdesk software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava Desk cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "builder",
    name: "Guava Builder",
    short: "Website Builder",
    group: "grow",
    title: "Build and edit your sites on your own stack.",
    accent: "your own stack.",
    word: "build",
    shape: "folds",
    metaTitle: "Guava Builder: A Website Builder You Host Yourself",
    metaDescription: "Guava Builder is a visual website builder on your own server: reusable components, content collections, forms, staging and SEO controls for every site.",
    lead: "A visual canvas, a real design system, CMS collections, forms, SEO controls and staging.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Visual canvas",
        body: "Design in the real box model, so what you build is what ships, no theme abstraction in the way. Flexbox and grid layout with visual controls. Breakpoints from mobile up. Class-based styling that maps to CSS."
      },
      {
        title: "Components & tokens",
        body: "Build once, reuse everywhere, and change the whole site from one place. Reusable components with per-instance content overrides. Global tokens for colour, type and spacing. Nested components and slots."
      },
      {
        title: "CMS collections",
        body: "Structured content that powers dynamic pages and lists. Collections with typed fields and references. Dynamic pages generated per item. Filtering, sorting and pagination on lists."
      },
      {
        title: "Forms & media",
        body: "Capture leads and manage assets without a third-party tool. Forms with validation, storage and email/webhook delivery. Spam protection. Media library with automatic responsive images."
      },
      {
        title: "Publishing",
        body: "A safe path from draft to live, with a way back. Staging environment separate from production. One-click publish with version history and rollback. Custom domains, SSL and redirect rules."
      },
      {
        title: "SEO & code",
        body: "The technical controls a real site needs, not hidden behind a tier. Per-page title, meta, canonical and Open Graph. JSON-LD schema blocks. Custom code in head and body, per page or site-wide."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "Generates section copy and a first-pass layout from a short prompt, using your components and tokens so it fits the design."
      },
      {
        title: "Summarize",
        body: "Produces a content inventory across the whole site, every page, its purpose and its last update, for a redesign or audit."
      },
      {
        title: "Ask AI",
        body: "Answers questions over your own site content and CMS data, useful for large sites where nobody remembers every page."
      },
      {
        title: "SEO pass",
        body: "Generates titles, meta descriptions, Open Graph text and image alt text in bulk, for review before publish."
      }
    ],
    steps: [
      {
        title: "Design",
        body: "Lay out the page on the canvas using your components and tokens, or ask AI for a first-draft section from a prompt."
      },
      {
        title: "Build",
        body: "Refine the structure, wire up components, and set responsive behaviour across breakpoints."
      },
      {
        title: "Content",
        body: "Fill in copy and media, or connect the page to a CMS collection so it fills itself."
      },
      {
        title: "Preview",
        body: "Check it on staging, run the AI SEO pass for titles, meta and alt text, and share a link for sign-off."
      },
      {
        title: "Publish",
        body: "One click pushes it live to your cloud and CDN, with the previous version kept for rollback."
      },
      {
        title: "Update",
        body: "Editors change copy directly, designers adjust layout, and every change is versioned."
      }
    ],
    faqs: [
      {
        q: "What is Guava Builder?",
        a: "Guava Builder is a website builder that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava Builder cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "kite",
    name: "Guava Kite",
    short: "LinkedIn posting with AI",
    group: "grow",
    title: "LinkedIn posts, written, designed and published.",
    accent: "published.",
    word: "post",
    shape: "bubble",
    metaTitle: "Guava Kite: AI That Writes and Posts on LinkedIn",
    metaDescription: "Guava Kite learns your business from your website, then writes, designs and publishes LinkedIn posts on the days you choose. In beta, made in Bengaluru.",
    lead: "Kite reads your website, learns your services and colours, and then writes, designs and publishes LinkedIn posts on the plan you choose.",
    status: "Beta",
    ready: true,
    note: "In beta for LinkedIn. Instagram and X are built, but not open to customers yet.",
    who: "Small businesses that know they should post, and never find the time",
    covers: [
      {
        title: "Learns your business first",
        body: "Give it your website, or describe what you do. Kite fills in your services, facts, colours and logo, and you correct what is wrong.",
        state: "Beta"
      },
      {
        title: "Writes five kinds of post",
        body: "Swipeable documents, image sets, single images, polls and plain text, on topics you tick or add yourself.",
        state: "Beta"
      },
      {
        title: "Designs in your colours",
        body: "18 layouts drawn in your brand colours. A layout rests after use, so your page does not repeat itself.",
        state: "Beta"
      },
      {
        title: "Uses your own photos and PDFs",
        body: "Kite matches your photos to the right post, and can write the text for a PDF you already have.",
        state: "Beta"
      },
      {
        title: "Posts on your plan",
        body: "Up to three posts a day, chosen weekdays, or one every few days, at times you set or times Kite picks.",
        state: "Beta"
      },
      {
        title: "Instagram and X",
        body: "Built and tested in our workshop. They open after the checks with each platform.",
        state: "Not open yet"
      }
    ],
    problem: "A company page goes quiet because writing, designing and posting is nobody's job. Kite makes it a plan that runs by itself, and you can still step in.",
    faqs: [
      {
        q: "Is Guava Kite an AI LinkedIn post generator?",
        a: "Yes, and a little more. A post generator gives you text. Kite also makes the picture, keeps your plan and publishes on the days you choose."
      },
      {
        q: "What is Guava Kite?",
        a: "Guava Kite is a tool from WhiteGuava that learns your business from your website, then writes, designs and publishes LinkedIn posts on the schedule you choose."
      },
      {
        q: "Does it need my LinkedIn password?",
        a: "No. You connect through LinkedIn's own sign-in page and can remove the access there at any time."
      },
      {
        q: "Can it post to a company page?",
        a: "Personal profiles come first. Posting to company pages depends on a separate LinkedIn review, so ask us for the current state."
      },
      {
        q: "How is it paid for?",
        a: "With credits. A short text post uses fewer credits than a designed document. If a post fails, its credits come back."
      },
      {
        q: "What is the difference from Guava Post?",
        a: "Kite is in beta and works with LinkedIn. Guava Post is a later product, still in development, for Instagram and LinkedIn company pages."
      }
    ]
  },
  {
    slug: "connect",
    name: "Guava Connect",
    short: "Sales outreach",
    group: "grow",
    title: "Outreach that does its research first.",
    accent: "research first.",
    word: "reach",
    shape: "knot",
    metaTitle: "Guava Connect: B2B Outreach With Sourced Facts",
    metaDescription: "Guava Connect researches each prospect, links every personal line to a source and paces LinkedIn, email and WhatsApp outreach. In internal trial now.",
    lead: "B2B outreach across LinkedIn, email and WhatsApp, with every personal line traced to a source and sending paced to keep accounts safe.",
    status: "Internal trial",
    ready: false,
    note: "Pre-launch. Running an internal trial on real LinkedIn and email. Billing and public launch are the next phase and not built.",
    who: "Small B2B service and software teams, IT, cloud, AI and dev shops and digital agencies, with 1 to 20 people selling. Agencies that run outbound for several clients.",
    covers: [
      {
        title: "Prospector",
        body: "People and company search with filters, over a free index or your own provider keys.",
        state: "Built"
      },
      {
        title: "Research-grounded drafting",
        body: "Every personal claim links to a stored source. A fact-checker removes lines it cannot support.",
        state: "Built"
      },
      {
        title: "Safety Governor",
        body: "Every outbound action passes through it: warm-up, daily and weekly caps, human-like gaps, auto-pause on a captcha or checkpoint.",
        state: "Built"
      },
      {
        title: "Campaigns",
        body: "Sequences, approval mode, A/B tests and a review queue that shows the proof behind each line.",
        state: "Built"
      },
      {
        title: "Unified inbox",
        body: "Replies with intent, tasks and a pipeline board in one place.",
        state: "Built"
      },
      {
        title: "LinkedIn session agent and email replies",
        body: "You log in yourself; replies are read over IMAP. Calibration is still being finished in the trial.",
        state: "In trial"
      },
      {
        title: "Signals",
        body: "Rules on funding, hiring, launches and news that add leads to a campaign.",
        state: "Built"
      },
      {
        title: "Agency mode",
        body: "Client workspaces, white-label client reports and signed share links.",
        state: "Built"
      },
      {
        title: "LinkedIn Autopilot",
        body: "Not started yet.",
        state: "Planned"
      }
    ],
    problem: "Researching each prospect takes 10 to 20 minutes, so few leads get real outreach. Templates read as generic. Automation tools feel risky for LinkedIn accounts. Leads, replies and follow-ups sit in separate tools.",
    faqs: [
      {
        q: "What is Guava Connect?",
        a: "Guava Connect is a B2B outreach tool from WhiteGuava. It researches each prospect, drafts messages where every personal line links to a stored source, and sends across LinkedIn, email and WhatsApp through a Safety Governor that paces activity to protect the sender's accounts."
      },
      {
        q: "Can I use Guava Connect today?",
        a: "Not publicly yet. It is pre-launch and running an internal trial on real LinkedIn and email accounts. Billing and the public launch are the next phase. If you run outbound for a small B2B team or an agency, talk to us."
      },
      {
        q: "How does it keep LinkedIn accounts safe?",
        a: "Every outbound action goes through the Safety Governor: warm-up periods, daily and weekly caps, human-like gaps between actions, and an automatic pause when LinkedIn shows a captcha or checkpoint. You log in to LinkedIn yourself, in your own browser session."
      },
      {
        q: "What does Guava Connect cost?",
        a: "Pricing is not set. Billing has not been built yet, so we do not quote a price."
      }
    ]
  },
  {
    slug: "find",
    name: "Guava Find",
    short: "Lead finder",
    group: "grow",
    title: "The contact behind the name.",
    accent: "the name.",
    word: "find",
    shape: "sphere",
    metaTitle: "Guava Find: LinkedIn Lead Finder in Development",
    metaDescription: "Guava Find is being built to return the work email, phone number and LinkedIn profile of a prospect, and to pass leads on to Guava Connect.",
    lead: "A LinkedIn-focused lead finder that returns a contact's email address, phone number and LinkedIn profile URL, and passes found leads to Guava Connect.",
    status: "In development",
    ready: false,
    note: "In development. There is nothing to try yet. The list below is what we plan.",
    who: "Sales and outreach teams who need a prospect's contact details.",
    covers: [
      {
        title: "Contact details",
        body: "Extracts a mobile or telephone number, an email address and a LinkedIn profile URL.",
        state: "Planned"
      },
      {
        title: "Hand-off to Guava Connect",
        body: "Found leads flow into Guava Connect for outreach.",
        state: "Planned"
      }
    ],
    problem: "Finding the right email address and phone number for a prospect you have already found on LinkedIn.",
    faqs: [
      {
        q: "What is Guava Find?",
        a: "Guava Find is a lead-finding tool from WhiteGuava, similar in purpose to ContactOut or Apollo.io and focused on LinkedIn. It is built to return a contact's email address, phone number and LinkedIn profile URL."
      },
      {
        q: "Is Guava Find available?",
        a: "No. It is in development. We will publish details when there is something you can try."
      },
      {
        q: "How does it work with Guava Connect?",
        a: "Leads found in Guava Find are meant to flow straight into Guava Connect, where they can be researched and contacted."
      }
    ]
  },
  {
    slug: "post",
    name: "Guava Post",
    short: "Social media marketing",
    group: "grow",
    title: "Social posts shaped by your business.",
    accent: "your business.",
    word: "post",
    shape: "infinity",
    metaTitle: "Guava Post: Social Media Agent in Development",
    metaDescription: "Guava Post is a planned AI agent that relates current trends to your business and prepares posts for your Instagram and LinkedIn company pages.",
    lead: "An AI agent that reads your business profile, relates current trends to it, then creates and publishes posts to your Instagram and LinkedIn company pages.",
    status: "In development",
    ready: false,
    note: "In development. There is nothing to try yet. The list below is what we plan.",
    who: "Businesses that market through Instagram and LinkedIn company pages.",
    covers: [
      {
        title: "Reads your business profile",
        body: "Starts from what your business does and how it talks.",
        state: "Planned"
      },
      {
        title: "Relates trends to your business",
        body: "Analyses current trends and connects them to your business.",
        state: "Planned"
      },
      {
        title: "Creates and publishes",
        body: "Creates the post and publishes it to your Instagram and LinkedIn company pages.",
        state: "Planned"
      }
    ],
    problem: "Keeping a company's social media active, week after week.",
    faqs: [
      {
        q: "What is Guava Post?",
        a: "Guava Post is an AI agent from WhiteGuava that drafts and publishes social media posts for a business on its Instagram and LinkedIn company pages, based on the business profile and current trends."
      },
      {
        q: "Is Guava Post available?",
        a: "No. It is in development. We will publish details when there is something you can try."
      },
      {
        q: "Which platforms does it post to?",
        a: "Instagram and LinkedIn company pages, as currently described."
      }
    ]
  },
  {
    slug: "learn",
    name: "Guava Learn",
    short: "LMS Software",
    group: "know",
    title: "Train everyone at one flat cost.",
    accent: "one flat cost.",
    word: "learn",
    shape: "book",
    metaTitle: "Guava Learn: LMS Software for Staff Training",
    metaDescription: "Guava Learn is an LMS on your own cloud: courses, quizzes, certificates with expiry, learning paths and live batches, without a fee for each learner.",
    lead: "A course builder, quizzes, certifications, learning paths, cohorts and paid enrolment.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Course builder",
        body: "Structure a course once and fill it with any content type your material needs. Chapters and lessons with video, audio, slides and text. SCORM and web-content embedding. Drip scheduling, prerequisites and visibility rules."
      },
      {
        title: "Quizzes & assignments",
        body: "Check understanding with graded quizzes and real submitted work. Question pools, shuffling and time limits. Assignments with file upload and rubrics. Manual and AI-assisted grading."
      },
      {
        title: "Certifications",
        body: "Issue certificates that expire and prompt renewal, for compliance training that matters. Certificate templates tied to course completion. Expiry, renewal and recertification windows. Verifiable certificate links."
      },
      {
        title: "Paths & programs",
        body: "Bundle courses into a journey with a defined order and outcome. Sequenced learning paths with gating. Role-based curricula. Progress rolled up across the whole path."
      },
      {
        title: "Batches & enrolment",
        body: "Run instructor-led cohorts alongside self-paced courses. Scheduled batches with rosters and sessions. Self-enrolment, invites and bulk assignment. Paid enrolment with checkout and coupons."
      },
      {
        title: "Tracking & reports",
        body: "See who has done what, where people stall, and what needs a nudge. Per-learner and per-course progress and scores. Group, path and time-period reports. Completion and overdue dashboards."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "Turns source material into lesson outlines, summaries and a first draft of quiz questions to edit rather than write from scratch."
      },
      {
        title: "Summarize",
        body: "Condenses a learner's progress across a path, what is done, what is overdue, where scores dipped, for a manager or trainer."
      },
      {
        title: "Ask AI",
        body: "A tutor for learners that answers questions using only the course content, and an admin assistant for questions over completion data."
      },
      {
        title: "Assisted grading",
        body: "Proposes a score and feedback for written answers against the rubric, shown to the instructor to approve or adjust."
      }
    ],
    steps: [
      {
        title: "Author",
        body: "Build the course structure and content. AI drafts lesson outlines and a first set of quiz questions from your material."
      },
      {
        title: "Publish",
        body: "Set prerequisites, drip schedule, certificate rules and price, then publish to the catalogue."
      },
      {
        title: "Enrol",
        body: "Learners self-enrol, are invited, or are assigned in bulk from an HR sync or a role-based curriculum."
      },
      {
        title: "Learn",
        body: "Learners work through lessons on web or mobile, asking the AI tutor questions grounded in the course content."
      },
      {
        title: "Assess",
        body: "Quizzes score automatically; written assignments get AI-assisted grading with a rationale for the instructor to confirm."
      },
      {
        title: "Certify",
        body: "On completion the certificate issues, with an expiry date set, and the record lands in the compliance report."
      }
    ],
    faqs: [
      {
        q: "What is Guava Learn?",
        a: "Guava Learn is LMS software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava Learn cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "insights",
    name: "Guava Insights",
    short: "BI Software",
    group: "know",
    title: "Dashboards for the whole company.",
    accent: "whole company.",
    word: "see",
    shape: "wave",
    metaTitle: "Guava Insights: BI Dashboards Without Seat Fees",
    metaDescription: "Guava Insights connects to your database and turns questions into charts, dashboards and alerts. It runs on your cloud, and viewers do not cost extra.",
    lead: "Data connections, a SQL and visual query builder, dashboards, row-level security and alerts.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Data sources & sync",
        body: "Point Guava Insights at your database, or schedule pulls from the apps around it. Direct connection to your production database. Scheduled sync from APIs and SaaS exports into a store. Multiple sources blended into one dataset."
      },
      {
        title: "Query & models",
        body: "A visual builder for quick answers, raw SQL and notebooks for deep ones. Drag-and-drop query builder. Raw SQL editor with saved, parameterised queries. Reusable models with calculated fields and metrics."
      },
      {
        title: "Charts & dashboards",
        body: "Turn a query into a visual, and visuals into a dashboard people actually open. Full chart library with formatting control. Interactive dashboards with cross-filtering. Drill-down, drill-through and detail views."
      },
      {
        title: "Reports & alerts",
        body: "Push the number to the person instead of waiting for them to check. Scheduled dashboard and report emails. Threshold alerts on any metric. Digest summaries written by AI."
      },
      {
        title: "Sharing & security",
        body: "Everyone can view; each viewer only sees their slice. Row-level security tied to the logged-in user. Public links and embedded dashboards. Unlimited viewers at no per-seat cost."
      },
      {
        title: "AI analyst",
        body: "Ask a question in English and get a chart, a narrative, or a heads-up. Natural-language to query and chart. Auto-written narrative for any dashboard. Follow-up Q&A over the underlying data."
      }
    ],
    ai: [
      {
        title: "Ask in English",
        body: "Type a question about your data and get the query and the chart back, ready to drop on a dashboard."
      },
      {
        title: "Narrate",
        body: "Writes a plain-language summary of what a dashboard is showing this week, for the top of a report or an email digest."
      },
      {
        title: "Ask AI",
        body: "Follow-up questions over the underlying data, \"why did this dip?\", \"which region drove it?\", answered within each viewer's access."
      },
      {
        title: "Anomaly alerts",
        body: "Flags metrics that move outside their normal range and offers a first explanation for a human to confirm."
      }
    ],
    steps: [
      {
        title: "Connect",
        body: "Point Guava Insights at your database or schedule a sync from the apps that hold the data."
      },
      {
        title: "Model",
        body: "Shape the raw tables into a model with the metrics and calculated fields the business actually uses."
      },
      {
        title: "Query",
        body: "Build the query visually, in SQL, or by asking the AI analyst in plain English."
      },
      {
        title: "Visualize",
        body: "Turn the query into charts and lay them out on a dashboard with filters and drill-downs."
      },
      {
        title: "Share",
        body: "Publish it, set row-level security so each viewer sees their slice, and embed it wherever people need it."
      },
      {
        title: "Alert",
        body: "Set thresholds so the dashboard tells people when something moves, with an AI note on why."
      }
    ],
    faqs: [
      {
        q: "What is Guava Insights?",
        a: "Guava Insights is BI software that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava Insights cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "framework",
    name: "Guava Framework",
    short: "Low-Code Platform",
    group: "know",
    title: "The platform to build your own apps on.",
    accent: "your own apps",
    word: "make",
    shape: "crate",
    metaTitle: "Guava Framework: Low-Code Platform on Your Cloud",
    metaDescription: "Guava Framework turns your data model into forms, lists, permissions, workflows and an API. Build internal business apps on a platform that you host.",
    lead: "The low-code platform the whole suite is built on, data model, forms, permissions, workflow and an auto REST API.",
    status: "Set up on your cloud",
    ready: true,
    note: "We install it in your own cloud account, configure it with you and hand it over with the database and the source code.",
    who: "Businesses that want to own the software instead of renting seats",
    covers: [
      {
        title: "Data modeling",
        body: "Describe the objects your business cares about and the platform builds the tables, links and validation. Fields, child tables and linked records with no SQL. Computed and fetched fields. Auto-numbering, naming series and uniqueness rules."
      },
      {
        title: "Forms & views",
        body: "Every object gets a form and a list for free; layouts and extra views are drag-and-drop. Sectioned forms with tabs and conditional fields. List, report, Kanban, calendar and gantt views. Saved filters shared across a team."
      },
      {
        title: "Permission engine",
        body: "Control who sees and does what, from whole objects down to a single field. Role-based rules with user and document conditions. Field-level read and write control. Sharing and assignment of individual records."
      },
      {
        title: "Workflow & scripting",
        body: "State machines for the process, server scripts for everything the UI cannot express. States, transitions and approval steps. Server scripts on document events. Scheduled background jobs and queues."
      },
      {
        title: "API & webhooks",
        body: "Every object is an API the moment you create it. Auto REST endpoints for read and write. Outgoing webhooks on any event. Token and key authentication."
      },
      {
        title: "Reports & print formats",
        body: "Turn data into a report a manager reads or a document a customer receives. Query and script report builder. CSV and Excel export on every list. Pixel-level print and PDF designer."
      }
    ],
    ai: [
      {
        title: "Draft with AI",
        body: "Describe a process in plain English and get a first-pass data model, objects, fields and links, to refine instead of starting from a blank screen."
      },
      {
        title: "Script assist",
        body: "In-editor help writing server and client scripts, formulas and report queries against your own schema."
      },
      {
        title: "Ask AI",
        body: "A sidebar assistant that answers questions over the live data in any app you build, respecting each user's permissions."
      },
      {
        title: "Layout generation",
        body: "Generates print formats and report layouts from a description, ready to tweak in the designer."
      }
    ],
    steps: [
      {
        title: "Model",
        body: "Describe the objects and links, or let AI draft the schema from a paragraph. The tables, forms and lists exist immediately."
      },
      {
        title: "Screens",
        body: "Arrange fields, add the views the team needs, and set which fields show for which role."
      },
      {
        title: "Rules",
        body: "Add validation, a workflow with approval steps, and the permission rules that decide who can do what."
      },
      {
        title: "Automate",
        body: "Wire in server scripts, scheduled jobs, notification rules and webhooks to the systems around it."
      },
      {
        title: "Deploy",
        body: "Package the app and push it to your cloud VM. No environment licence, no per-user activation."
      },
      {
        title: "Iterate",
        body: "Change a field, add a report, adjust a rule, with a full audit trail and version history behind every change."
      }
    ],
    faqs: [
      {
        q: "What is Guava Framework?",
        a: "Guava Framework is a low-code platform that WhiteGuava sets up on your own cloud account and hands over to you."
      },
      {
        q: "What does Guava Framework cost?",
        a: "You pay once for the setup, then your cloud provider for the server and a small amount for AI use. There is no licence for each user. We quote the setup after a short call, because it depends on your data and the changes you need."
      },
      {
        q: "Who holds our data?",
        a: "You do. The database sits in your own Azure, AWS or Google Cloud account. You can export it at any time, and you keep the source code."
      },
      {
        q: "How long does the setup take?",
        a: "It depends on how much data must be moved and which systems must be connected. The proposal names a date for each step."
      }
    ]
  },
  {
    slug: "newz",
    name: "Guava Newz",
    short: "AI news intelligence",
    group: "know",
    title: "News that shows what changed.",
    accent: "what changed.",
    word: "news",
    shape: "mind",
    metaTitle: "Guava Newz: AI News Intelligence in Design",
    metaDescription: "Guava Newz is being designed to join news from permitted sources into connected stories, with evidence labels and audio briefings on what changed.",
    lead: "An industry-intelligence app that turns permitted news and reactions into connected stories and audio briefings, starting with AI and technology.",
    status: "In design",
    ready: false,
    note: "In design. The product is defined in documents; no application code exists yet.",
    who: "Professionals who need to keep up with an industry.",
    covers: [
      {
        title: "Personal feed",
        body: "News collected from permitted sources, around what you follow.",
        state: "Planned"
      },
      {
        title: "Summaries and de-duplication",
        body: "One summary per story instead of ten copies of it.",
        state: "Planned"
      },
      {
        title: "Connected stories",
        body: "Events joined into stories with timelines.",
        state: "Planned"
      },
      {
        title: "Event and entity graph",
        body: "An interactive map of who and what a story involves.",
        state: "Planned"
      },
      {
        title: "Audio briefings",
        body: "Quick and daily briefings that start from what changed.",
        state: "Planned"
      },
      {
        title: "Evidence labels",
        body: "Every claim marked as verified fact, reported, opinion or AI analysis.",
        state: "Planned"
      }
    ],
    problem: "Professionals spend hours a day across news sites, blogs, papers, social feeds, newsletters and podcasts, and still see fragments. Guava Newz is designed around connected stories, \"what changed since I last listened\" briefings and evidence labels on every claim.",
    faqs: [
      {
        q: "What is Guava Newz?",
        a: "Guava Newz is an AI industry-intelligence app being designed by WhiteGuava. It joins news and reactions from permitted sources into connected stories, labels every claim by how well it is supported, and offers audio briefings that start from what changed since you last checked."
      },
      {
        q: "Can I use Guava Newz?",
        a: "Not yet. It is in design: the product is specified, and building has not started."
      },
      {
        q: "What will it cover first?",
        a: "AI and technology."
      }
    ]
  },
  {
    slug: "finos",
    name: "Guava FinOS",
    short: "Personal finance",
    group: "know",
    title: "See if you are on track.",
    accent: "on track.",
    word: "future",
    shape: "helix",
    metaTitle: "Guava FinOS: Personal Finance App for India",
    metaDescription: "Guava FinOS is a personal finance app in development for India. It shows whether you are on track and how a purchase moves your freedom date.",
    lead: "A decision-first personal finance app for India that shows whether you are on track and what each purchase costs in future financial freedom.",
    status: "In development",
    ready: false,
    note: "In development, internal use only. Not deployed or public. The backend is the next step.",
    who: "Individuals in India, from a first salary to mid-career income.",
    covers: [
      {
        title: "Four-question onboarding",
        body: "Reveals a Freedom Date, with the reasoning behind it.",
        state: "Built"
      },
      {
        title: "Finance engine",
        body: "Net worth, savings rate, Freedom target and date, withdrawal rate and a range of outcomes.",
        state: "Built"
      },
      {
        title: "Money and transactions",
        body: "Net worth, assets and liabilities, accounts, categories and subscription detection.",
        state: "Built"
      },
      {
        title: "Decision Checkpoint",
        body: "\"Should I buy this?\" shows how far it moves your Freedom Date, and why. Basic for now.",
        state: "Partly built"
      },
      {
        title: "Statement import",
        body: "Parsers exist for mutual fund statements and bank exports; the import screen is not usable yet.",
        state: "Partly built"
      },
      {
        title: "Copilot chat",
        body: "Answers with the numbers and the reasoning, from the same engine.",
        state: "Planned"
      }
    ],
    problem: "Expense trackers show the past. Budget apps treat every month alike. Investment apps show holdings, not whether they are enough. None connects income, spending, assets, debts and goals into one honest answer to \"Am I going to be okay financially?\"",
    faqs: [
      {
        q: "What is Guava FinOS?",
        a: "Guava FinOS is a personal finance app for India being built by WhiteGuava. Instead of only tracking spending, it answers whether you are on track and shows how a purchase moves your Freedom Date, its estimate of when you reach financial freedom."
      },
      {
        q: "Can I download it?",
        a: "Not yet. It is in development and used internally only. It is not on any app store."
      },
      {
        q: "What will it cost?",
        a: "The plan is to start free. No price has been set."
      }
    ]
  }
];

export const productPath = (slug: string) => `/guava/${slug}`;
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
