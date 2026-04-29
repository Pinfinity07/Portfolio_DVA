import { skillCategories } from '../../content/skills'
import { SectionHeading } from '../ui/SectionHeading'

export const SkillsSnapshot = () => {
  return (
    <section className="section-block">
      <SectionHeading
        eyebrow="Capabilities"
        title="Skill snapshot for analytics internships"
        description="Built around finance analysis, BI, and reproducible data workflows."
      />

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article className="skill-group" key={category.id}>
            <h3>{category.label}</h3>
            <ul>
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
