import { person, socialLinks } from '@/lib/content/person'
export function ContactSection() {
  return <section id="contact" className="container-x section-space">
    <div className="section-heading" data-reveal><h2>Contact</h2></div>
    <p className="text-subtle">Open to discussing projects, research opportunities and internships.</p>
    <div className="contact-links" data-reveal><a href={person.emailHref} data-target>{person.email}</a>{socialLinks.map(l=><a key={l.label} href={l.href} target="_blank" rel="noreferrer" data-target>{l.label} ↗</a>)}</div>
  </section>
}
