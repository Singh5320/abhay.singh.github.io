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
      <header className="border-b border-line bg-surface">
        <Container className="py-6 sm:py-8">
          <Link to="/" className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight">Product Management Portfolio</Link>
          <div className="mt-4"><SiteNavigation /></div>
        </Container>
      </header>
      <main id="main-content" ref={main} tabIndex={-1} className="flex-1 focus:outline-none">
        <Container className="py-12 sm:py-16"><Outlet /></Container>
      </main>
      <footer className="border-t border-line">
        <Container className="py-6 text-sm leading-relaxed text-muted">Portfolio in progress. Content coming soon.</Container>
      </footer>
    </div>
  )
}
