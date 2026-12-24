import Band from '../components/layout/Band'
import SectionPage from '../components/layout/SectionPage'
import Picture from '../components/shared/Picture'
import { education, findExperience, homepage, interests, profile } from '../data'
import type { Experience } from '../types/content'

const when = (e: Experience) => [e.start, e.end].filter(Boolean).join(' – ') || 'Dates coming soon'

function Currently() {
  const c = homepage.currently
  const job = findExperience(c.featuredId)
  const next = findExperience(c.nextId)
  return (
    <section aria-label={c.label}>
      <div className="grid gap-3 md:grid-cols-[1fr_1.4fr_1.4fr]">
        {next && (
          <div className="flex flex-col bg-ivory p-4 text-ink">
            <p className="meta text-coral">{c.nextLabel}</p>
            <Picture src={next.logo} alt={next.organization} fallback={next.organization} fit="contain" className="mt-3 h-24 w-full" />
            <p className="meta mt-2">{next.start}</p>
          </div>
        )}
        {job && (
          <>
            <div className="bg-cream p-5 text-ink">
              <p className="meta text-coral">{c.label}</p>
              <h2 className="mt-2 text-2xl">{job.role} @ {job.organization}</h2>
              <p className="mt-3">{job.location || 'Location coming soon'}</p>
              <p className="meta mt-1">{when(job)}</p>
            </div>
            <Picture src={job.logo} alt={job.organization} fallback={job.organization} fit="contain" className="h-full max-h-56 min-h-44 w-full bg-white" />
          </>
        )}
      </div>
    </section>
  )
}

export default function About() {
  const { personal } = homepage
  return (
    <SectionPage id="about">
      <div className="space-y-10">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_2fr]">
          <Picture src={profile.portrait} alt={profile.name} fallback="Portrait" className="aspect-[4/5] w-full" />
          <div className="border-t-8 border-cream pt-4">
            <p className="meta text-coral">{profile.tagline}</p>
            <p className="mt-3 font-display text-3xl sm:text-4xl">{profile.intro}</p>
          </div>
        </div>
        <Currently />
        <div className="space-y-3">
          {education.map((s) => (
            <Band key={s.school} flip anchor={<Picture src={s.logo} alt={s.school} fallback="UMN" className="w-full" />}>
              <p className="meta text-coral">{homepage.education.label}</p>
              <h2 className="mt-2 text-2xl">{s.program}</h2>
              <p className="mt-1">{[s.school, s.graduation].filter(Boolean).join('. ')}</p>
              {s.details.map((d) => <p key={d}>{d}</p>)}
            </Band>
          ))}
          <section aria-label={personal.caption} className="grid gap-5 bg-cream p-4 text-ink md:grid-cols-[2fr_1fr] md:items-center">
            <div className="grid grid-cols-3 gap-3">
              {personal.albums.map((a) => (
                <Picture key={a.artwork} src={a.artwork} alt={`${a.title} ${a.artist} cover`.trim()}
                  fallback="Album art" className="aspect-square w-full" />
              ))}
            </div>
            <div>
              <p className="meta text-coral">{personal.caption}</p>
              <ul>
                {personal.albums.map((a) => (
                  <li key={a.artwork} className="border-b border-navy/30 py-3 last:border-0">
                    <p className="font-display text-2xl">{a.title || a.artist}</p>
                    {a.title && <p>{a.artist}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((i) => (
            <figure key={i.id} className="group bg-cream text-ink">
              <div className="overflow-hidden">
                <Picture src={i.image} alt={i.title} fallback={i.title} position={i.focus}
                  className="aspect-square w-full transition-transform duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="p-4">
                <h3 className="text-xl">{i.title}</h3>
                <p className="mt-1 text-sm">{i.text}</p>
              </figcaption>
            </figure>
          ))}
        </section>
      </div>
    </SectionPage>
  )
}
