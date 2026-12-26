import { motion } from 'motion/react'
import { useSearchParams } from 'react-router-dom'
import SectionPage from '../components/layout/SectionPage'
import ProjectCard from '../components/portfolio/ProjectCard'
import { disciplines, profile, projectsFor } from '../data'
import { asset } from '../components/shared/asset'

export default function Portfolio() {
  const [params, setParams] = useSearchParams()
  const active = disciplines.find((d) => d.id === params.get('tab')) ?? disciplines[0]
  return (
    <SectionPage id="portfolio">
      <div role="group" aria-label="Disciplines" className="flex gap-1 overflow-x-auto border-b-4 border-cream p-1 pb-0">
        {disciplines.map((d) => (
          <button key={d.id} type="button" aria-pressed={d.id === active.id}
            onClick={() => setParams({ tab: d.id }, { replace: true })}
            className={`meta shrink-0 border border-b-0 border-cream px-5 py-3 transition-[padding] hover:px-7 ${d.id === active.id ? 'bg-cream text-navy' : ''}`}>
            {d.label}
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl">{active.name}</h2>
        {profile.resume ? (
          <span className="flex gap-2">
            <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="meta border border-coral bg-coral px-4 py-3 text-white">View resume</a>
            <a href={asset(profile.resume)} download className="meta border border-cream px-4 py-3">Download</a>
          </span>
        ) : (
          <span className="meta border border-dashed border-cream px-4 py-3">Resume coming soon</span>
        )}
      </div>
      {projectsFor(active.id).length === 0 && <p className="meta mt-4">Nothing here yet.</p>}
      <motion.div key={active.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
        className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projectsFor(active.id).map((p) => <ProjectCard key={p.id} project={p} tab={active.id} />)}
      </motion.div>
    </SectionPage>
  )
}
