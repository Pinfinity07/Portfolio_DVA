export interface SeoConfig {
  title: string
  description: string
  path: string
}

const siteName = 'Manan Bansal | Analytics Portfolio'
const siteUrl = 'https://manan-bansal-portfolio.vercel.app'
const defaultImage = '/og-image.png'

const ensureMetaTag = (selector: string, attrs: Record<string, string>) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    Object.entries(attrs).forEach(([key, value]) => {
      element?.setAttribute(key, value)
    })
    document.head.appendChild(element)
  }

  return element
}

const upsertMeta = (name: string, content: string, property = false) => {
  const selector = property
    ? `meta[property="${name}"]`
    : `meta[name="${name}"]`
  const attrs: Record<string, string> = property
    ? { property: name }
    : { name }
  const element = ensureMetaTag(selector, attrs)
  element.setAttribute('content', content)
}

const upsertLink = (rel: string, href: string) => {
  const selector = `link[rel="${rel}"]`
  let element = document.head.querySelector<HTMLLinkElement>(selector)

  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }

  element.setAttribute('href', href)
}

export const applySeo = ({ title, description, path }: SeoConfig) => {
  const fullTitle = `${title} | ${siteName}`
  const canonicalUrl = `${siteUrl}${path}`

  document.title = fullTitle
  upsertMeta('description', description)
  upsertMeta('og:title', fullTitle, true)
  upsertMeta('og:description', description, true)
  upsertMeta('og:type', 'website', true)
  upsertMeta('og:url', canonicalUrl, true)
  upsertMeta('og:image', `${siteUrl}${defaultImage}`, true)
  upsertMeta('twitter:card', 'summary_large_image')
  upsertMeta('twitter:title', fullTitle)
  upsertMeta('twitter:description', description)
  upsertMeta('twitter:image', `${siteUrl}${defaultImage}`)
  upsertLink('canonical', canonicalUrl)
}

export const getPersonJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Manan Bansal',
  url: siteUrl,
  jobTitle: 'Data Analytics & Finance Analytics Internship Candidate',
  email: 'mailto:mananbansal238@gmail.com',
  sameAs: [
    'https://linkedin.com/in/manan-bansal-747918323',
    'https://github.com/Pinfinity07',
  ],
  knowsAbout: [
    'Financial Valuation',
    'Business Intelligence',
    'Data Operations',
    'Dashboard Analytics',
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Newton School of Technology & Rishihood University',
  },
})
