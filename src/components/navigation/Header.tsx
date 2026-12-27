import { Icon } from '@iconify/react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation, profile } from '../../data'
import '../shared/icons'

const headerLinks = ['email', 'linkedin', 'instagram']
  .flatMap((id) => profile.contact.filter((c) => c.id === id && c.url))

/** The one top bar for the whole site. Section buttons appear once you leave the homepage. */
export default function Header() {
  const home = useLocation().pathname === '/'
  return (
    <header className="sticky top-0 z-30 border-b border-navy bg-ivory text-navy">
      <div className="flex min-h-14 flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 sm:gap-x-5 sm:px-8">
        <Link to="/" className="font-display text-xl">{profile.siteName}</Link>
        <span className="meta hidden sm:inline">{profile.tagline}</span>
        {!home && (
          <nav aria-label="Primary" className="order-last flex w-full max-w-full gap-1 overflow-x-auto lg:order-none lg:ml-auto lg:w-auto">
            {navigation.map((item) => (
              <NavLink key={item.id} to={item.path}
                className={({ isActive }) =>
                  `meta shrink-0 border border-navy px-2 py-2 transition-[padding,background-color] duration-200 sm:px-4 sm:hover:px-7 sm:focus-visible:px-7 ${isActive ? 'bg-navy text-ivory' : 'bg-cream hover:bg-tan'}`
                }>
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
        <div className={`ml-auto flex gap-1 ${home ? '' : 'lg:ml-0'}`}>
          {headerLinks.map((c) => (
            <a key={c.id} href={c.url} target="_blank" rel="noreferrer" aria-label={c.label} title={c.label}
              className="flex size-8 items-center justify-center bg-navy text-ivory hover:bg-coral sm:size-9">
              <Icon icon={c.icon} width="20" height="20" aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
