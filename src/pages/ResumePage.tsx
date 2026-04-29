import { Seo } from '../components/seo/Seo'
import { profile, education } from '../content/profile'
import { projects } from '../content/projects'
import { skillCategories } from '../content/skills'

const ResumePage = () => {
  return (
    <div className="container page-flow">
      <Seo
        title="Resume"
        description="Web resume with downloadable PDF for Manan Bansal, analytics and finance internship candidate."
      />

      <section className="section-block resume-header">
        <div>
          <p className="eyebrow">Resume</p>
          <h1 className="detail-title">{profile.name}</h1>
          <p className="hero-copy">{profile.headline}</p>
        </div>

        <a href={profile.resumeUrl} className="button button-primary" download>
          Download PDF Resume
        </a>
      </section>

      <section className="detail-grid">
        <article className="section-block">
          <h2>Education</h2>
          <p>{education.institution}</p>
          <p>{education.degree}</p>
          <p>CGPA: {education.cgpa}</p>
          <p>{education.duration}</p>
        </article>

        <article className="section-block">
          <h2>Core skills</h2>
          {skillCategories.map((category) => (
            <div key={category.id} className="resume-skill-group">
              <h3>{category.label}</h3>
              <p>{category.items.join(' - ')}</p>
            </div>
          ))}
        </article>
      </section>

      <section className="section-block">
        <h2>Project highlights</h2>
        <ul className="detail-list">
          {projects.map((project) => (
            <li key={project.slug}>
              <strong>{project.title}:</strong> {project.subtitle}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default ResumePage
