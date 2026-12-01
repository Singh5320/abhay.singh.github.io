import { useState } from 'react'
import { technologyMilestones } from '../../config/technologyMilestones'

export function TechnologyNewsTile() {
  const [index, setIndex] = useState(0)
  const count = technologyMilestones.length
  const milestone = technologyMilestones[index]

  function move(step: number) {
    setIndex(current => (current + step + count) % count)
  }

  return (
    <section className="reference-tile col-span-2 technology-news" aria-labelledby="technology-news-title">
      <header className="technology-news-bar">
        <h2 id="technology-news-title"><span aria-hidden="true">▤</span> Technology Milestones</h2>
        <div className="technology-news-controls" role="group" aria-label="Browse milestones">
          <button type="button" aria-label="Previous milestone" onClick={() => move(-1)}>‹</button>
          <button type="button" aria-label="Next milestone" onClick={() => move(1)}>›</button>
        </div>
      </header>
      <div aria-live="polite" aria-atomic="true">
        <p className="technology-news-meta"><time dateTime={String(milestone.year)}>{milestone.year}</time> · {milestone.topic}</p>
        <h3>{milestone.title}</h3>
        <p className="technology-news-summary">{milestone.summary}</p>
      </div>
      <footer className="technology-news-bar">
        <a href={milestone.url}>Read at {milestone.source} ↗</a>
        <span className="technology-news-meta">{index + 1} / {count}</span>
      </footer>
    </section>
  )
}
