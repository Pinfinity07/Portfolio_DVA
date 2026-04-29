import type { SkillCategory } from '../types/portfolio'

export const skillCategories: SkillCategory[] = [
  {
    id: 'analytics-finance',
    label: 'Analytics & Finance',
    items: [
      'Financial Ratio Analysis',
      'DCF Valuation',
      'Sensitivity Analysis',
      'Trend Analysis',
      'Hypothesis Testing',
      'ANOVA',
      'KPI Design',
      'Common-Size Statements',
      'WACC',
      'Terminal Value Estimation',
    ],
  },
  {
    id: 'programming-tools',
    label: 'Programming & Tools',
    items: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Excel (Power Query, Pivot Tables)',
      'Tableau Public',
      'Jupyter Notebook',
      'Git',
      'GitHub',
    ],
  },
  {
    id: 'data-workflows',
    label: 'Data Workflows',
    items: [
      'Data Cleaning',
      'ETL Pipeline Design',
      'Exploratory Data Analysis',
      'Dashboarding',
      'Insight Communication',
      'Data Integrity Validation',
    ],
  },
  {
    id: 'soft-skills',
    label: 'Soft Skills',
    items: [
      'Analytical Thinking',
      'Structured Communication',
      'Project Leadership',
      'Attention to Detail',
    ],
  },
]
