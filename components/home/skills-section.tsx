import { skillCategories } from '@/lib/content/skills'
export function SkillsSection() {
  return <section id="skills" className="container-x section-space">
    <div className="section-heading" data-reveal><h2>Skills & tools</h2></div>
    <div className="skills-grid" data-reveal>
      {skillCategories.map(c=><div key={c.id}><h3>{c.label}</h3><p>{c.items.join(' · ')}</p></div>)}
    </div>
  </section>
}
