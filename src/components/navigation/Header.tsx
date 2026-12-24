import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation, profile } from '../../data'

/** The one top bar for the whole site. Section buttons appear once you leave the homepage. */
export default function Header() {
  const home = useLocation().pathname === '/'
  return (
    <header className="sticky top-0 z-30 border-b border-navy bg-ivory text-navy">
      <div className="flex min-h-14 flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2 sm:px-8">
        <Link to="/" className="font-display text-xl">{profile.siteName}</Link>
        <span className="meta">{profile.tagline}</span>
        {!home && (
          <nav aria-label="Primary" className="flex max-w-full gap-1 overflow-x-auto lg:ml-auto">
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
      </div>
    </header>
  )
}
