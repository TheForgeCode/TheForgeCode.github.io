import { research } from '@/lib/content/person'
export function ResearchSection() {
  return <section id="research" className="container-x section-space">
    <div className="section-heading" data-reveal><h2>Academic research</h2></div>
    <div className="research-content" data-reveal>
      <p className="label-mono text-faint">{research.context}</p>
      <h3>{research.title}</h3><p>{research.description}</p><p>{research.finding}</p>
      <div className="project-actions">{research.paper && <a data-target href={research.paper}>Paper ↗</a>}{research.poster && <a data-target href={research.poster}>Poster ↗</a>}</div>
    </div>
  </section>
}
