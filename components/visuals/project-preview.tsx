import { ArrowRight } from 'lucide-react'
import type { Project } from '@/lib/content/types'

function TechnicalArt({project}:{project:Project}){
 const type=project.slug
 return <div className={'technical-art art-'+type} aria-hidden="true">
   {type==='speaker-verification' ? <div className="wave-display">{Array.from({length:45},(_,i)=><i key={i} style={{'--h':(16+Math.abs(Math.sin(i*.79)*Math.cos(i*.19))*75)+'%','--delay':(i*.035)+'s'} as React.CSSProperties}/>)}</div> :
   type==='network-analyzer' ? <div className="packet-display">{[0,1,2,3,4].map(i=><div key={i} className="packet-line">{[0,1,2,3,4,5].map(j=><i key={j} style={{'--delay':((i+j)*.13)+'s'} as React.CSSProperties}/>)}</div>)}</div> :
   type==='railbook' ? <div className="rail-display"><div className="rail-axis"/>{[0,1,2,3,4].map(i=><div className="rail-stop" key={i}><i/><span>{['Search','Availability','Seat','Booking','Confirm'][i]}</span></div>)}</div> :
   type==='university-erp' ? <div className="erp-display">{['Student','Instructor','Admin'].map(v=><div key={v}>{v}</div>)}<i/><b>Service layer</b><i/><b>H2 database</b></div> :
   null}
   <div className="technical-art-corner" />
 </div>
}

export function ProjectPreview({ project }: { project: Project }) {
  return project.image ? (
    <figure className="project-visual">
      <div className="screenshot-frame"><img src={project.image} alt={project.imageAlt ?? project.title} loading="lazy" /></div>
      <figcaption>{project.imageCaption}</figcaption>
    </figure>
  ) : (
    <figure className="project-visual diagram">
      <TechnicalArt project={project}/>
      <div className="diagram-flow">
        {project.flow.map((part, i) => <div key={part} className="diagram-step">
          {i > 0 && <ArrowRight size={14} aria-hidden="true" />}
          <span>{part}</span>
        </div>)}
      </div>
      <figcaption>Technical illustration, not an application screenshot.</figcaption>
    </figure>
  )
}
