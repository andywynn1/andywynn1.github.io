import { Icon, addCollection } from '@iconify/react'
import SectionPage from '../components/layout/SectionPage'
import { asset } from '../components/shared/asset'
import { profile } from '../data'
import icons from '../data/icons.json'

// Bundled so these show without a network call. Other Iconify names load online.
icons.forEach((set) => addCollection(set as unknown as Parameters<typeof addCollection>[0]))

export default function Contact() {
  return (
    <SectionPage id="contact">
      <ul className="mx-auto grid max-w-3xl gap-x-6 gap-y-2 bg-cream p-4 text-ink sm:grid-cols-2 sm:p-6">
        {profile.contact.filter((c) => c.value && c.url).map((c) => (
          <li key={c.id} className="min-w-0 sm:first:col-span-2">
            <a href={c.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 p-2 hover:bg-tan/40">
              <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden bg-navy text-ivory group-hover:bg-coral">
                {c.image
                  ? <img src={asset(c.image)} alt="" className="size-full object-cover" />
                  : <Icon icon={c.icon} width="28" height="28" aria-hidden />}
              </span>
              <span className="min-w-0">
                <span className="meta block text-coral">{c.label}</span>
                <span className="block break-words">{c.value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </SectionPage>
  )
}
