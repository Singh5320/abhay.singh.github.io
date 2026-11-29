import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { navigation } from '../../config/navigation'
import { Container } from '../ui/Container'
import { SiteNavigation } from './SiteNavigation'

export function SiteLayout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)
  const [light, setLight] = useState(false)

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
    <div className={`portfolio-desktop flex min-h-dvh flex-col ${light ? 'light-theme' : ''}`}>
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); main.current?.focus() }}>Skip to content</a>
      <header className="desktop-topbar">
        <button type="button" className="theme-switch" aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} onClick={()=>setLight(!light)}>{light ? '☾' : '☀'}</button>
        <Container className="pt-6 pb-6">
          <SiteNavigation />
        </Container>
      </header>
      <Container className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col">
          <main id="main-content" ref={main} tabIndex={-1} className="flex-1 focus:outline-none">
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
