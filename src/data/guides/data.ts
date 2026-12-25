import type { Guide } from './types';

const D = '2026-12-24';
const DATA = { href: '/services/data-ai', name: 'Data and AI' };
const PRICES = { name: 'Azure Retail Prices API, Microsoft Fabric, Central India, in INR (Microsoft)', url: 'https://learn.microsoft.com/en-us/rest/api/cost-management/retail-prices/azure-retail-prices' };
const LIC = { name: 'Microsoft Fabric licences (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/fabric/enterprise/licenses' };
const PBI = { name: 'Power BI pricing, India (Microsoft)', url: 'https://www.microsoft.com/en-in/power-platform/products/power-bi/pricing' };

export const DATA_GUIDES: Guide[] = [
  {
    slug: 'what-is-microsoft-fabric',
    title: 'What is Microsoft Fabric? A plain-English guide',
    metaTitle: 'What Is Microsoft Fabric? Uses, Parts and India Pricing',
    metaDescription: 'Microsoft Fabric explained simply: what it does, its main parts, how it differs from Power BI, what it costs in India and when a business needs it.',
    topic: 'Data and Fabric',
    tags: ['microsoft fabric', 'what is microsoft fabric', 'what is microsoft fabric used for', 'microsoft fabric architecture'],
    published: D, updated: D, service: DATA,
    answer: 'Microsoft Fabric is a single online platform for collecting, storing, processing and reporting on company data. It brings data pipelines, a data lake, data warehousing, data science, real-time analytics and Power BI together, all working on one shared copy of your data called OneLake. You pay for one pool of computing power instead of for separate tools.',
    body: `
## What is Fabric used for?

Most companies keep data in several places: Tally or SAP for finance, a CRM for sales, Excel for almost everything else. Before Fabric, joining them meant buying and connecting a pipeline tool, a storage service, a warehouse and a reporting tool.

Fabric puts those jobs in one place. Typical uses are:

- One daily sales and stock view across every branch
- Finance reports that refresh themselves instead of being rebuilt each month
- Forecasting demand from past sales
- Live monitoring of machines, deliveries or payments
- Clean, governed data for AI tools to use

## The main parts of Microsoft Fabric

| Part | What it does | Who uses it |
| OneLake | Stores all the data once | Everyone, in the background |
| Data Factory | Brings data in from other systems | Data engineers |
| Data Engineering | Cleans and reshapes large data with Spark | Data engineers |
| Data Warehouse | Stores structured data for SQL queries | Analysts |
| Data Science | Builds and runs machine learning models | Data scientists |
| Real-Time Intelligence | Handles live streams and alerts | Operations teams |
| Databases | Runs operational databases inside Fabric | Developers |
| Power BI | Turns data into reports | Business users |

Microsoft's documentation also lists industry solutions and Fabric IQ, which was in preview in December 2026.

## How the pieces fit together

Picture a retailer with 40 stores. Data Factory copies each night's bills from the store system into OneLake. A notebook removes duplicates and fixes product codes. The warehouse holds clean tables of sales, stock and stores. Power BI shows the owner which items will run out this week.

Each step reads the same stored data. Nobody emails a file, and no team keeps its own version.

### Lakehouse or warehouse?

Use a **lakehouse** when data is large, messy or partly unstructured and your team knows Python or Spark. Use a **warehouse** when the data is structured and your team knows SQL. Many companies clean data in a lakehouse and serve it from a warehouse.

## What does Microsoft Fabric cost in India?

You rent capacity, measured in capacity units. In the Central India region each unit costs ₹18.58 an hour on pay-as-you-go. The smallest size, F2, has two units and costs about ₹27,000 for a full month, or about ₹16,100 a month on a one-year reservation.

{{fabric-calc}}

You can pause a pay-as-you-go capacity when nobody needs it. The full table and the licence traps are in our [Fabric pricing guide for India](/blog/microsoft-fabric-pricing-india).

## Is Fabric the same as Power BI?

No. Power BI is the reporting part of Fabric. If you only need dashboards on data that is already clean, Power BI alone may be enough. We compare them in [Microsoft Fabric vs Power BI](/blog/microsoft-fabric-vs-power-bi).

## Do you need Fabric?

You probably do if two or more of these are true:

1. Reports pull from three or more systems.
2. Someone spends days every month joining Excel files.
3. Power BI refreshes are slow or fail often.
4. You plan to use AI on company data.

You probably do not if you have one main system, a few reports and fewer than about 20 report users. Start with [Power BI Pro](/blog/power-bi-pro-price-india) and grow later.

> Start small. Pick one question the business asks every week, build it properly on an F2 capacity, and expand only when people use it. That is how we run [data projects](/services/data-ai).
`,
    faqs: [
      { q: 'What is Microsoft Fabric in simple words?', a: 'It is one online platform where a company can collect data from its systems, clean it, store it once and build reports or AI on top of it.' },
      { q: 'Is Microsoft Fabric free?', a: 'There is a free licence and a free trial, but regular use needs a paid capacity. The smallest is F2.' },
      { q: 'When was Microsoft Fabric launched?', a: 'Microsoft announced it in preview in May 2023 and made it generally available in November 2023.' },
      { q: 'Do I need to know coding to use Fabric?', a: 'Not for everything. Reports, dataflows and many pipelines are visual. Data engineering and data science use SQL, Python or Spark.' },
      { q: 'Does Fabric replace Azure Synapse and Data Factory?', a: 'It covers most of the same work in one product, and Microsoft puts its new analytics features there. Existing Synapse and Data Factory services continue to run.' },
    ],
    sources: [{ name: 'What is Microsoft Fabric? (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview' }, PRICES],
    related: ['microsoft-fabric-pricing-india', 'microsoft-fabric-vs-power-bi', 'power-bi-pro-price-india'],
  },
  {
    slug: 'microsoft-fabric-pricing-india',
    title: 'Microsoft Fabric pricing in India, in rupees',
    metaTitle: 'Microsoft Fabric Pricing in India: F2 to F64 in Rupees',
    metaDescription: 'Microsoft Fabric capacity prices for Central India in rupees, F2 to F64, pay-as-you-go and reserved, with a calculator and the F64 break-even point.',
    topic: 'Data and Fabric',
    tags: ['microsoft fabric pricing', 'microsoft fabric cost', 'microsoft fabric license cost', 'microsoft fabric capacity pricing'],
    published: D, updated: D, service: DATA,
    answer: 'Microsoft Fabric costs ₹18.58 per capacity unit per hour in the Central India region on pay-as-you-go. An F2 capacity running all month is about ₹27,100, and an F64 is about ₹8.68 lakh. A one-year reservation cuts that by about 40%, to roughly ₹16,100 for F2 and ₹5.16 lakh for F64. Storage and Power BI licences are extra, and so is GST.',
    body: `
## Fabric capacity prices for Central India

| Size | Pay-as-you-go, per hour | Full month | One-year reservation, per month |
| F2 | ₹37 | ₹27,129 | ₹16,135 |
| F4 | ₹74 | ₹54,259 | ₹32,270 |
| F8 | ₹149 | ₹1,08,518 | ₹64,541 |
| F16 | ₹297 | ₹2,17,036 | ₹1,29,081 |
| F32 | ₹595 | ₹4,34,071 | ₹2,58,163 |
| F64 | ₹1,189 | ₹8,68,142 | ₹5,16,325 |

We worked these out from Microsoft's public Azure price list in December 2026, using 730 hours a month. They exclude GST. Microsoft updates its rupee prices, so check before you sign.

{{fabric-calc}}

## The three things you pay for

1. **Capacity.** The computing power in the table above, shared by every Fabric workload.
2. **Storage.** OneLake storage is about ₹2.32 per GB per month, so 500 GB costs about ₹1,160.
3. **Power BI licences.** On any size below F64, everyone who creates or views Power BI reports needs a paid licence. [Power BI Pro is ₹1,165 per user](/blog/power-bi-pro-price-india).

The third item surprises people most. A company with 80 report viewers on an F8 pays ₹93,200 a month in Pro licences, which is more than the reserved capacity itself.

## When does F64 pay for itself?

From F64 upwards, people with a free licence can view reports. Authors still need Pro. So the question is how many viewers you have.

- On a one-year reservation, F64 costs about the same as **443 Pro licences**.
- On pay-as-you-go running all month, it costs about the same as **745 Pro licences**.

Below those numbers, a small capacity plus Pro licences is cheaper, unless your workloads need the power of an F64 anyway.

## Pausing saves more than you expect

Pay-as-you-go capacity can be paused. An F2 that runs 10 hours a day for 22 working days costs about ₹8,200 a month, less than a third of the full price and about half the reserved price. The catch is that reports stored on that capacity do not open while it is paused.

As a rule, reserve a capacity that serves daily reports, and pause the one used for development.

## How to pick a size

1. Start with the free trial and run your real workload.
2. Install the Capacity Metrics app and look at the peaks.
3. Buy pay-as-you-go for the first month or two.
4. Reserve only when usage is steady.

> Spikes are smoothed. Fabric spreads heavy jobs over time, so a short nightly load does not need a large capacity. Many teams buy two sizes too big because they plan for the peak.

If you want a second opinion before you commit, our [data team](/services/data-ai) can size it from your own numbers.
`,
    faqs: [
      { q: 'How much does Microsoft Fabric cost per month in India?', a: 'The smallest capacity, F2, is about ₹27,100 a month on pay-as-you-go if it runs all the time, or about ₹16,100 a month on a one-year reservation, before GST, in Central India.' },
      { q: 'Is there a free version of Microsoft Fabric?', a: 'Microsoft offers a free trial capacity and a free per-user licence. The free licence alone does not include computing capacity for company workloads.' },
      { q: 'Do I still need Power BI Pro with Fabric?', a: 'Report authors do. Viewers also need Pro on any capacity smaller than F64. From F64 upwards, viewers can use the free licence.' },
      { q: 'Can I pause Microsoft Fabric to save money?', a: 'Yes, on pay-as-you-go. Compute charges stop while it is paused, but storage is still billed and content on that capacity is unavailable.' },
    ],
    sources: [PRICES, LIC, PBI],
    related: ['what-is-microsoft-fabric', 'power-bi-pro-price-india', 'microsoft-fabric-vs-power-bi'],
  },
  {
    slug: 'microsoft-fabric-vs-power-bi',
    title: 'Microsoft Fabric vs Power BI: what is the difference?',
    metaTitle: 'Microsoft Fabric vs Power BI: Difference and Which to Pick',
    metaDescription: 'Power BI makes reports. Microsoft Fabric prepares the data behind them and includes Power BI. See the differences, India costs and when to upgrade.',
    topic: 'Data and Fabric',
    tags: ['microsoft fabric vs power bi', 'power bi vs fabric', 'what is microsoft fabric vs power bi'],
    published: D, updated: D, service: DATA,
    answer: 'Power BI is a reporting tool: it connects to data and shows it in dashboards. Microsoft Fabric is the wider platform that collects, cleans and stores the data, and Power BI is one part of it. If your data is already in good shape, Power BI Pro at ₹1,165 per user is enough. If joining and cleaning data is the hard part, look at Fabric.',
    body: `
## Side by side

| | Power BI | Microsoft Fabric |
| Main job | Reports and dashboards | The whole data process, reports included |
| Stores raw company data | Only what each report model needs | Yes, in OneLake |
| Data cleaning | Power Query, per report | Pipelines, Spark, SQL and dataflows |
| Machine learning | Limited | Built in |
| Live data streams | Limited | Built in |
| How you pay | Per user | Per capacity, plus Pro for report authors |
| Entry cost in India | ₹1,165 per user per month | About ₹16,100 a month for a reserved F2 |
| Skills needed | Business analyst | Analyst plus some data engineering |

## They are not rivals

Fabric did not replace Power BI. It grew around it. Reports you build in Power BI today keep working, and the same report can later read its data from Fabric. Learning Power BI is never wasted.

## Stay with Power BI if

- You have one or two main data sources
- Each report model is under 1 GB, the limit on Pro
- Eight scheduled refreshes a day are enough
- One analyst can look after all the reports

## Move to Fabric when

- The same cleaning steps are copied across many reports
- Departments show different numbers for the same thing
- Refreshes are slow because reports pull from live systems
- You want forecasting or AI on the same data

The second point is the clearest signal. When sales and finance bring different revenue figures to a meeting, a better chart will not help. You need one trusted table behind both.

## What about Premium Per User?

There is a step in between. Power BI Premium Per User costs ₹1,995 a month and gives larger models and up to 48 refreshes a day. It suits a small group of heavy users. It does not include Fabric capacity, so it does not add the data engineering tools. See [Power BI prices in India](/blog/power-bi-pro-price-india).

## A sensible path

1. Build the first reports in Power BI Pro.
2. Agree on definitions for the ten numbers that matter most.
3. When cleaning work starts repeating, add a small Fabric capacity.
4. Move the shared tables there and point existing reports at them.

You keep every report and only change what sits underneath. Our [Data and AI service](/services/data-ai) follows this order for the same reason.
`,
    faqs: [
      { q: 'Is Microsoft Fabric replacing Power BI?', a: 'No. Power BI is the reporting part of Fabric and is still sold on its own through Pro and Premium Per User licences.' },
      { q: 'Can I use Power BI without Fabric?', a: 'Yes. Power BI Pro works by itself and suits many small and mid-sized companies.' },
      { q: 'Should I learn Power BI or Fabric first?', a: 'Start with Power BI. It teaches data modelling and DAX, which you use in Fabric too. Then add SQL and pipelines.' },
      { q: 'Does a Fabric capacity include Power BI Pro?', a: 'No. Report authors still need Pro. On F64 and larger, viewers do not.' },
    ],
    sources: [{ name: 'What is Microsoft Fabric? (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview' }, LIC, PBI],
    related: ['what-is-microsoft-fabric', 'microsoft-fabric-pricing-india', 'power-bi-pro-price-india'],
  },
  {
    slug: 'power-bi-pro-price-india',
    title: 'Power BI price in India: Free, Pro and Premium',
    metaTitle: 'Power BI Pro Price in India 2026: Free vs Pro vs Premium',
    metaDescription: 'Power BI Pro costs ₹1,165 and Premium Per User ₹1,995 a month in India. Compare what each licence allows and find the cheapest mix for your team.',
    topic: 'Data and Fabric',
    tags: ['power bi pro price in india', 'power bi license cost', 'power bi pro vs premium', 'is power bi free'],
    published: D, updated: D, service: { href: '/services/power-bi-consulting-services', name: 'Power BI consulting' },
    answer: 'Power BI Pro costs ₹1,165 per user per month in India and Premium Per User costs ₹1,995, both paid yearly and before GST. Power BI Desktop is free for building reports on your own computer. You need Pro to share reports with colleagues, and in most cases they need Pro to view them.',
    body: `
## Power BI licences compared

| | Free | Pro | Premium Per User |
| Price per user per month | ₹0 | ₹1,165 | ₹1,995 |
| With 18% GST | ₹0 | ₹1,375 | ₹2,354 |
| Build reports in Power BI Desktop | Yes | Yes | Yes |
| Share reports with colleagues | No | Yes | Yes, with other Premium users |
| Largest data model | 1 GB | 1 GB | 100 GB |
| Scheduled refreshes a day | 8 | 8 | 48 |

Prices are from Microsoft's India site, checked in December 2026.

## Is Power BI really free?

Building is free. Sharing is not. You can download Power BI Desktop, connect to your data and make as many reports as you like at no cost. The moment you want your manager to open the report in a browser, you both need Pro.

Some companies email the Desktop file around instead. It works for two people. After that you have ten versions, no refresh and no control over who sees salary data.

## Pro or Premium Per User?

Choose Pro unless you hit one of its limits. The usual reasons to upgrade are:

- The data model is larger than 1 GB after you have removed unused columns
- The business needs more than eight refreshes a day
- You need features such as deployment pipelines

Content in a Premium Per User workspace can only be opened by other Premium Per User licence holders. Moving one report there can mean upgrading everyone who reads it.

## What a team costs

| Team | Licences | Per month before GST |
| Small: 2 authors, 8 viewers | 10 Pro | ₹11,650 |
| Medium: 5 authors, 45 viewers | 50 Pro | ₹58,250 |
| Large: 20 authors, 600 viewers | F64 reserved plus 20 Pro | About ₹5.4 lakh |

The large team would pay about ₹7.2 lakh with Pro for everyone. That is why companies with roughly 450 or more viewers look at an F64 capacity, where viewers do not need a paid licence. The maths is in our [Fabric pricing guide](/blog/microsoft-fabric-pricing-india).

## Check what you already own

Microsoft 365 E5 includes Power BI Pro. If you are on E5, you may be paying twice. Look at the licence list in the admin centre before you buy.

## Three ways to lower the bill

1. **Remove inactive users.** The usage report shows who has not opened a report in 90 days.
2. **Fix the model before upgrading.** Dropping unused columns often brings a large model back under 1 GB.
3. **Send a summary instead of a login.** Someone who needs one number a week may only need a scheduled email.

Need help getting the reports themselves right? That is part of our [Data and AI service](/services/data-ai).
`,
    faqs: [
      { q: 'What is the price of Power BI Pro in India?', a: '₹1,165 per user per month, paid yearly, before GST. With 18% GST it is about ₹1,375.' },
      { q: 'Can I share Power BI reports with the free version?', a: 'Not with colleagues in the normal way. Sharing needs Pro, and viewers need Pro too unless the report sits on an F64 or larger capacity.' },
      { q: 'What is the difference between Power BI Pro and Premium Per User?', a: 'Premium Per User allows models up to 100 GB and 48 refreshes a day, against 1 GB and 8 refreshes on Pro. It costs ₹1,995 against ₹1,165 a month.' },
      { q: 'Does Microsoft 365 include Power BI?', a: 'Microsoft 365 E5 includes Power BI Pro. The Business Basic, Standard and Premium plans do not.' },
    ],
    sources: [PBI, LIC],
    related: ['microsoft-fabric-vs-power-bi', 'microsoft-fabric-pricing-india', 'what-is-microsoft-fabric'],
  },
  {
    slug: 'inventory-forecasting-methods',
    title: 'Inventory forecasting: formulas, methods and a worked example',
    metaTitle: 'Inventory Forecasting: Formula, Methods and Worked Example',
    metaDescription: 'How to forecast inventory: the reorder point and safety stock formulas, four forecasting methods, a worked example and when Excel stops being enough.',
    topic: 'AI',
    tags: ['inventory forecasting', 'inventory forecasting formula', 'demand forecasting methods', 'reorder point formula'],
    published: D, updated: D, service: { href: '/inventory-ai', name: 'Inventory Intelligence' },
    answer: 'Inventory forecasting estimates how much stock you will need and when to order it. The core formula is: reorder point = average daily sales × supplier lead time in days + safety stock. Safety stock covers the days when sales run high or the supplier is late. Start with a moving average, then add seasonality once you have a full year of data.',
    body: `
## The two formulas that matter

**Reorder point** = (average daily sales × lead time in days) + safety stock

**Safety stock** = Z × standard deviation of daily sales × square root of lead time

Z sets how often you accept running out. Use 1.28 for 90% service, 1.65 for 95% and 2.33 for 99%.

## Worked example

A shop sells an average of 40 units a day. Daily sales vary by a standard deviation of 12 units. The supplier takes 9 days, and the shop wants 95% availability.

1. Expected sales while waiting: 40 × 9 = **360 units**
2. Safety stock: 1.65 × 12 × 3 = **about 60 units**
3. Reorder point: 360 + 60 = **420 units**

When stock falls to 420, order more. If the supplier slips to 16 days, the same sum gives 640 + 79, or about 720 units. Late suppliers cost far more stock than most people expect.

## Four forecasting methods

| Method | How it works | Good for | Weak point |
| Moving average | Averages recent weeks | Steady items | Slow to notice a change |
| Exponential smoothing | Gives recent weeks more weight | Items with a gentle trend | Misses festivals |
| Seasonal model | Learns yearly patterns | Festive and weather-led items | Needs a year or more of history |
| Machine learning | Adds price, promotions, holidays and location | Thousands of items across stores | Needs clean data and monitoring |

Do not start at the bottom of the table. A moving average for every item, reviewed weekly, beats a clever model that nobody trusts.

## Why Indian demand is harder to predict

- **Festivals move.** Diwali falls in October one year and November the next, so comparing the same month misleads you. Compare weeks before the festival instead.
- **Regions differ.** Onam, Pongal, Durga Puja and Eid shift demand in different states.
- **Monsoon delays supply.** Add safety stock for lead time, not only for sales.
- **Stockouts hide demand.** If you sold zero because the shelf was empty, the forecast learns the wrong lesson. Mark those days and leave them out.

## How to measure accuracy

Add up the absolute errors for the period and divide by total actual sales. If you forecast 100, 80 and 60 but sold 90, 100 and 60, the errors are 10, 20 and 0. That is 30 ÷ 250, or 12%.

Track this by item group each month. Focus on the few items that bring most of your revenue, because a small gain there beats a big gain on slow movers.

## When Excel stops being enough

Excel is fine for a few hundred items in one location. It starts to fail when you have several warehouses, when one person owns the file, or when updating it takes longer than a day.

At that point the forecast should run on its own and flag only the exceptions. That is what our [Inventory Intelligence](/inventory-ai) does: it forecasts by item and location, suggests orders and transfers with the reasoning shown, and leaves the approval to your team.
`,
    faqs: [
      { q: 'What is the formula for inventory forecasting?', a: 'The most used one is reorder point = average daily sales × lead time in days + safety stock.' },
      { q: 'How do I calculate safety stock?', a: 'Multiply the service factor (1.65 for 95% availability) by the standard deviation of daily sales and by the square root of the lead time in days.' },
      { q: 'How much sales history do I need?', a: 'A moving average works with about three months. Seasonal models need at least one full year, and two or more is better.' },
      { q: 'What is the difference between demand forecasting and inventory forecasting?', a: 'Demand forecasting predicts what customers will buy. Inventory forecasting uses that prediction, plus lead times and current stock, to decide what to order and when.' },
    ],
    related: ['what-is-microsoft-fabric', 'ai-agents-for-business', 'power-bi-pro-price-india'],
  },
];
