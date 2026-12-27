import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { disciplines } from '../../data'
import Picture from '../shared/Picture'
import type { Project } from '../../types/content'

export default function ProjectCard({ project: p, tab }: { project: Project; tab: string }) {
  const starred = p.featured.includes(tab)
  return (
    <Link to={`/portfolio/${p.slug}`} state={{ tab }}
      className={`group relative block bg-cream text-ink transition-transform hover:-translate-y-1 focus-visible:-translate-y-1`}>
      <Picture src={p.image} alt="" fallback={p.placeholder ? 'Coming Soon' : p.title}
        className="aspect-[4/3] w-full" />
      {starred && (
        <span className="absolute left-3 top-3 bg-coral p-2 text-white">
          <Star size={18} fill="currentColor" aria-label="Featured" />
        </span>
      )}
      <div className="border-t border-navy p-4 group-hover:bg-tan/40">
        <p className="meta text-coral">{[p.disciplines.map((id) => disciplines.find((d) => d.id === id)?.label).join(' / '), p.year].filter(Boolean).join(' · ')}</p>
        <h3 className="mt-1 text-2xl">{p.title}</h3>
        <p className="mt-1 text-sm">{p.description}</p>
        {p.technologies.length > 0 && <p className="meta mt-2">{p.technologies.join(', ')}</p>}
      </div>
    </Link>
  )
}
