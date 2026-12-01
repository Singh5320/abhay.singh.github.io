import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { internetCollections, type CollectionIcon } from '../../config/myInternet'
import '../../styles/my-internet.css'

function ResourceIcon({ icon }: { icon: CollectionIcon }) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon === 'notion' && <><path d="m4 6 13-2 3 3v13H5L4 6Zm1 2 15-1M9 16V10l6 6v-6" /></>}
      {icon === 'github' && <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.45-1.11-1.45-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.82.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.55 9.55 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.72c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />}
      {icon === 'reading' && <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h8m-8 4h5" /></>}
      {icon === 'podcasts' && <><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6" /></>}
      {icon === 'design' && <><path d="m12 3 9 9-9 9-9-9 9-9Zm0 5v8m-4-4h8" /></>}
      {icon === 'books' && <><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14" /></>}
    </svg>
  )
}

export function MyInternetTile() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const collection = internetCollections[selected]

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const last = internetCollections.length - 1
    const destinations: Record<string, number> = {
      ArrowLeft: selected === 0 ? last : selected - 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      Home: 0,
      End: last,
    }
    const next = destinations[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="reference-tile switcher-tile my-internet" aria-labelledby={`${id}-heading`}>
      <header className="my-internet-header">
        <h2 id={`${id}-heading`}>My Internet</h2>
        <p>A little collection of things that shape how I think, build and see the world.</p>
      </header>
      <div className="my-internet-collection">
        <span className="my-internet-icon" data-icon={collection.icon}><ResourceIcon icon={collection.icon} /></span>
        <h3>{collection.name}</h3>
        {collection.profile && <a href={collection.profile} target="_blank" rel="noopener noreferrer">GitHub profile <span aria-hidden="true">↗</span></a>}
      </div>
      <div id={`${id}-panel`} role="tabpanel" tabIndex={0} aria-labelledby={`${id}-tab-${selected}`} className="my-internet-panel">
        <ul key={collection.icon}>
          {collection.resources.map(({ title, description, url, pinned }) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="my-internet-resource">
                <span className="my-internet-row-icon" aria-hidden="true"><ResourceIcon icon={collection.icon} /></span>
                <span className="my-internet-resource-text"><strong>{title}</strong><span title={description}>{description}</span></span>
                {pinned && <span className="my-internet-pin">Pinned</span>}
                <span aria-hidden="true" className="my-internet-external">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="my-internet-dock" role="tablist" aria-label="Resource collections">
        {internetCollections.map(({ name, icon }, position) => (
          <button key={icon} ref={element => { tabs.current[position] = element }}
            id={`${id}-tab-${position}`} type="button" role="tab" aria-label={name} title={name}
            aria-selected={selected === position} aria-controls={`${id}-panel`} tabIndex={selected === position ? 0 : -1}
            onKeyDown={handleKeys} onClick={() => setSelected(position)}>
            <span className="my-internet-icon" data-icon={icon}><ResourceIcon icon={icon} /></span>
          </button>
        ))}
      </div>
    </section>
  )
}
