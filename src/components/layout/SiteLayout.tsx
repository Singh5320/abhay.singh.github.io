import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { navigation } from '../../config/navigation'
import { destination, writing } from '../../config/writing'
import { Container } from '../ui/Container'
import { SiteNavigation } from './SiteNavigation'
import { SearchIcon, SearchProvider, usePortfolioSearch } from './PortfolioSearch'
import '../../styles/utility-tiles.css'

function SearchShortcut() {
  const open = usePortfolioSearch()
  return <button type="button" className="portfolio-search-shortcut" aria-label="Open site search" onClick={event => open(event.currentTarget)}><SearchIcon /></button>
}

export function SiteLayout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)
  const [light, setLight] = useState(false)

  useEffect(() => {
    const post = writing.posts.find((entry) => destination(entry) === pathname && entry.slug)
    const label = post?.title ?? navigation.find((item) => item.path === pathname)?.label ?? 'Page not found'
    document.title = pathname === '/about' ? 'About Abhay Singh' : `${label} | Product Management Portfolio`
    document.querySelector('meta[name="description"]')?.setAttribute('content', pathname === '/about'
      ? 'Meet Abhay Singh, an engineering student and future product builder in Delhi exploring product strategy, business, and technology.'
      : 'Product management portfolio of Abhay Singh.')
    if (previousPath.current !== pathname) {
      main.current?.focus()
      window.scrollTo({ top: 0, behavior: 'instant' })
      previousPath.current = pathname
    }
  }, [pathname])

  return (
    <div className={`portfolio-desktop flex min-h-dvh flex-col ${light ? 'light-theme' : ''}`}>
      <SearchProvider>
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); main.current?.focus() }}>Skip to content</a>
      <header className="desktop-topbar">
        <button type="button" className="theme-switch" aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} onClick={()=>setLight(!light)}>{light ? '☾' : '☀'}</button>
        <Container className="desktop-topbar-inner pt-6 pb-6">
          <SiteNavigation />
          <SearchShortcut />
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
      </SearchProvider>
    </div>
  )
}
