import { useEffect, useId, useRef, useState } from 'react'
import { officeHours } from '../../config/officeHours'
import { contact } from '../../config/homeCards'
import { founderPrincipleForDate } from '../../config/founderPrinciples'

export function OfficeHoursTile({ config = officeHours }: { config?: typeof officeHours }) {
  const [today, setToday] = useState(() => new Date())
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  const { bookingUrl, timezone, duration, topics, available, description, footer } = config

  useEffect(() => {
    const refresh = () => setToday(new Date())
    const timer = window.setInterval(refresh, 15000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  const weekday = new Intl.DateTimeFormat('en', { weekday: 'long', timeZone: timezone }).format(today)
  const date = new Intl.DateTimeFormat('en', { day: 'numeric', timeZone: timezone }).format(today)
  const { theme, founder, principle } = founderPrincipleForDate(today, timezone)
  const hasSlot = Boolean(bookingUrl && available)
  const chaiLink = contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent('Let’s connect over chai')}` : undefined

  return (
    <section className="reference-tile office-hours-tile" aria-label="Office hours" data-expanded={expanded}
      onKeyDown={event => {
        if (event.key === 'Escape' && expanded) {
          event.stopPropagation()
          setExpanded(false)
          trigger.current?.focus()
        }
      }}>
      <div className="office-hours-header">
        <div><p className="office-weekday">{weekday}</p><p className="office-date">{date}</p></div>
        {bookingUrl && <a className="portfolio-search-arrow" href={bookingUrl} aria-label="Open booking page">↗</a>}
      </div>
      <figure className="office-principle">
        <div className="office-principle-label">Today’s founder principle</div>
        <p>{principle}</p>
        <figcaption>{founder} <span>· Paraphrase</span></figcaption>
        <p className="office-principle-theme">{theme}</p>
      </figure>
      <ul className="office-agenda">
        {topics.map(({ label, status }) => <li key={label}><strong>{label}</strong>{status && <span>{status}</span>}</li>)}
      </ul>
      {hasSlot ? (
        <div className="office-availability">
          <button ref={trigger} type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(value => !value)}>
            <strong>Open slot · {duration} min</strong><span>Available this week</span>
          </button>
          <div id={id} className="office-expand" inert={!expanded}>
            <div><p>{description}</p><a href={bookingUrl}>Book it <span aria-hidden="true">→</span></a></div>
          </div>
        </div>
      ) : bookingUrl ? <p className="office-unavailable">No slots available this week</p> : (
        <a className="office-chai" href={chaiLink}>
          <span aria-hidden="true">☕</span> Let’s connect over chai <span aria-hidden="true">↗</span>
        </a>
      )}
      {footer && <p className="office-footer">{footer}</p>}
    </section>
  )
}
