export type Industry = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  accent: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  challenges: { title: string; body: string }[];
  solutions: { title: string; body: string; href: string }[];
  faqs: { q: string; a: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    short: 'Connected plants, reliable supply and fewer surprises on the line.',
    headline: 'Smarter plants run on connected data.',
    accent: 'connected',
    metaTitle: 'Cloud, Data and AI for Manufacturing in India | WhiteGuava',
    metaDescription: 'Production analytics on Microsoft Fabric, material shortage prediction, document AI and secure plant IT for Indian manufacturers.',
    keywords: ['AI for manufacturing India', 'manufacturing analytics Power BI', 'Microsoft Fabric manufacturing', 'inventory forecasting manufacturing'],
    intro:
      'Production, purchasing, quality and finance often run on separate systems and spreadsheets. We connect them on one data platform, give plant and leadership teams live dashboards, and use AI to predict shortages and read the paperwork that slows everyone down.',
    challenges: [
      { title: 'Data trapped in silos', body: 'ERP, MES, quality logs and Excel sheets that never agree, so every meeting starts with reconciling numbers.' },
      { title: 'Material shortages', body: 'Line stoppages because a component ran out, while the warehouse holds too much of everything else.' },
      { title: 'Manual paperwork', body: 'Purchase orders, GRNs, invoices and quality certificates keyed in by hand, with errors that surface weeks later.' },
      { title: 'Ageing plant IT', body: 'Servers under desks, shared passwords and unpatched machines on the same network as production.' },
    ],
    solutions: [
      { title: 'Production and supply analytics', body: 'A Fabric lakehouse and Power BI dashboards for OEE, output, scrap, stock and supplier performance.', href: '/services/data-ai' },
      { title: 'Material shortage prediction', body: 'Forecasts and reorder recommendations from Inventory Intelligence, aware of BOMs and supplier lead times.', href: '/inventory-ai' },
      { title: 'Document AI agents', body: 'Agents that read invoices, POs and certificates, validate them and post to your ERP for approval.', href: '/services/document-ai' },
      { title: 'Secure, modern plant IT', body: 'Cloud migration for plant servers, managed devices and identity controls that keep production safe.', href: '/services/security' },
    ],
    faqs: [
      { q: 'Can you work with our existing ERP?', a: 'Yes. We connect to common ERPs such as SAP, Tally, Microsoft Dynamics and custom systems, and bring their data into one platform without replacing them.' },
      { q: 'Do we need sensors and IoT to start?', a: 'No. Most value comes first from the data you already have in ERP, purchase and quality systems. Machine data can be added later.' },
      { q: 'How do you predict material shortages?', a: 'By combining consumption history, open orders, BOMs and supplier lead times to forecast demand and flag items at risk before they run out.' },
    ],
  },
  {
    slug: 'retail',
    name: 'Retail and D2C',
    short: 'Right stock in the right place, and customers who come back.',
    headline: 'Sell more with stock that keeps up.',
    accent: 'keeps up',
    metaTitle: 'Cloud, Data and AI for Retail and D2C in India | WhiteGuava',
    metaDescription: 'Demand forecasting, one view of every sales channel, AI customer service agents and secure cloud for Indian retailers and D2C brands.',
    keywords: ['AI for retail India', 'D2C analytics', 'retail demand forecasting', 'AI customer service retail India'],
    intro:
      'Stores, marketplaces, your own website and warehouses each tell a different story. We bring sales, stock and customer data together, forecast demand by SKU and location, and put AI agents on customer service so your team handles the conversations that need a person.',
    challenges: [
      { title: 'Stockouts and overstock', body: 'Best sellers out of stock in one city while slow movers pile up in another warehouse.' },
      { title: 'Fragmented channels', body: 'Marketplace, website, POS and WhatsApp orders reported separately, so nobody sees the full picture.' },
      { title: 'Support volume', body: 'Order status, returns and product questions that swamp the team during sales and festive peaks.' },
      { title: 'Slow reporting', body: 'Weekly reports stitched together from exports, arriving too late to change the week.' },
    ],
    solutions: [
      { title: 'SKU and store-level forecasting', body: 'Demand forecasts and transfer suggestions that balance stock across stores and warehouses.', href: '/inventory-ai' },
      { title: 'Omnichannel analytics', body: 'One Power BI view of sales, margin, returns and customers across every channel.', href: '/services/data-ai' },
      { title: 'Customer service agents', body: 'AI agents that answer order, return and product questions on chat and WhatsApp, and hand over to people.', href: '/services/ai-chatbot-development' },
      { title: 'Scalable commerce cloud', body: 'Azure or AWS infrastructure that handles sale-day traffic without paying for peak capacity all year.', href: '/services/cloud-infrastructure' },
    ],
    faqs: [
      { q: 'Can you combine marketplace and website data?', a: 'Yes. We connect marketplace exports or APIs, your storefront, POS and ERP into one model so sales and stock are reported together.' },
      { q: 'Do AI agents replace our support team?', a: 'No. They handle repetitive questions such as order status and returns policy, and pass anything complex to your team with the full conversation attached.' },
      { q: 'How accurate is demand forecasting?', a: 'It depends on your history and how stable demand is. We measure forecast accuracy against your current method during a pilot so you can judge the improvement on your own data.' },
    ],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    short: 'Secure systems, available supplies and more time for patients.',
    headline: 'Technology that gives care teams time back.',
    accent: 'time back',
    metaTitle: 'Cloud, Data and AI for Healthcare in India | WhiteGuava',
    metaDescription: 'Secure cloud, Microsoft 365, data protection, supply forecasting and document AI for Indian hospitals, clinics, diagnostics and pharma.',
    keywords: ['healthcare IT services India', 'hospital data analytics', 'healthcare cloud security India', 'pharmacy inventory forecasting'],
    intro:
      'Hospitals, clinics, diagnostics labs and pharma companies handle sensitive data under constant time pressure. We secure that data, keep critical supplies available with forecasting, and automate the documents and reports that pull clinicians and staff away from patients.',
    challenges: [
      { title: 'Sensitive data everywhere', body: 'Patient records and reports shared over email and personal devices, with little control over who sees what.' },
      { title: 'Critical supply gaps', body: 'Medicines and consumables running short in one location while expiring in another.' },
      { title: 'Administrative load', body: 'Claims, discharge summaries and referral documents processed by hand, delaying patients and payments.' },
      { title: 'Fragmented reporting', body: 'Bed occupancy, revenue and operations data spread across systems that do not talk to each other.' },
    ],
    solutions: [
      { title: 'Data protection and compliance', body: 'Purview labels, DLP and access controls aligned with the DPDP Act and healthcare obligations.', href: '/services/security' },
      { title: 'Supply and pharmacy forecasting', body: 'Consumption forecasts, expiry alerts and transfers across pharmacies and facilities.', href: '/inventory-ai' },
      { title: 'Document and claims automation', body: 'AI agents that extract and validate claims and clinical documents for staff review.', href: '/services/document-ai' },
      { title: 'Operational dashboards', body: 'Power BI views of occupancy, turnaround times and revenue across locations.', href: '/services/data-ai' },
    ],
    faqs: [
      { q: 'Is patient data kept in India?', a: 'We deploy in Indian Azure or AWS regions by default and configure access, encryption and logging to protect personal health data.' },
      { q: 'Can AI read medical documents safely?', a: 'Yes, within your own cloud tenant with access controls, and always with a person reviewing outputs before anything clinical or financial is finalised.' },
      { q: 'Do you work with diagnostics labs and pharma, not just hospitals?', a: 'Yes. The same foundations of security, supply forecasting and document automation apply across labs, pharmacies and pharma operations.' },
    ],
  },
  {
    slug: 'bfsi',
    name: 'BFSI',
    short: 'Secure, compliant and faster at every customer touchpoint.',
    headline: 'Financial services that are fast and compliant.',
    accent: 'compliant',
    metaTitle: 'Cloud, Data and AI for Banks and Insurers | WhiteGuava',
    metaDescription: 'Secure Microsoft 365, data governance, document AI for KYC and claims, and analytics for Indian banks, NBFCs and insurers.',
    keywords: ['BFSI IT services India', 'NBFC technology partner', 'KYC document AI', 'insurance claims automation India'],
    intro:
      'Banks, NBFCs, insurers and fintechs work under strict regulation and rising customer expectations. We build secure, governed workplaces and data platforms, automate KYC, claims and compliance checks, and give leaders a clear view of risk and growth.',
    challenges: [
      { title: 'Regulatory pressure', body: 'Evolving RBI, IRDAI and DPDP requirements that demand evidence of control over data and access.' },
      { title: 'Document-heavy processes', body: 'KYC, loan files and claims checked by hand, slowing approvals and frustrating customers.' },
      { title: 'Call and service quality', body: 'Only a small sample of customer calls ever reviewed for quality and compliance.' },
      { title: 'Siloed risk data', body: 'Portfolio, collections and customer data spread across core systems and spreadsheets.' },
    ],
    solutions: [
      { title: 'Secure, governed workplace', body: 'Microsoft 365 with conditional access, DLP, retention and audit trails that stand up to scrutiny.', href: '/services/security' },
      { title: 'KYC and claims automation', body: 'Document AI agents that extract, validate and route KYC, loan and claims documents.', href: '/services/document-ai' },
      { title: 'Call quality and compliance agents', body: 'AI review of every recorded call for sentiment, script adherence and compliance flags.', href: '/ai-agents' },
      { title: 'Risk and portfolio analytics', body: 'A governed data platform and dashboards for collections, portfolio health and growth.', href: '/services/data-ai' },
    ],
    faqs: [
      { q: 'Can you help us meet audit requirements?', a: 'Yes. We configure retention, audit logging, access reviews and data loss prevention, and document controls so you can evidence them to auditors.' },
      { q: 'Is AI safe to use with customer financial data?', a: 'Yes, when it runs inside your own governed cloud tenant with access controls and human review. We design every AI workflow with those safeguards.' },
      { q: 'Do you work with NBFCs and fintechs?', a: 'Yes. Smaller lenders and fintechs benefit from the same foundations, scaled to their size and budget.' },
    ],
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
