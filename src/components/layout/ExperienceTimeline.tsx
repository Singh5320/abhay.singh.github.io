import { useRef, type PointerEvent } from 'react'
import { experience } from '../../config/experience'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function monthIndex(value: string) {
  if (value === 'Present') {
    const now = new Date()
    return now.getFullYear() * 12 + now.getMonth()
  }
  const [month, year] = value.split(' ')
  return Number(year) * 12 + months.indexOf(month)
}

const entries = experience.map(entry => {
  const [start, end = start] = entry.dates.split(' – ')
  return { ...entry, start: monthIndex(start), end: Math.max(monthIndex(start), monthIndex(end)) + 1 }
})
const firstYear = Math.floor(Math.min(...entries.map(entry => entry.start)) / 12)
const lastYear = Math.floor((Math.max(...entries.map(entry => entry.end)) - 1) / 12)
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index)
const colors = ['#ae502e', '#7261a7', '#277a70', '#725689']
const paper = ['#c8ecad', '#ffe58a', '#f8bdd6', '#bbddfa']

export function ExperienceTimeline({ compact = false, zoom = 100 }: { compact?: boolean; zoom?: number }) {
  const viewport = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; x: number; left: number } | null>(null)
  const lanes = compact ? [entries] : Array.from({ length: Math.ceil(entries.length / 4) }, (_, index) => entries.slice(index * 4, index * 4 + 4))
  const position = (index: number) => ((index - firstYear * 12) / (years.length * 12)) * 100
  const width = compact ? entries.length * 216 : 960 * zoom / 100

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const board = event.currentTarget
    if (board.scrollWidth <= board.clientWidth || event.clientY >= board.getBoundingClientRect().top + board.clientHeight) return
    drag.current = { id: event.pointerId, x: event.clientX, left: board.scrollLeft }
    board.setPointerCapture(event.pointerId)
    board.style.cursor = 'grabbing'
  }

  function stopDrag(event: PointerEvent<HTMLDivElement>) {
    drag.current = null
    event.currentTarget.style.removeProperty('cursor')
  }

  function slide(direction: number) {
    const board = viewport.current
    if (!board) return
    board.scrollBy({ left: direction * board.clientWidth * 0.75, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2 sm:px-6">
        <p className="text-sm text-muted">Drag or swipe to explore</p>
        <div className="flex gap-1">
          <button type="button" aria-label="Slide timeline left" onClick={() => slide(-1)} className="size-11 rounded-control border border-line hover:bg-soft">‹</button>
          <button type="button" aria-label="Slide timeline right" onClick={() => slide(1)} className="size-11 rounded-control border border-line hover:bg-soft">›</button>
        </div>
      </div>
      <div ref={viewport} className="cursor-grab select-none overflow-x-auto" role="region" aria-label="Career timeline" tabIndex={0}
        onPointerDown={startDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag} onLostPointerCapture={stopDrag}
        onPointerMove={event => {
          const active = drag.current
          if (active?.id === event.pointerId) event.currentTarget.scrollLeft = active.left + active.x - event.clientX
        }}>
      <div className="bg-[radial-gradient(circle,var(--color-line)_1.5px,transparent_2px)] bg-[length:28px_28px] px-5 py-8 sm:px-8" style={{ minWidth: width }}>
        <p className="board-label mb-3">CAREER BOARD · {firstYear}–{lastYear}</p>
        {lanes.map(rows => <div key={rows[0].org + rows[0].role} className="mb-14 last:mb-0">
        <ol className="grid items-stretch gap-4" style={{ gridTemplateColumns: `repeat(${compact ? rows.length : 4}, minmax(0, 1fr))` }}>
          {rows.map(({ org, role, dates, summary }, index) => (
            <li key={`${org}-${role}`} className="flex min-w-0 flex-col">
              <p className="flex min-h-24 w-fit max-w-full items-center self-center px-3 py-2 text-center text-xs leading-relaxed text-[#242426] shadow-md" style={{ background: paper[index % paper.length] }}>{summary || org}</p>
              <span aria-hidden="true" className="mx-auto h-5 w-6 -skew-x-12 rounded-bl-lg border-b border-l border-muted" />
              <div className="flex flex-1 items-start gap-2 rounded-lg border border-line bg-surface p-3 shadow-sm">
                <span aria-hidden="true" className="mini-app" style={{ background: colors[index % colors.length] }}>{org[0]}</span>
                <div>
                  <h2 className="text-sm font-semibold">{role}</h2>
                  <p className="text-sm text-muted">{org}</p>
                  <p className="mt-1 text-xs text-muted">{dates}</p>
                  <div aria-hidden="true" className="mt-3 h-1.5 rounded-full" style={{ background: colors[index % colors.length] }} />
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="mt-6 space-y-1.5">
          {rows.map(({ org, role, start, end }, index) => (
            <div key={`${org}-${role}`} className={`relative rounded-full bg-line/40 ${compact ? 'h-1' : 'h-4'}`}>
              <span className="absolute h-full truncate rounded-full px-1 text-[10px] leading-4 text-white" style={{ left: `${position(start)}%`, width: `${position(end) - position(start)}%`, background: colors[index % colors.length] }}>{!compact && role}</span>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-5 grid border-t border-ink" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
          {years.map(year => <span key={year} className="relative pt-2 text-xs font-semibold before:absolute before:-top-1 before:left-0 before:size-2 before:rounded-full before:bg-ink">{year}</span>)}
        </div>
        </div>)}
      </div>
      </div>
    </div>
  )
}
