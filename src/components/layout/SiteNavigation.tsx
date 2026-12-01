import { NavLink, useLocation } from 'react-router'
import { mainNavigation } from '../../config/navigation'

export function SiteNavigation() {
  const { pathname } = useLocation()
  const inProjects = ['/case-studies', '/products'].includes(pathname)
  return (
    <nav aria-label="Main navigation" className="portfolio-nav mx-auto w-full max-w-2xl rounded-3xl border border-line bg-surface p-1.5 shadow-sm sm:w-fit sm:rounded-full">
      <ul className="grid grid-cols-2 gap-1 min-[440px]:grid-cols-3 sm:flex sm:flex-wrap sm:justify-center">
        {mainNavigation.map(({ path, label }) => (
          <li key={path}>
            <NavLink to={path} end={path !== '/writing'} className={({ isActive }) => `flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive || (path === '/projects' && inProjects) ? 'bg-soft text-ink shadow-sm' : 'text-muted hover:bg-soft hover:text-ink'}`}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
