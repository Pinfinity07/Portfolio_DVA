import { Link } from 'react-router-dom'
import { profile } from '../../content/profile'

export const HeroSection = () => {
  return (
    <section className="hero-panel">
      <h1>{profile.headline}</h1>
      <p className="hero-copy">{profile.summary}</p>
      <div className="hero-actions">
        <Link to="/projects" className="button button-primary">
          Review Case Studies
        </Link>
        <Link to="/resume" className="button button-secondary">
          View Resume
        </Link>
      </div>
    </section>
  )
}
