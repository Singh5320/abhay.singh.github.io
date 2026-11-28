import { NavLink } from 'react-router'
import { navigation } from '../../config/navigation'

export function SiteNavigation() {
  return (
    <nav aria-label="Main navigation">
      <ul className="grid grid-cols-2 gap-1 min-[360px]:grid-cols-3 sm:flex sm:flex-wrap">
        {navigation.map(({ path, label }) => (
          <li key={path}>
            <NavLink to={path} end={path === '/'} className={({ isActive }) => `flex min-h-11 items-center justify-center rounded-control px-3 py-2 text-sm font-medium sm:justify-start ${isActive ? 'bg-ink text-surface' : 'text-muted hover:bg-soft hover:text-ink'}`}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
