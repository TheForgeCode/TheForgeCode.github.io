export const person = {
  name: 'Faizan Chaudhry',
  role: 'Computer Science and Social Sciences undergraduate',
  institution: 'IIIT Delhi',
  email: 'faizan24211@iiitd.ac.in',
  emailHref: 'mailto:faizan24211@iiitd.ac.in',
  intro: 'I study computer science and social sciences at IIIT Delhi. My projects explore systems, machine learning, computer vision and interactive software.'
}
export const socialLinks = [
  {label:'GitHub',display:'TheForgeCode',href:'https://github.com/TheForgeCode'},
  {label:'LinkedIn',display:'Faizan Chaudhry',href:'https://www.linkedin.com/in/faizan-chaudhry-cs/'}
]
export const resume = { viewHref: '', downloadHref: '' } // Add the URL or /resume.pdf when available.
export const research = {
  title: "Cognitive Depth and Difficulty Calibration of LLM-Generated Questions for Assessing Students' Conceptual Understanding",
  context: 'COM301 course research, IIIT Delhi | November 2026 | Unpublished team study',
  description: 'A within-subjects study of 61 participants comparing uncalibrated, calibrated and human-reviewed AI-assisted questions. The study used Bloom’s Taxonomy, difficulty constraints and curriculum coverage, with Python and SciPy for statistical analysis.',
  finding: 'No significant accuracy difference was observed across question sets. Calibrated questions showed a positive confidence-score association (Spearman ρ = 0.358, p = 0.0046).',
  paper: '', poster: '' // Add approved public URLs.
}
export const homeSections = [
  {id:'work',label:'Work'}, {id:'research',label:'Research'}, {id:'skills',label:'Skills'}, {id:'about',label:'About'}, {id:'contact',label:'Contact'}
] as const
