import { homeSections } from '@/lib/content/person'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { SectionDial } from '@/components/interaction/section-dial'
import { MotionReveal } from '@/components/interaction/motion-reveal'
import { Hero } from '@/components/home/hero'
import { WorkSection } from '@/components/home/work-section'
import { TechDivider } from '@/components/home/tech-divider'
import { ResearchSection } from '@/components/home/research-section'
import { SkillsSection } from '@/components/home/skills-section'
import { AboutSection } from '@/components/home/about-section'
import { ResumeSection } from '@/components/home/resume-section'
import { ContactSection } from '@/components/home/contact-section'
export default function HomePage() {
  return <><SiteHeader/><main id="main"><Hero/><WorkSection/><ResearchSection/><TechDivider/><SkillsSection/><AboutSection/><ResumeSection/><ContactSection/></main><SiteFooter/><SectionDial sections={homeSections}/><MotionReveal/></>
}
