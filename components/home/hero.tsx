import { person, socialLinks, resume } from '@/lib/content/person'
import { Action } from '@/components/site/primitives'
import { ContourBackground } from '@/components/visuals/contour-background'
import { ArrowDown } from 'lucide-react'
export function Hero(){
 return <section className="hero cinematic-hero" aria-labelledby="hero-title">
  <ContourBackground/>
  <div className="hero-grid container-x">
   <div className="hero-main">
    <p className="hero-kicker label-mono rise-in"><span className="status-dot"/> IIIT Delhi · B.Tech 2024–2028</p>
    <h1 id="hero-title" className="hero-name"><span className="name-mask"><span>Faizan</span></span><span className="name-mask"><span>Chaudhry<span className="hero-period">.</span></span></span></h1>
    <p className="hero-intro rise-in">{person.intro}</p>
    <div className="flex flex-wrap items-center gap-3 rise-in hero-ctas">
      <Action href="/#work" icon="down">Explore projects</Action>
      <Action href="/#contact" variant="outline">Contact</Action>
      {resume.viewHref&&<Action href={resume.viewHref} variant="outline" external>CV</Action>}
    </div>
   </div>
  </div>
  <div className="hero-foot container-x">
    <a href="#work" className="scroll-link" data-target><span className="scroll-arrow"><ArrowDown size={19}/></span><span>Scroll to explore</span></a>
    <div className="hero-socials">{socialLinks.map(l=><a key={l.label} href={l.href} target="_blank" rel="noreferrer" data-target>{l.label} ↗</a>)}<a href={person.emailHref} data-target>Email ↗</a></div>
  </div>
 </section>
}
