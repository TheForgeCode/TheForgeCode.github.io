import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/content/projects'
import { ProjectPreview } from '@/components/visuals/project-preview'

export function WorkSection() {
  return <section id="work" className="container-x section-space work-exhibition" aria-labelledby="work-title">
    <div className="section-heading" data-reveal><h2 id="work-title">Selected work<span className="heading-dot">.</span></h2><span className="label-mono text-faint">{projects.length} projects</span></div>
    <div className="exhibition-grid">
      {projects.map((p,i) => <article key={p.slug} data-reveal className={'exhibit '+(i<2?'exhibit-feature':'exhibit-compact')}>
        <Link href={'/projects/'+p.slug+'/'} className="project-cover group" aria-label={'Read about '+p.title}><ProjectPreview project={p}/><span className="cover-open"><ArrowUpRight size={21}/></span></Link>
        <div className="project-content">
          <p className="label-mono text-signal-hi">{p.category}</p>
          <h3><Link href={'/projects/'+p.slug+'/'} data-target>{p.title}</Link></h3>
          <p className="project-summary">{p.summary}</p>
          <p className="project-stack">{p.stack.join(' · ')}</p>
          <div className="project-actions">
            <Link data-target href={'/projects/'+p.slug+'/'}>Explore project <ArrowUpRight size={16}/></Link>
            <a data-target href={p.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
            {p.live && <a data-target href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14}/></a>}
          </div>
        </div>
      </article>)}
    </div>
  </section>
}
