import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    slug: 'adani-total-gas-dcf-sensitivity',
    title: 'Adani Total Gas Ltd - DCF & Sensitivity Analysis',
    subtitle:
      'Built an intrinsic valuation model to stress-test assumptions and surface downside risk signals.',
    domain: 'Finance Analytics',
    tools: ['Python', 'Excel', 'Financial Modeling'],
    problem:
      'Market pricing and intrinsic fundamentals showed a wide gap, making it difficult to frame valuation confidence for decision-makers.',
    approach: [
      'Modeled discounted cash flows using scenario-based cash flow assumptions and terminal value estimation.',
      'Created a two-variable sensitivity matrix across WACC and terminal growth to map valuation volatility.',
      'Audited operating and balance-sheet trends to attach qualitative risk notes to the numeric outcome.',
    ],
    outcomes: [
      'Produced a valuation narrative that linked assumptions to business risk rather than presenting a single-point estimate.',
      'Flagged structural concerns around margin pressure, declining ROE, elevated leverage, and weak liquidity.',
    ],
    metrics: [
      { label: 'Intrinsic Equity Estimate', value: '2,456.69 Cr' },
      { label: 'Market Reference', value: '601' },
      { label: 'Sensitivity Dimensions', value: 'WACC x terminal growth' },
    ],
    assets: [],
  },
  {
    slug: 'adani-ports-vs-pipavav-financial-analysis',
    title: 'Adani Ports & SEZ vs Gujarat Pipavav - Financial Analysis',
    subtitle:
      'Compared four years of consolidated financial performance to benchmark operating quality and valuation signals.',
    domain: 'Business Intelligence',
    tools: ['Excel', 'Data Modeling'],
    problem:
      'Recruiters and stakeholders needed a clean side-by-side view of port business quality, but source data was fragmented across periods and statement formats.',
    approach: [
      'Consolidated FY22-FY25 statement data into a normalized comparison model.',
      'Calculated liquidity, efficiency, profitability, and valuation indicators to detect structural advantages.',
      'Benchmarked both firms against industry anchors to avoid isolated ratio interpretation.',
    ],
    outcomes: [
      'Identified contrasting risk profiles: Adani showed tighter liquidity while retaining strong profitability momentum.',
      'Confirmed Pipavav operating strength in receivables and inventory turnover with conservative liquidity buffers.',
    ],
    metrics: [
      { label: 'Historical Coverage', value: '4 fiscal years (FY22-FY25)' },
      { label: 'Ratios Computed', value: '15+' },
      { label: 'Adani Current Ratio', value: '1.46 -> 0.90' },
      { label: 'Adani Net Margin', value: '25.6% -> 34.2%' },
      { label: 'Pipavav DSO', value: '16 days' },
      { label: 'Pipavav Avg Current Ratio vs Industry', value: '3.44 vs 2.01' },
    ],
    assets: [],
  },
  {
    slug: 'healthops-hospital-operations-optimization',
    title: 'HealthOps Analytics - Hospital Operations Optimization',
    subtitle:
      'Unified multi-facility data to identify cost drivers and improve operational access visibility.',
    domain: 'Business Intelligence',
    tools: ['Python', 'Pandas', 'Tableau'],
    problem:
      'Operations teams lacked a unified dataset and statistically validated explanation of what drove patient treatment cost variance.',
    approach: [
      'Merged and cleaned datasets from three facilities into a single analytics-ready model.',
      'Ran ANOVA testing to isolate statistically significant cost drivers.',
      'Designed an Operational Access Index and published a multi-view dashboard for leaders.',
    ],
    outcomes: [
      'Converted disconnected operational data into one decision surface for clinicians and administrators.',
      'Prioritized diagnosis-focused interventions after proving diagnosis as the dominant cost factor.',
    ],
    metrics: [
      { label: 'Records Unified', value: '24,000+' },
      { label: 'Facilities Combined', value: '3' },
      { label: 'ANOVA Significance', value: 'p < 0.001' },
      { label: 'Dashboard Type', value: 'Multi-view Tableau' },
    ],
    assets: [
      {
        type: 'dashboard',
        url: '/Executive_Overview.png',
        caption: 'Executive overview dashboard for hospital operations analysis.',
      },
    ],
    links: {
      github: 'https://github.com/Pinfinity07/SectionB_G11_HealthOps_Analytics',
      tableau:
        'https://public.tableau.com/app/profile/manan.bansal3820/viz/DvaCapstone2/ExecutiveOverview?publish=yes',
    },
  },
  {
    slug: 'retail-transaction-revenue-data-quality',
    title: 'Retail Transaction Analytics - Revenue & Data Quality Analysis',
    subtitle:
      'Improved dataset integrity and surfaced high-impact return behavior in a transaction-heavy retail model.',
    domain: 'Data Operations',
    tools: ['Excel', 'Power Query'],
    problem:
      'Raw transaction data contained quality issues that obscured true revenue and return patterns across categories.',
    approach: [
      'Built a repeatable Power Query cleaning pipeline with validation checks for nulls, duplicates, and malformed entries.',
      'Modeled product, payment, and return dimensions for flexible pivot-style analysis.',
      'Published an interactive slicer dashboard for non-technical reviewers.',
    ],
    outcomes: [
      'Delivered a trusted dataset that supported consistent revenue and return reporting.',
      'Exposed category-level return risk to focus corrective action on high-loss segments.',
    ],
    metrics: [
      { label: 'Records Cleaned', value: '10,000+' },
      { label: 'Dataset Cleanliness', value: '100%' },
      { label: 'Total Revenue Identified', value: '$911M+' },
      { label: 'Highest Return Category', value: 'Headphones' },
    ],
    assets: [
      {
        type: 'dashboard',
        url: '/finance_analysis.jpeg',
        caption: 'Retail transaction analytics dashboard with revenue and return insights.',
      },
    ],
    links: {
      github: 'https://github.com/Pinfinity07/Financial-Transaction-Analytics',
    },
  },
]

const slugSet = new Set<string>()

projects.forEach((project) => {
  if (slugSet.has(project.slug)) {
    throw new Error(`Duplicate project slug found: ${project.slug}`)
  }

  if (project.metrics.length < 2) {
    throw new Error(`Project ${project.slug} must include at least two metrics.`)
  }

  slugSet.add(project.slug)
})

export const featuredProjectSlugs = [
  'adani-total-gas-dcf-sensitivity',
  'healthops-hospital-operations-optimization',
] as const
