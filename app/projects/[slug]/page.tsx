import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects,getProject,getAdjacentProjects } from '@/lib/content/projects'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { ProjectPreview } from '@/components/visuals/project-preview'
import { Action } from '@/components/site/primitives'

export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const p=getProject((await params).slug);return p?{title:p.title,description:p.summary}:{}}
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
 const p=getProject((await params).slug);if(!p)notFound()
 const {prev,next}=getAdjacentProjects(p.slug)
 return <><SiteHeader/><main id="main" className="container-x detail-page">
   <Link href="/#work" data-target className="back-link">← All projects</Link>
   <header className="detail-header rise-in"><p className="label-mono text-signal-hi">{p.category}</p><h1>{p.title}</h1><p>{p.summary}</p><div className="detail-meta"><span>{p.role}</span><span>{p.stack.join(' · ')}</span></div><div className="flex gap-3 flex-wrap"><Action href={p.github} external>GitHub</Action>{p.live&&<Action href={p.live} external variant="outline">Live demo</Action>}</div></header>
   <ProjectPreview project={p}/>
   <div className="detail-body">{p.details.map(d=><section key={d.title}><h2>{d.title}</h2><p>{d.text}</p></section>)}</div>
   {p.gallery?.map(g=><figure className="project-visual detail-gallery" key={g.src}><img src={g.src} alt={g.alt}/><figcaption>{g.caption}</figcaption></figure>)}
   <nav className="detail-nav" aria-label="More projects">{prev?<Link href={'/projects/'+prev.slug+'/'}>← {prev.title}</Link>:<span/>}{next&&<Link href={'/projects/'+next.slug+'/'}>{next.title} →</Link>}</nav>
 </main><SiteFooter/></>
}
