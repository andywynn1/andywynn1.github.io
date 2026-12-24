import type { ReactNode } from 'react'

interface Props { anchor: ReactNode; children: ReactNode; flip?: boolean }

/** The poster strip: a visual anchor at one end, details beside it. */
export default function Band({ anchor, children, flip = false }: Props) {
  return (
    <section className={`flex flex-col border border-navy bg-cream text-ink sm:w-[88%] ${flip ? 'sm:ml-auto sm:flex-row-reverse' : 'sm:flex-row'}`}>
      <div className="flex min-h-32 items-stretch sm:w-48 sm:shrink-0">{anchor}</div>
      <div className="flex-1 p-5">{children}</div>
    </section>
  )
}
