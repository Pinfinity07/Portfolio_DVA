import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { SectionHeading } from '../components/ui/SectionHeading'
import { projects } from '../content/projects'
import type { ProjectDomain } from '../types/portfolio'

const allDomains = ['All', ...new Set(projects.map((project) => project.domain))] as const

const ProjectsPage = () => {
  const [activeDomain, setActiveDomain] = useState<(typeof allDomains)[number]>('All')

  const filteredProjects = useMemo(() => {
    if (activeDomain === 'All') {
      return projects
    }

    return projects.filter((project) => project.domain === (activeDomain as ProjectDomain))
  }, [activeDomain])

  return (
    <div className="container page-flow">
      <Seo
        title="Projects"
        description="Explore four case studies across finance analytics, business intelligence, and data operations."
      />

      <section className="section-block">
        <SectionHeading
          eyebrow="Project Index"
          title="Recruiter-first project library"
          description="Filter by domain to quickly review methods, tools, and measurable outcomes."
        />

        <div className="filter-row" role="group" aria-label="Project domain filter">
          {allDomains.map((domain) => (
            <button
              className={domain === activeDomain ? 'filter-chip is-active' : 'filter-chip'}
              key={domain}
              onClick={() => setActiveDomain(domain)}
              type="button"
            >
              {domain}
            </button>
          ))}
        </div>

        <div className="listing-grid">
          {filteredProjects.map((project) => (
            <article className="listing-card" key={project.slug}>
              <p className="domain-pill">{project.domain}</p>
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
              <ul className="tool-list" aria-label="Tools used">
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <Link className="text-link" to={`/projects/${project.slug}`}>
                Read case study
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
