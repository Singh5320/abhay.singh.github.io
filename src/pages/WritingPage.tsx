import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { destination, writing, type WritingCollection, type WritingPost } from '../config/writing'
import { NotFoundPage } from './NotFoundPage'
import { ArticleShare } from '../components/ui/ArticleShare'

const dates = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })

function PostLink({ post, className, children }: { post: WritingPost; className: string; children: ReactNode }) {
  return post.url
    ? <a href={post.url} className={className}>{children}</a>
    : <Link to={destination(post)} className={className}>{children}</Link>
}

function FeaturedCard({ post, latest }: { post: WritingPost; latest: boolean }) {
  return (
    <PostLink post={post} className={latest ? 'writing-card writing-lead' : 'writing-card'}>
      {post.cover && <img className="writing-cover" src={post.cover.src} alt={post.cover.alt} />}
      <div className="writing-copy">
        <p className="writing-meta">{latest ? `Latest · ${post.category}` : `${post.category} · ${post.readingTime}`}</p>
        <h2>{post.title}</h2>
        {latest && <>
          <p>{post.excerpt}</p>
          <div className="writing-lead-footer">
            <span>{post.readingTime} · <time dateTime={post.date}>{dates.format(new Date(post.date))}</time></span>
            <span aria-hidden="true">↗</span>
          </div>
        </>}
      </div>
    </PostLink>
  )
}

export function WritingPage({ collection = writing }: { collection?: WritingCollection }) {
  const { hash } = useLocation()
  const archiveHeading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (hash !== '#everything') return
    const frame = requestAnimationFrame(() => {
      archiveHeading.current?.focus({ preventScroll: true })
      archiveHeading.current?.scrollIntoView?.({ block: 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])

  const [topic, setTopic] = useState<string | null>(null)
  const posts = [...collection.posts].sort((a, b) => b.date.localeCompare(a.date))
  const topics = new Map<string, number>()
  for (const post of posts) topics.set(post.category, (topics.get(post.category) ?? 0) + 1)

  const filtered = topic === null ? posts : posts.filter(post => post.category === topic)
  const years = new Map<string, WritingPost[]>()
  for (const post of filtered) {
    const year = post.date.slice(0, 4)
    const entries = years.get(year)
    if (entries) entries.push(post)
    else years.set(year, [post])
  }

  const highlight = collection.archiveHighlight
  const source = highlight?.quote.trim()
    ? posts.slice(1).find(post => destination(post) === highlight.source)
    : undefined

  return (
    <div className="writing-page">
      <header className="writing-panel writing-intro">
        <p className="writing-meta">Writing</p>
        <h1>Notes on product, business, and building things.</h1>
        <p>I write about products, business, and what I learn from building. Here, I turn my LinkedIn posts into deeper, research-backed articles, combining company insights, AI-assisted research, and my own takes on what works, what doesn't, and what I'd do differently.
          {collection.newsletterUrl && <> <a href={collection.newsletterUrl}>Read my newsletter</a>.</>}
        </p>
        <Link className="writing-read-link" to="/writing#everything">Have a Read</Link>
      </header>

      <div className="writing-filters" role="group" aria-label="Filter the archive by topic">
        <button type="button" aria-pressed={topic === null} onClick={() => setTopic(null)}>All <span>{posts.length}</span></button>
        {[...topics].sort(([a], [b]) => a.localeCompare(b)).map(([category, count]) => (
          <button type="button" key={category} aria-pressed={topic === category} onClick={() => setTopic(category)}>
            {category} <span>{count}</span>
          </button>
        ))}
      </div>

      {posts.length > 0 && (
        <section className="writing-featured" aria-label="Featured articles">
          {posts.slice(0, 6).map((post, index) => <FeaturedCard key={destination(post)} post={post} latest={index === 0} />)}
          {highlight && source && (
            <PostLink post={source} className="writing-card writing-highlight">
              <div className="writing-copy">
                <p className="writing-meta">From the archive</p>
                <blockquote>“{highlight.quote}”</blockquote>
                <p>{source.title}</p>
              </div>
            </PostLink>
          )}
        </section>
      )}

      <section className="writing-panel writing-archive" aria-labelledby="everything">
        <header>
          <h2 id="everything" ref={archiveHeading} tabIndex={-1}>Everything</h2>
          <p role="status" aria-atomic="true">
            {topic === null ? posts.length : `${filtered.length} of ${posts.length}`} {posts.length === 1 ? 'article' : 'articles'}
          </p>
        </header>
        {posts.length === 0 && <p className="writing-empty-state">No published articles yet. New writing will appear here.</p>}
        {[...years].map(([year, entries]) => (
          <div className="writing-year" key={year}>
            <h3>{year}</h3>
            <ul>
              {entries.map(post => (
                <li key={destination(post)}>
                  <PostLink post={post} className="writing-row">
                    <div className="writing-row-title">
                      <strong>{post.title}</strong>
                      <time dateTime={post.date}>{dates.format(new Date(post.date))}</time>
                    </div>
                    <span>{post.category}</span>
                    <span>{post.readingTime}</span>
                  </PostLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  )
}

function KeepReading({ current }: { current: WritingPost }) {
  const related = writing.posts
    .filter(post => destination(post) !== destination(current))
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.date.localeCompare(a.date))
    .slice(0, 3)

  return (
    <section className="writing-keep-reading" aria-labelledby="keep-reading-title">
      <header>
        <h2 id="keep-reading-title">Keep reading</h2>
        <Link to="/writing#everything">
          All {writing.posts.length} {writing.posts.length === 1 ? 'article' : 'articles'} <span aria-hidden="true">→</span>
        </Link>
      </header>
      {related.length > 0 && (
        <div className="writing-related-grid">
          {related.map(post => <FeaturedCard key={destination(post)} post={post} latest={false} />)}
        </div>
      )}
      {writing.newsletterUrl && (
        <a className="writing-newsletter writing-card" href={writing.newsletterUrl}>
          <div className="writing-copy">
            <p className="writing-meta">Newsletter</p>
            <p className="writing-newsletter-title">Notes on product, business, and building things.</p>
            <span>Subscribe <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      )}
    </section>
  )
}

export function WritingArticlePage() {
  const { slug } = useParams()
  const post = writing.posts.find(entry => entry.slug === slug)
  if (!post?.body) return <NotFoundPage />

  return (
    <article className="writing-page writing-panel writing-article">
      <Link to="/writing">All writing</Link>
      <header>
        <p className="writing-meta">{post.category} · {post.readingTime}</p>
        <h1>{post.title}</h1>
        <p className="writing-article-byline">Abhay Singh <span aria-hidden="true">·</span> <time dateTime={post.date}>{dates.format(new Date(post.date))}</time></p>
        {post.subtitle && <p className="writing-article-subtitle">{post.subtitle}</p>}
        {Boolean(post.tags?.length) && (
          <ul className="writing-tags" aria-label="Article tags">
            {post.tags?.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        )}
      </header>
      {post.cover && (
        <figure>
          <img className="writing-cover" src={post.cover.src} alt={post.cover.alt} />
          {post.cover.caption && (
            <figcaption>{post.cover.sourceUrl ? <a className="underline" href={post.cover.sourceUrl}>{post.cover.caption}</a> : post.cover.caption}</figcaption>
          )}
        </figure>
      )}
      <div className="writing-prose">{post.body}</div>
      <ArticleShare key={destination(post)} title={post.title} path={destination(post)} />
      <KeepReading current={post} />
    </article>
  )
}
