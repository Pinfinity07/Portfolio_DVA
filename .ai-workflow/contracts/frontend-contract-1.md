# frontend-contract-1.md

## Overview
Build a startup-premium, recruiter-focused portfolio website for Manan Bansal using Vite + React + TypeScript. The site must convert resume data into credible, metrics-first case studies and strong recruiter CTAs.

## Product Intent
- Target audience: Recruiters only
- Positioning: Data Analytics + Finance Analytics internship candidate
- Theme: Dark-only (v1)
- Exclusions: No personal story section, no blog, no certifications section
- Deployment target: Vercel

## Architecture (High-Level)

```mermaid
graph TB
    R[Recruiter] --> H[Home]
    H --> S[Skills Snapshot]
    H --> FP[Featured Projects]
    H --> CTA[Contact CTA]
    H --> RV[Resume View + Download]
    FP --> PL[Projects Index]
    PL --> PD[Project Detail]
    CTA --> M[Email]
    CTA --> L[LinkedIn]
    CTA --> G[GitHub]
```

```mermaid
flowchart LR
    Content[Typed Content Files] --> Components[Reusable React Components]
    Components --> Routes[Home / Projects / Project Detail / Resume / Contact]
    Routes --> SEO[Meta + OG + JSON-LD]
    SEO --> Deploy[Vercel]
```

## Route Contracts
- `/` Home: hero, summary, skill snapshot, featured projects, CTA
- `/projects` projects listing with filters
- `/projects/:slug` case-study detail
- `/resume` web resume + PDF download
- `/contact` email + LinkedIn + GitHub

## Data Contracts

### Profile
- `name: string`
- `headline: string`
- `summary: string`
- `email: string`
- `linkedin: string`
- `github: string`
- `resumeUrl: string`
- `phonePublic: false`

### SkillCategory
- `id: string`
- `label: "Analytics & Finance" | "Programming & Tools" | "Data Workflows" | "Soft Skills"`
- `items: string[]`

### Project
- `slug: string` (unique)
- `title: string`
- `subtitle: string`
- `domain: "Finance Analytics" | "Business Intelligence" | "Data Operations"`
- `tools: string[]`
- `problem: string`
- `approach: string[]`
- `outcomes: string[]`
- `metrics: Array<{ label: string; value: string }>`
- `assets: Array<{ type: "image" | "chart" | "dashboard"; url: string; caption?: string }>`
- `links?: { github?: string; tableau?: string }`

## Validation Rules
- Every project includes at least **2 measurable metrics**
- Every project includes tools + business outcome
- `slug` uniqueness enforced
- No placeholder/lorem text

## UI/UX Constraints
- Dark-only theme
- Startup-premium visual quality
- Recruiter-first information hierarchy
- Tight copy and scannable sections
- Subtle motion only
- Phone number hidden in public UI

## Non-Functional Requirements
- Lighthouse target >= 90 on Home (Performance, Accessibility, SEO)
- Semantic headings and keyboard-friendly interactions
- SEO per page (title/description/OG), plus Person JSON-LD
- Responsive layout (mobile/tablet/desktop)

## Content to Implement (from resume)

### Identity
- Name: Manan Bansal
- Email: mananbansal238@gmail.com
- LinkedIn: https://linkedin.com/in/manan-bansal-747918323
- GitHub: https://github.com/Pinfinity07

### Headline
Data Analytics candidate with hands-on experience in financial valuation, comparative company analysis, and business intelligence dashboards.

### Education
- Newton School of Technology & Rishihood University
- B.Tech in Computer Science & Artificial Intelligence
- CGPA: 8.3/10
- Aug 2024 – Aug 2028

### Skills
1) Analytics & Finance:
- Financial Ratio Analysis, DCF Valuation, Sensitivity Analysis, Trend Analysis, Hypothesis Testing, ANOVA, KPI Design, Common-Size Statements, WACC, Terminal Value Estimation

2) Programming & Tools:
- Python, Pandas, NumPy, Matplotlib, Seaborn, Excel (Power Query, Pivot Tables), Tableau Public, Jupyter Notebook, Git, GitHub

3) Data Workflows:
- Data Cleaning, ETL Pipeline Design, EDA, Dashboarding, Insight Communication, Data Integrity Validation

4) Soft Skills:
- Analytical Thinking, Structured Communication, Project Leadership, Attention to Detail

### Projects
#### 1) Adani Total Gas Ltd – DCF & Sensitivity Analysis
- Tools: Python, Excel, Financial Modeling
- Domain: Finance Analytics
- Metrics/highlights:
  - Intrinsic equity value estimate ~2,456.69 Cr vs market reference 601
  - Sensitivity matrix across WACC and terminal growth
  - Risk flags: margin pressure, declining ROE, elevated leverage, weak liquidity

#### 2) Adani Ports & SEZ vs Gujarat Pipavav – Financial Analysis
- Tools: Excel, Data Modeling
- Domain: Data & Visual Analytics
- Metrics/highlights:
  - 4 years (FY22–FY25) consolidated data across both firms
  - 15+ ratios across Liquidity/Efficiency/Profitability/Valuation
  - Adani Current Ratio 1.46 -> 0.90, Net Margin 25.6% -> 34.2%, EPS to 51.2
  - Pipavav DSO 16 days, RTR 22x, ROA 13.5%
  - Avg Current Ratio (Pipavav) 3.44 vs industry 2.01; Adani ROCE 42.7% vs industry 11.8%

#### 3) HealthOps Analytics – Hospital Operations Optimization
- Tools: Python, Pandas, Tableau
- Domain: BI / Healthcare Analytics
- Metrics/highlights:
  - Unified 24,000+ records across 3 facilities
  - ANOVA: diagnosis primary cost driver (p < 0.001)
  - Built Operational Access Index
  - Published multi-view Tableau dashboard

#### 4) Retail Transaction Analytics – Revenue & Data Quality Analysis
- Tools: Excel, Power Query
- Domain: Data Analytics
- Metrics/highlights:
  - Cleaned 10,000+ records to 100% clean dataset
  - Identified $911M+ total revenue
  - Highest return-rate category: Headphones
  - Interactive slicer-based dashboard (Year/Product/Payment/Return Status)

## Suggested Directory Structure
```txt
DVA_PORTFOLIO/
  public/
    resume.pdf
    og-image.png
  src/
    app/
      App.tsx
      router.tsx
    pages/
      HomePage.tsx
      ProjectsPage.tsx
      ProjectDetailPage.tsx
      ResumePage.tsx
      ContactPage.tsx
    components/
      layout/
      sections/
      ui/
    content/
      profile.ts
      skills.ts
      projects.ts
    types/
      portfolio.ts
    styles/
      globals.css
```

## ADRs

### ADR-001: Vite + React + TypeScript
- Context: Fast iteration, portfolio scale, typed maintainability
- Decision: Use Vite + React + TS
- Consequences: Simpler than Next.js; SEO handled with SPA best practices

### ADR-002: Static content-first architecture
- Context: No CMS requirement, content is known and stable
- Decision: Keep data in typed local content modules
- Consequences: Fast performance and easy maintenance; manual content updates

### ADR-003: Dark-only theme in v1
- Context: User preference + premium visual direction
- Decision: Implement dark-only UI
- Consequences: Reduced complexity, stronger visual consistency

## Acceptance Criteria
1. Vite React TS app created and runs locally
2. All routes implemented with polished, consistent dark UI
3. Resume content accurately represented and structured
4. All four projects available as detailed case studies
5. Recruiter CTAs clear and functioning
6. Ready for Vercel deployment
