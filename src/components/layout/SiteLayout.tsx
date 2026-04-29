import { NavLink, Outlet } from 'react-router-dom'
import { profile } from '../../content/profile'
import { PersonJsonLd } from '../seo/PersonJsonLd'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
]

export const SiteLayout = () => {
  return (
    <div className="shell">
      <PersonJsonLd />
      <header className="topbar">
        <div className="container topbar-inner">
          <NavLink to="/" className="brand" aria-label="Go to homepage">
            <strong>{profile.name}</strong>
          </NavLink>

          <nav className="main-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'nav-link is-active' : 'nav-link'
                }
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>{profile.name} - Data Analytics and Finance Analytics Candidate</p>
          <a href={`mailto:${profile.email}`} className="footer-email">
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
