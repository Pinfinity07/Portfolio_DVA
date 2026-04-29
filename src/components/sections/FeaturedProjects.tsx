import { Link } from 'react-router-dom'
import { featuredProjectSlugs, projects } from '../../content/projects'
import { MetricList } from '../ui/MetricList'
import { SectionHeading } from '../ui/SectionHeading'

const featuredProjects = projects.filter((project) =>
  featuredProjectSlugs.includes(project.slug as (typeof featuredProjectSlugs)[number]),
)

export const FeaturedProjects = () => {
  return (
    <section className="section-block">
      <SectionHeading
        eyebrow="Featured Work"
        title="Metric-first case studies"
        description="Each project highlights business outcome, analysis method, and measurable impact."
      />

      <div className="project-stack">
        {featuredProjects.map((project) => (
          <article className="project-card" key={project.slug}>
            <div className="project-card-head">
              <p className="domain-pill">{project.domain}</p>
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
            </div>
            <MetricList metrics={project.metrics.slice(0, 3)} />
            <Link to={`/projects/${project.slug}`} className="text-link">
              Open full case study
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
