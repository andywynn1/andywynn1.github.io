// The only place components read content from. Edit the .json files, not this.
import type {
  Discipline, Education, Experience, ExperienceGroup, Homepage, Interest,
  NavItem, Profile, Project,
} from '../types/content'
import educationJson from './education.json'
import experienceJson from './experience.json'
import homepageJson from './homepage.json'
import interestsJson from './interests.json'
import navigationJson from './navigation.json'
import profileJson from './profile.json'
import projectsJson from './projects.json'

export const profile: Profile = profileJson
export const navigation: NavItem[] = navigationJson
export const education: Education[] = educationJson
export const homepage: Homepage = homepageJson
export const interests: Interest[] = interestsJson

const groups: ExperienceGroup[] = ['professional', 'technical', 'research']

export const experience: Experience[] = experienceJson.map((entry) => {
  const group = groups.find((g) => g === entry.group)
  if (!group) throw new Error(`experience.json: "${entry.id}" has unknown group "${entry.group}"`)
  return { ...entry, group }
})

export const findExperience = (id: string) => experience.find((e) => e.id === id)

export const disciplines: Discipline[] = projectsJson.disciplines

/** A project as written in projects.json: only id, title and disciplines are required. */
type RawProject = Partial<Project> & Pick<Project, 'id' | 'title' | 'disciplines'>

function normalize(raw: RawProject): Project {
  const unknown = raw.disciplines.filter((d) => !disciplines.some((x) => x.id === d))
  if (unknown.length) {
    throw new Error(`projects.json: "${raw.id}" has unknown discipline "${unknown.join(', ')}"`)
  }
  return {
    slug: raw.id, description: '', overview: '', problem: '', year: '', image: '',
    technologies: [], contributions: [], implementation: '', results: [], gallery: [],
    github: '', externalLinks: [], placeholder: false,
    ...raw,
    tier: raw.tier === 'featured' ? 'featured' : 'standard',
  }
}

export const projects: Project[] = (projectsJson.projects as RawProject[]).map(normalize)

/** Featured first, then standard, then "Coming Soon" slots up to the configured count. */
export function projectsFor(disciplineId: string): Project[] {
  const real = projects
    .filter((p) => p.disciplines.includes(disciplineId))
    .sort((a, b) => Number(b.tier === 'featured') - Number(a.tier === 'featured'))
  const empty = Math.max(0, projectsJson.placeholdersPerDiscipline - real.length)
  const slots = Array.from({ length: empty }, (_, i) => {
    const n = String(real.length + i + 1).padStart(2, '0')
    return normalize({
      id: `${disciplineId}-slot-${n}`, title: `Project Slot ${n}`,
      description: 'Coming Soon', disciplines: [disciplineId], placeholder: true,
      // With no real projects yet, slot 01 holds the star.
      tier: real.length === 0 && i === 0 ? 'featured' : 'standard',
    })
  })
  return [...real, ...slots]
}
