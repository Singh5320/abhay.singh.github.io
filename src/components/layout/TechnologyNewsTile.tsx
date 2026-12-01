import { technologyMilestones } from '../../config/technologyMilestones'

export function TechnologyNewsTile() {
  return (
    <section className="reference-tile col-span-2 technology-news" aria-labelledby="technology-news-title">
      <header className="technology-news-bar">
        <h2 id="technology-news-title"><span aria-hidden="true">▤</span> Technology Milestones</h2>
      </header>
      <ul className="technology-news-list">
        {technologyMilestones.map(milestone => (
          <li key={milestone.url}>
            <a href={milestone.url}>
              <p className="technology-news-meta"><time dateTime={String(milestone.year)}>{milestone.year}</time> · {milestone.topic}</p>
              <h3>{milestone.title}</h3>
              <p className="technology-news-meta">{milestone.summary}</p>
              <p className="technology-news-meta">{milestone.source} ↗</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
