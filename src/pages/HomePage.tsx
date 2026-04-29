import { FeaturedProjects } from '../components/sections/FeaturedProjects'
import { HeroSection } from '../components/sections/HeroSection'
import { RecruiterCta } from '../components/sections/RecruiterCta'
import { SkillsSnapshot } from '../components/sections/SkillsSnapshot'
import { Seo } from '../components/seo/Seo'

const HomePage = () => {
  return (
    <div className="container page-flow">
      <Seo
        title="Home"
        description="Recruiter-focused analytics portfolio featuring finance valuation, BI dashboards, and data operations case studies."
      />
      <HeroSection />
      <SkillsSnapshot />
      <FeaturedProjects />
      <RecruiterCta />
    </div>
  )
}

export default HomePage
