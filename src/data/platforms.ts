/** AI Agent Studio: ready-to-deploy agent templates (capabilities, not client results). */
export type Agent = {
  id: string;
  name: string;
  fn: string;
  pitch: string;
  does: string[];
  challenge: string;
  solution: string;
};

export const AGENTS: Agent[] = [
  {
    id: 'customer-service',
    name: 'Customer Service Agent',
    fn: 'Customer Service',
    pitch: 'Better customer conversations with AI call intelligence.',
    does: ['Call auditing', 'Sentiment analysis', 'Compliance monitoring', 'Agent performance scoring'],
    challenge: 'Only a small sample of calls gets reviewed, so quality issues are found late.',
    solution: 'Every call transcribed, scored for sentiment and script adherence, and flagged for compliance.',
  },
  {
    id: 'contract-analysis',
    name: 'Contract Analysis Agent',
    fn: 'Legal',
    pitch: 'Faster contract reviews with less risk.',
    does: ['Clause extraction', 'Contract risk analysis', 'Obligation tracking', 'Compliance mapping'],
    challenge: 'Contract reviews take days and key obligations get missed.',
    solution: 'Clauses extracted, risky terms highlighted against your playbook and obligations tracked.',
  },
  {
    id: 'recruitment',
    name: 'Recruitment Agent',
    fn: 'Human Resources',
    pitch: 'Hiring that keeps pace with growth.',
    does: ['Resume parsing and ranking', 'Job description matching', 'Interview question generation', 'Candidate summaries'],
    challenge: 'Hundreds of applications per role and too little time to screen them fairly.',
    solution: 'Resumes parsed and matched to the role, with a ranked shortlist and tailored interview questions.',
  },
  {
    id: 'invoice-finance',
    name: 'Invoice and Finance Agent',
    fn: 'Finance',
    pitch: 'Finance operations that run themselves, accurately.',
    does: ['Invoice data extraction', 'GST and PO validation', 'Record matching', 'Approval workflows'],
    challenge: 'Invoices keyed in by hand, matched to POs manually and chased for approval.',
    solution: 'Invoices read, validated against POs and GST rules, and routed for approval automatically.',
  },
  {
    id: 'compliance-policy',
    name: 'Compliance and Policy Agent',
    fn: 'Governance',
    pitch: 'Stay ahead of regulation without the spreadsheet.',
    does: ['Policy gap analysis', 'Regulatory mapping', 'Compliance tracking', 'Evidence collection'],
    challenge: 'Tracking changing regulations against internal policies is slow and error-prone.',
    solution: 'Policies compared to regulatory requirements, gaps highlighted and actions tracked to closure.',
  },
  {
    id: 'data-insights',
    name: 'Data Insights Agent',
    fn: 'Analytics',
    pitch: 'Ask your data a question, get an answer.',
    does: ['Natural-language questions', 'Automated analysis', 'Trend identification', 'Anomaly detection'],
    challenge: 'Business questions wait in a queue for the one analyst who knows the data.',
    solution: 'Plain-English questions answered from governed data, with charts, trends and anomalies explained.',
  },
];

export const AGENT_STEPS = [
  { title: 'Choose', body: 'Pick a pre-built agent template for the job.' },
  { title: 'Connect', body: 'Link your data, documents and business systems.' },
  { title: 'Launch', body: 'Deploy into your own Azure or AWS environment.' },
  { title: 'Monitor', body: 'Track results, review decisions and improve.' },
];

export const AGENT_CAPABILITIES = [
  'Multi-agent orchestration',
  'Document intelligence',
  'Enterprise knowledge search',
  'CRM, ERP and HRMS integration',
  'Runs on Azure or AWS',
  'Human review built in',
];

/** Inventory Intelligence: forecasting and replenishment on Azure and Fabric. */
export const INVENTORY = {
  pillars: [
    { title: 'Demand forecasting', body: 'Forecasts by SKU, location and week that learn from seasonality, promotions and festivals.' },
    { title: 'Inventory optimisation', body: 'Safety stock and reorder points tuned per item, balancing availability against working capital.' },
    { title: 'Shortage prediction', body: 'Early warnings for stockouts and component shortages before they hit sales or production.' },
    { title: 'Governed recommendations', body: 'Suggested orders and transfers with the reasoning shown, approved by your team before action.' },
  ],
  solves: [
    { title: 'Improve availability', body: 'See emerging stockout risks early and act before they cost sales or stop a line.' },
    { title: 'Reduce excess and expiry', body: 'Find slow-moving, surplus and near-expiry stock that ties up cash and space.' },
    { title: 'Faster replenishment', body: 'Replace manual analysis with recommendations and clear approval thresholds.' },
    { title: 'Balance the network', body: 'Optimise across stores, warehouses, plants and pharmacies instead of one location at a time.' },
  ],
  editions: [
    { name: 'Retail', points: ['SKU and store-level forecasts', 'Store and warehouse transfers', 'Slow-mover and markdown alerts', 'Seasonal and promotion awareness'] },
    { name: 'Manufacturing', points: ['Raw material shortage prediction', 'BOM-aware planning', 'Supplier lead-time risk', 'Inter-plant balancing'] },
    { name: 'Healthcare', points: ['Medicine and consumable forecasts', 'Expiry and wastage alerts', 'Cross-facility transfers', 'Critical-item protection'] },
  ],
  queries: [
    'Which SKUs will stock out in Bengaluru stores next week?',
    'Show components at risk for next month’s production plan.',
    'List medicines expiring within 60 days across all pharmacies.',
    'Where can I transfer excess stock instead of reordering?',
  ],
  stack: ['Microsoft Azure', 'Microsoft Fabric', 'Data Factory', 'Fabric Data Science', 'Real-Time Analytics', 'Azure Machine Learning', 'Power BI', 'Microsoft Teams'],
};
