import { person,socialLinks } from '@/lib/content/person'
export function SiteFooter() {
 return <footer className="site-footer"><div className="container-x flex flex-wrap justify-between gap-4"><span>{person.name} · IIIT Delhi</span><div className="flex gap-5">{socialLinks.map(l=><a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</div></div></footer>
}
