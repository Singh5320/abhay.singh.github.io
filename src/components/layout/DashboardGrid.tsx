import { Children, Fragment, useLayoutEffect, useRef, useState, type DragEvent, type ReactNode } from 'react'

const storageKey = 'portfolio-tile-order-v1'
const labels = ['Introduction', 'Portrait', 'Office Hours', 'My Internet', 'Inbox', 'Experience', 'Photo Booth', 'Photos', 'Music', 'Location', 'Contact', 'Projects', 'Books', 'Search', 'Technology Milestones']

export function DashboardGrid({ children }: { children: ReactNode }) {
  const tiles = Children.toArray(children)
  const defaults = tiles.map((_, index) => index)
  const [order, setOrder] = useState<number[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
      if (Array.isArray(saved) && new Set(saved).size === saved.length && saved.every(index => defaults.includes(index))) {
        return [...saved, ...defaults.filter(index => !saved.includes(index))]
      }
    } catch { /* Storage is optional. */ }
    return defaults
  })
  const [editing, setEditing] = useState(false)
  const [selected, setSelected] = useState(0)
  const grid = useRef<HTMLDivElement>(null)
  const dragged = useRef<number | null>(null)
  const previous = useRef(new Map<Element, DOMRect>())

  useLayoutEffect(() => {
    for (const tile of Array.from(grid.current?.children ?? [])) {
      const before = previous.current.get(tile)
      const after = tile.getBoundingClientRect()
      if (before && (before.left !== after.left || before.top !== after.top)) {
        tile.animate?.([{ transform: `translate(${before.left - after.left}px, ${before.top - after.top}px)` }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)' })
      }
    }
    previous.current.clear()
  }, [order])

  function update(next: number[]) {
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      previous.current = new Map(Array.from(grid.current?.children ?? [], tile => [tile, tile.getBoundingClientRect()]))
    }
    setOrder(next)
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Storage is optional. */ }
  }

  function move(from: number, to: number) {
    if (from === to || from < 0 || to < 0 || to >= order.length) return
    const next = [...order]
    const [tile] = next.splice(from, 1)
    next.splice(to, 0, tile)
    update(next)
  }

  function tileIndex(event: DragEvent<HTMLDivElement>) {
    const target = event.target as Element
    return Array.from(event.currentTarget.children).findIndex(tile => tile.contains(target))
  }

  const position = order.indexOf(selected)
  return <>
    <div className="mb-3 flex flex-wrap items-center justify-end gap-2" aria-label="Dashboard layout">
      {editing && <>
        <select aria-label="Tile to move" value={selected} onChange={event => setSelected(Number(event.target.value))} className="rounded-control border border-line bg-surface px-2 py-2">
          {order.map(index => <option key={index} value={index}>{labels[index]}</option>)}
        </select>
        <button type="button" disabled={position === 0} onClick={() => move(position, position - 1)} className="rounded-control border border-line px-3 py-2 disabled:opacity-40">Move earlier</button>
        <button type="button" disabled={position === order.length - 1} onClick={() => move(position, position + 1)} className="rounded-control border border-line px-3 py-2 disabled:opacity-40">Move later</button>
        <button type="button" onClick={() => update(defaults)} className="rounded-control border border-line px-3 py-2">Reset</button>
        <span className="sr-only" aria-live="polite">{labels[selected]} is tile {position + 1} of {order.length}.</span>
      </>}
      <button type="button" aria-pressed={editing} onClick={() => setEditing(!editing)} className="rounded-full border border-line bg-surface px-4 py-2 text-sm hover:bg-soft">{editing ? 'Done' : 'Edit layout'}</button>
    </div>
    <div ref={grid} className="reference-grid dashboard-motion" data-editing={editing}
      onDragStart={event => {
        if (!editing) return
        const index = tileIndex(event)
        if (index < 0) return
        dragged.current = index
        setSelected(order[index])
        event.dataTransfer.effectAllowed = 'move'
        event.dataTransfer.setData('text/plain', String(order[index]))
      }}
      onDragOver={event => { if (dragged.current !== null) event.preventDefault() }}
      onDragEnd={() => { dragged.current = null }}
      onDrop={event => {
        if (dragged.current === null) return
        event.preventDefault()
        move(dragged.current, tileIndex(event))
        dragged.current = null
      }}>
      {order.map(index => <Fragment key={index}>{editing ? <div draggable className="dashboard-drag-slot" tabIndex={0} aria-label={`Move ${labels[index]}`} onKeyDown={event => {
        if (!['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].includes(event.key)) return
        event.preventDefault()
        setSelected(index)
        const from = order.indexOf(index)
        move(from, from + (event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1))
      }}><div inert>{tiles[index]}</div></div> : tiles[index]}</Fragment>)}
    </div>
  </>
}
