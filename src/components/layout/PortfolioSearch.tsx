import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { navigation, mainNavigation } from '../../config/navigation'
import { destination, writing } from '../../config/writing'
import { projects } from '../../pages/PortfolioSections'

const SearchContext = createContext<(source?: HTMLElement) => void>(() => {})
export const usePortfolioSearch = () => useContext(SearchContext)

type Result = { path: string; title: string; type: string; description?: string; tags?: readonly string[] }
const pageResult = ({ path, label }: { path: string; label: string }): Result => ({ path, title: label, type: 'Page' })
const index: Result[] = [
  ...navigation.map(pageResult),
  ...writing.posts.map(post => ({
    path: destination(post), title: post.title, type: 'Article', description: post.excerpt,
    tags: [post.category, ...(post.tags ?? [])],
  })),
  ...projects.map(project => ({
    path: `/projects?project=${encodeURIComponent(project.repository)}`,
    title: project.name, type: 'Project', description: project.description,
  })),
]
const quickLinks = mainNavigation.map(pageResult)

function findResults(query: string) {
  const phrase = query.trim().toLowerCase()
  if (!phrase) return quickLinks
  const words = phrase.split(/\s+/)
  return index.map(result => {
    const title = result.title.toLowerCase()
    const tags = result.tags?.join(' ').toLowerCase() ?? ''
    const description = result.description?.toLowerCase() ?? ''
    const score = words.reduce((sum, word) => {
      if (sum < 0) return sum
      return title.includes(word) ? sum + 12 : tags.includes(word) ? sum + 4 : description.includes(word) ? sum + 1 : -1
    }, 0)
    return { result, score: score < 0 ? score : score + (title.includes(phrase) ? 100 : 0) }
  }).filter(item => item.score >= 0).sort((a, b) => b.score - a.score).map(item => item.result)
}

export function SearchIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path strokeLinecap="round" d="m16 16 4 4" /></svg>
}

export function SearchTile() {
  const open = usePortfolioSearch()
  const apple = /Mac/i.test(navigator.platform)
  return (
    <button type="button" className="reference-tile portfolio-search-tile" aria-label="Search the site" onClick={event => open(event.currentTarget)}>
      <span className="portfolio-keycaps" aria-hidden="true"><kbd>{apple ? '⌘' : 'Ctrl'}</kbd><kbd>K</kbd></span>
      <span className="portfolio-search-touch" aria-hidden="true"><SearchIcon /> Tap to search</span>
      <span className="portfolio-search-arrow" aria-hidden="true">↗</span>
    </button>
  )
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { key } = useLocation()
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const origin = useRef<HTMLElement | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const active = useRef<HTMLDivElement>(null)
  const timer = useRef<number>(undefined)
  const id = useId()
  const results = findResults(query)

  function show(source?: HTMLElement) {
    if (dialog.current?.open) return
    origin.current = source ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    setQuery('')
    setSelected(0)
    setClosing(false)
    setOpen(true)
    dialog.current?.showModal()
    input.current?.focus()
  }

  function finish(path?: string) {
    window.clearTimeout(timer.current)
    dialog.current?.close()
    setOpen(false)
    setClosing(false)
    if (path) {
      if (/^https?:\/\//i.test(path)) window.location.assign(path)
      else navigate(path)
    } else origin.current?.focus()
  }

  function dismiss() {
    if (closing) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) finish()
    else {
      setClosing(true)
      timer.current = window.setTimeout(() => finish(), 160)
    }
  }

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        show()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  useEffect(() => {
    return () => {
      window.clearTimeout(timer.current)
      if (dialog.current?.open) {
        dialog.current.close()
        setOpen(false)
        setClosing(false)
      }
    }
  }, [key])

  useEffect(() => { active.current?.scrollIntoView?.({ block: 'nearest' }) }, [selected])

  return (
    <SearchContext.Provider value={show}>
      {children}
      <dialog className="portfolio-search-dialog" ref={dialog} data-closing={closing}
        aria-label="Search the site" onCancel={event => { event.preventDefault(); dismiss() }}
        onClick={event => { if (event.target === event.currentTarget) dismiss() }}>
        <div className="portfolio-search-panel">
          <div className="portfolio-search-field">
            <SearchIcon />
            <input ref={input} role="combobox" aria-label="Search my portfolio" placeholder="Search my portfolio…"
              aria-autocomplete="list" aria-expanded={open} aria-controls={id}
              aria-activedescendant={results[selected] ? `${id}-${selected}` : undefined}
              value={query} onChange={event => { setQuery(event.target.value); setSelected(0) }}
              onKeyDown={event => {
                if (['ArrowDown', 'ArrowUp'].includes(event.key) && results.length) {
                  event.preventDefault()
                  const direction = event.key === 'ArrowDown' ? 1 : -1
                  setSelected(value => (value + direction + results.length) % results.length)
                }
                if (event.key === 'Enter' && results[selected]) {
                  event.preventDefault()
                  finish(results[selected].path)
                }
              }} />
            <button type="button" onClick={dismiss}>Close</button>
          </div>
          <p className="sr-only" role="status">{query.trim() ? `${results.length} results found.` : `${results.length} quick links.`}</p>
          {!results.length && <p className="portfolio-search-empty">No results found.</p>}
          <div id={id} role="listbox" aria-label={query.trim() ? 'Search results' : 'Quick links'} className="portfolio-search-results">
            {results.map((result, position) => (
              <div key={result.path} id={`${id}-${position}`} role="option" aria-selected={position === selected}
                ref={position === selected ? active : undefined} className="portfolio-search-result"
                onMouseDown={event => event.preventDefault()} onClick={() => finish(result.path)}>
                <div><strong>{result.title}</strong>{result.description && <p>{result.description}</p>}</div>
                <span>{result.type}</span>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </SearchContext.Provider>
  )
}
