export type ProjectDomain =
  | 'Finance Analytics'
  | 'Business Intelligence'
  | 'Data Operations'

export type SkillLabel =
  | 'Analytics & Finance'
  | 'Programming & Tools'
  | 'Data Workflows'
  | 'Soft Skills'

export interface Profile {
  name: string
  headline: string
  summary: string
  email: string
  linkedin: string
  github: string
  resumeUrl: string
  phonePublic: false
}

export interface SkillCategory {
  id: string
  label: SkillLabel
  items: string[]
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface ProjectAsset {
  type: 'image' | 'chart' | 'dashboard'
  url: string
  caption?: string
}

export interface ProjectLinks {
  github?: string
  tableau?: string
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  domain: ProjectDomain
  tools: string[]
  problem: string
  approach: string[]
  outcomes: string[]
  metrics: ProjectMetric[]
  assets: ProjectAsset[]
  links?: ProjectLinks
}
