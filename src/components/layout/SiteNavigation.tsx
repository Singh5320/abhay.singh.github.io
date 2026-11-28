import { NavLink } from 'react-router'
import { navigation } from '../../config/navigation'

export function SiteNavigation() {
  return (
    <nav aria-label="Main navigation" className="mx-auto w-full max-w-2xl rounded-3xl border border-line bg-surface p-1.5 shadow-sm sm:w-fit sm:rounded-full">
      <ul className="grid grid-cols-2 gap-1 min-[360px]:grid-cols-3 sm:flex sm:flex-wrap sm:justify-center">
        {navigation.map(({ path, label }) => (
          <li key={path}>
            <NavLink to={path} end={path === '/'} className={({ isActive }) => `flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-ink text-surface shadow-sm' : 'text-muted hover:bg-soft hover:text-ink'}`}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
