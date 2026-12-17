export type Project = {
  slug: string
  title: string
  category: string
  summary: string
  stack: string[]
  role: string
  github: string
  live?: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  gallery?: { src: string; alt: string; caption: string }[]
  flow: string[]
  details: { title: string; text: string }[]
}
