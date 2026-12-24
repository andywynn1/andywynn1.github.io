import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import Picture from '../shared/Picture'
import type { Experience } from '../../types/content'

export default function ExperienceCard({ entry }: { entry: Experience }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const dates = [entry.start, entry.end].filter(Boolean).join(' – ') || 'Dates coming soon'
  return (
    <article className="bg-cream text-ink">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
        className="group flex min-h-28 w-full items-stretch text-left">
        <Picture src={entry.logo} alt="" fallback={entry.organization.split(' ')[0]} fit="contain" className="ml-3 aspect-square w-20 shrink-0 self-center sm:w-24" />
        <span className="flex-1 p-4 transition-[padding] group-hover:pl-7">
          <span className="meta block text-coral">{dates}</span>
          <span className="mt-1 block font-display text-2xl">{entry.organization}</span>
          <span className="block">{entry.role}</span>
        </span>
        <span className="flex w-14 items-center justify-center border-l border-navy group-hover:bg-tan">
          <Plus aria-hidden className={`transition-transform ${open ? 'rotate-45' : ''}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="border-t border-navy bg-white p-5">
              {entry.location && <p className="meta">{entry.location}</p>}
              {entry.summary && <p className="mt-2">{entry.summary}</p>}
              {entry.contributions.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {entry.contributions.map((c) => <li key={c}>{c}</li>)}
                </ul>
              )}
              {!entry.summary && !entry.contributions.length && <p className="mt-2">Details coming soon.</p>}
              {entry.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="meta mr-4 mt-3 inline-block underline">{l.label}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}
