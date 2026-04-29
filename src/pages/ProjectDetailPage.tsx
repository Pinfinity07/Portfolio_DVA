import { Link, Navigate, useParams } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { MetricList } from '../components/ui/MetricList'
import { projects } from '../content/projects'

const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  return (
    <div className="container page-flow">
      <Seo
        title={project.title}
        description={`${project.subtitle} Tools: ${project.tools.join(', ')}.`}
      />

      <section className="section-block project-detail-head">
        <Link to="/projects" className="text-link muted-link">
          Back to all projects
        </Link>
        <p className="domain-pill">{project.domain}</p>
        <h1 className="detail-title">{project.title}</h1>
        <p className="hero-copy">{project.subtitle}</p>
      </section>

      <section className="detail-grid">
        <article className="section-block">
          <h2>Business problem</h2>
          <p>{project.problem}</p>
        </article>

        <article className="section-block">
          <h2>Approach</h2>
          <ul className="detail-list">
            {project.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </article>

        <article className="section-block">
          <h2>Outcomes</h2>
          <ul className="detail-list">
            {project.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </article>

        <article className="section-block">
          <h2>Metrics</h2>
          <MetricList metrics={project.metrics} />
        </article>
      </section>

      {project.assets.length > 0 || project.links ? (
        <section className="section-block">
          {project.assets.length > 0 ? <h2>Assets</h2> : null}
          {project.assets.length > 0 ? (
            <div className="asset-grid">
              {project.assets.map((asset) => (
                <figure key={asset.url} className="asset-card">
                  <img src={asset.url} alt={asset.caption ?? `${project.title} visual`} />
                  <figcaption>
                    <span>{asset.type}</span>
                    <p>{asset.caption ?? 'Case-study visual asset.'}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}

          {project.links ? (
            <div className="external-links">
              {project.links.github ? (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="text-link">
                  GitHub Repository
                </a>
              ) : null}
              {project.links.tableau ? (
                <a href={project.links.tableau} target="_blank" rel="noreferrer" className="text-link">
                  Tableau Dashboard
                </a>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  )
}

export default ProjectDetailPage
