export interface ContactLink {
  id: string; label: string; value: string; url: string
  /** Iconify name, e.g. "mdi:email". `image` (a path under public/) replaces it. */
  icon: string; image?: string
}
export interface Profile {
  siteName: string; name: string; tagline: string; intro: string
  portrait: string; resume: string; contact: ContactLink[]
}
export interface NavItem {
  id: string; label: string; path: string; note: string; image: string; focus: string
}
export interface Education {
  school: string; program: string; graduation: string; details: string[]; logo: string
}
export interface Homepage {
  currently: {
    label: string; featuredId: string; nextId: string; nextLabel: string
  }
  education: { label: string }
  personal: { label: string; caption: string; albums: { title: string; artist: string; artwork: string }[] }
}
export type ExperienceGroup = 'professional' | 'technical' | 'research'
export interface Link { label: string; url: string }
export interface Experience {
  id: string; organization: string; role: string; group: ExperienceGroup
  start: string; end: string; location: string; summary: string
  contributions: string[]; logo: string; links: Link[]
}
export interface Discipline { id: string; label: string; name: string }
export interface Project {
  id: string; slug: string; title: string; description: string; overview: string
  problem: string; disciplines: string[]; /** Disciplines where this project is starred and pinned first. */
  featured: string[]; year: string; image: string
  technologies: string[]; contributions: string[]; implementation: string
  results: string[]; gallery: string[]; github: string; externalLinks: Link[]
  placeholder: boolean
}
export interface Interest { id: string; title: string; text: string; image: string; focus?: string }
