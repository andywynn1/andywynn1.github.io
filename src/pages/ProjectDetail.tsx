import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Picture from '../components/shared/Picture'
import { disciplines, projectsFor } from '../data'

const Section = ({ title, show, children }: { title: string; show: unknown; children: ReactNode }) =>
  show ? (
    <section className="grid gap-2 border-t border-tan/50 py-6 md:grid-cols-[14rem_1fr]">
      <h2 className="text-2xl">{title}</h2>
      <div>{children}</div>
    </section>
  ) : null

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>
)

export default function ProjectDetail() {
  const { slug } = useParams()
  const from = (useLocation().state as { tab?: string } | null)?.tab
  const p = disciplines.flatMap((d) => projectsFor(d.id)).find((x) => x.slug === slug)
  const tab = from ?? p?.disciplines[0] ?? disciplines[0].id
  useEffect(() => { if (p) document.title = `${p.title} | Andrew's Archive` }, [p])

  return (
    <div>
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-6">
        <Link to={`/portfolio?tab=${tab}`} className="meta inline-flex items-center gap-2 bg-cream px-4 py-2 text-navy hover:bg-tan">
          <ArrowLeft size={14} aria-hidden /> Back to portfolio
        </Link>
        <h1 tabIndex={-1} data-page-title className="mt-6 text-5xl outline-none sm:text-6xl">{p?.title ?? 'Project not found'}</h1>
        {p && (
          <>
            <Picture src={p.image} alt={p.title} fallback={p.placeholder ? 'Coming Soon' : p.title} className="my-6 aspect-[2/1] w-full" />
            <Section title="Overview" show={p.overview || p.description}><p>{p.overview || p.description}</p></Section>
            <Section title="Problem" show={p.problem}><p>{p.problem}</p></Section>
            <Section title="Contributions" show={p.contributions.length}><List items={p.contributions} /></Section>
            <Section title="Implementation" show={p.implementation}><p>{p.implementation}</p></Section>
            <Section title="Tools" show={p.technologies.length}><List items={p.technologies} /></Section>
            <Section title="Results" show={p.results.length}><List items={p.results} /></Section>
            <Section title="Gallery" show={p.gallery.length}>
              <div className="grid gap-3 sm:grid-cols-2">
                {p.gallery.map((src) =>
                  /\.(mp4|webm)$/.test(src)
                    ? <video key={src} src={`${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`} controls className="w-full" />
                    : <Picture key={src} src={src} alt={`${p.title} photo`} fallback="Image missing" className="w-full" />)}
              </div>
            </Section>
            <Section title="Links" show={p.github || p.externalLinks.length}>
              {[...(p.github ? [{ label: 'GitHub', url: p.github }] : []), ...p.externalLinks].map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="meta mr-4 underline">{l.label}</a>
              ))}
            </Section>
          </>
        )}
      </main>
    </div>
  )
}
