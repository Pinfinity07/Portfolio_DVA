import { Seo } from '../components/seo/Seo'
import { profile } from '../content/profile'

const ContactPage = () => {
  return (
    <div className="container page-flow">
      <Seo
        title="Contact"
        description="Contact Manan Bansal for data analytics and finance analytics internship opportunities."
      />

      <section className="section-block contact-panel">
        <p className="eyebrow">Recruiter Contact</p>
        <h1 className="detail-title">Reach out for internship opportunities</h1>
        <p className="hero-copy">
          Fastest response channel is email. Professional links are listed below
          for profile verification and project review.
        </p>

        <ul className="contact-list">
          <li>
            <span>Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <span>LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {profile.linkedin}
            </a>
          </li>
          <li>
            <span>GitHub</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.github}
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}

export default ContactPage
