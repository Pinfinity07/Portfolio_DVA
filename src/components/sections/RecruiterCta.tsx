import { Link } from 'react-router-dom'
import { profile } from '../../content/profile'

export const RecruiterCta = () => {
  return (
    <section className="cta-panel">
      <h2>Ready for data analytics and finance analytics internship interviews</h2>
      <p>
        Reach out directly for project walkthroughs, valuation model deep-dives,
        or BI dashboard demonstrations.
      </p>
      <div className="cta-actions">
        <a href={`mailto:${profile.email}`} className="button button-primary">
          Email me
        </a>
        <Link to="/contact" className="button button-secondary">
          Contact Links
        </Link>
      </div>
    </section>
  )
}
