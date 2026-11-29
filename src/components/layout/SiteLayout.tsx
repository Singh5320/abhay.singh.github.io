import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { navigation } from '../../config/navigation'
import { Container } from '../ui/Container'
import { SiteNavigation } from './SiteNavigation'

export function SiteLayout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    const label = navigation.find((item) => item.path === pathname)?.label ?? 'Page not found'
    document.title = `${label} | Product Management Portfolio`
    if (previousPath.current !== pathname) {
      main.current?.focus()
      window.scrollTo({ top: 0, behavior: 'instant' })
      previousPath.current = pathname
    }
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); main.current?.focus() }}>Skip to content</a>
      <header>
        <Container className="py-6 sm:py-8">
          <SiteNavigation />
        </Container>
      </header>
      <Container className="flex flex-1 flex-col">
        <div className={pathname === '/' ? 'flex flex-1 flex-col' : 'flex flex-1 flex-col overflow-hidden rounded-shell border border-line bg-surface shadow-shell'}>
          <div className={pathname === '/' ? 'hidden' : 'flex min-h-20 flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line bg-soft/50 px-6 py-4 sm:px-10'}>
            <Link to="/" className="inline-flex min-h-11 items-center text-base font-semibold tracking-tight">Product Management Portfolio</Link>
            <span className="text-sm text-muted">In progress</span>
          </div>
          <main id="main-content" ref={main} tabIndex={-1} className={pathname === '/' ? 'flex-1 py-4 focus:outline-none sm:py-8' : 'flex-1 px-6 py-10 focus:outline-none sm:px-10 sm:py-14 lg:px-14'}>
            <Outlet />
          </main>
        </div>
      </Container>
      <footer>
        <Container className="py-6 text-center text-sm leading-relaxed text-muted">Portfolio in progress. Content coming soon.</Container>
      </footer>
    </div>
  )
}
