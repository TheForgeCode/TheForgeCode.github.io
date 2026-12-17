import { resume } from '@/lib/content/person'
export function ResumeSection() {
  if (!resume.viewHref) return null
  return <section id="resume" className="container-x section-space"><div className="section-heading"><h2>CV</h2></div><a href={resume.viewHref} data-target>View CV ↗</a>{resume.downloadHref && <a href={resume.downloadHref} download>Download PDF</a>}</section>
}
