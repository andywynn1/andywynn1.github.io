import ExperienceCard from '../components/experience/ExperienceCard'
import SectionPage from '../components/layout/SectionPage'
import { experience } from '../data'

const groups = [['professional', 'Professional'], ['technical', 'Technical'], ['research', 'Research']] as const

export default function ExperiencePage() {
  return (
    <SectionPage id="experience">
      <div className="space-y-10">
        {groups.map(([id, title]) => (
          <section key={id} className="grid gap-3 lg:grid-cols-[14rem_1fr]">
            <h2 className="border-t-8 border-cream pt-2 text-3xl">{title}</h2>
            <div className="space-y-3">
              {experience.filter((e) => e.group === id).map((e) => <ExperienceCard key={e.id} entry={e} />)}
            </div>
          </section>
        ))}
      </div>
    </SectionPage>
  )
}
