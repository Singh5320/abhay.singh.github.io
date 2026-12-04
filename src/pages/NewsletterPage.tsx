import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { MessageBubble } from '../components/ui/MessageBubble'
import { newsletter, type NewsletterConfig, type NewsletterIssue } from '../config/newsletter'
import '../styles/newsletter.css'

const formatDate = (date: string) => new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date))
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

const typingStep = 13

function TypedText({ text }: { text: string }) {
  const [length, setLength] = useState(0)

  useEffect(() => {
    if (reducedMotion()) return
    const start = performance.now()
    let frame: number
    const tick = () => {
      const next = Math.min(text.length, Math.floor((performance.now() - start) / typingStep) + 1)
      setLength(next)
      if (next < text.length) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text])

  if (reducedMotion() || length >= text.length) return text
  return <span className="newsletter-typed">
    <span className="newsletter-typed-size" aria-hidden="true">{text}</span>
    <span aria-hidden="true">{text.slice(0, length)}<span className="newsletter-caret" /></span>
    <span className="sr-only">{text}</span>
  </span>
}
function IssueLink({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return url.startsWith('/') && !url.startsWith('//')
    ? <Link className={className} to={url}>{children}</Link>
    : <a className={className} href={url}>{children}</a>
}

function IssueList({ issues }: { issues: NewsletterIssue[] }) {
  return <ul className="newsletter-issue-list">
    {issues.map(issue => <li key={issue.url}>
      <IssueLink url={issue.url}><strong>{issue.title}</strong><time dateTime={issue.date}>{formatDate(issue.date)}</time></IssueLink>
    </li>)}
  </ul>
}

function Signup({ provider }: { provider: NewsletterConfig['provider'] }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'confirm' | 'error'>('idle')
  const [error, setError] = useState('')
  const request = useRef<AbortController | null>(null)
  const field = useRef<HTMLInputElement>(null)

  useEffect(() => () => request.current?.abort(), [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!provider || !('endpoint' in provider) || request.current) return
    if (!email.trim() || !field.current?.validity.valid) {
      setError('Enter a valid email address.')
      setStatus('error')
      field.current?.focus()
      return
    }
    const controller = new AbortController()
    request.current = controller
    setStatus('pending')
    try {
      const response = await fetch(provider.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('Signup failed')
      if (controller.signal.aborted) return
      setEmail('')
      setStatus(provider.requiresConfirmation ? 'confirm' : 'success')
    } catch {
      if (controller.signal.aborted) return
      setError('Signup didn’t go through. Please try again.')
      setStatus('error')
    } finally {
      request.current = null
    }
  }

  if (provider && 'signupUrl' in provider) {
    return <div className="newsletter-signup">
      <IssueLink url={provider.signupUrl} className="newsletter-hosted">Subscribe on {provider.name} <span aria-hidden="true">↗</span></IssueLink>
      <p>Your email is used to send newsletter issues via {provider.name}. Unsubscribe any time.</p>
    </div>
  }

  const pending = status === 'pending'
  return (
    <form className="newsletter-signup" onSubmit={submit} noValidate>
      <div className="newsletter-email-field">
        <input ref={field} aria-label="Your email address" type="email" autoComplete="email" required
          placeholder="Reply with your email to subscribe" disabled={!provider || pending} value={email}
          aria-invalid={status === 'error' && error.startsWith('Enter') || undefined}
          onChange={event => { setEmail(event.target.value); setStatus('idle') }} />
        <button type="submit" aria-label="Subscribe" disabled={!provider || pending}><span aria-hidden="true">↑</span></button>
      </div>
      <p>{provider ? `Your email is used to send newsletter issues via ${provider.name}. Unsubscribe any time.` : 'Email signup isn’t open yet.'}</p>
      {status === 'error' && <p role="alert">{error}</p>}
      <p role="status">
        {pending && 'Submitting…'}
        {status === 'success' && 'You’re subscribed.'}
        {status === 'confirm' && 'Check your inbox to confirm your subscription.'}
      </p>
    </form>
  )
}

export function NewsletterPage({ config = newsletter }: { config?: NewsletterConfig }) {
  const [params] = useSearchParams()
  const thread = useRef<HTMLDivElement>(null)
  const issues = [...config.issues].sort((a, b) => b.date.localeCompare(a.date))
  const latest = issues[0]
  const archive = config.archiveUrl ?? '/newsletter?view=archive'
  const showArchive = params.get('view') === 'archive'
  const invitation = latest
    ? `The latest issue came out on ${formatDate(latest.date)}. Want the next one in your inbox?`
    : config.provider ? 'Want the first issue in your inbox? You can join below.' : 'I’m still learning by building and sharing what I find along the way. I’ll start the newsletter once I have more hands-on experience to write about.'
  const [visibleMessages, setVisibleMessages] = useState(() => reducedMotion() ? config.intro.length + 1 : 1)

  useEffect(() => {
    if (showArchive || visibleMessages > config.intro.length) return
    const message = config.intro[visibleMessages - 1]
    const timer = window.setTimeout(() => setVisibleMessages(count => count + 1), message.length * typingStep + 180)
    return () => window.clearTimeout(timer)
  }, [config.intro, showArchive, visibleMessages])

  useEffect(() => {
    const pane = thread.current
    if (!pane) return
    pane.scrollTo?.({ top: pane.scrollHeight, behavior: 'instant' })
  }, [showArchive, visibleMessages])

  const stats = [
    ['Readers', config.readers], ['Cadence', config.cadence], ['Price', config.price],
  ].filter(([, value]) => value)

  return (
    <article className="newsletter-shell">
      <header className="newsletter-header">
        <svg aria-hidden="true" viewBox="0 0 40 40" className="newsletter-thread-mark" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 12h20a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5H15l-7 5v-6a5 5 0 0 1-4-5v-6a5 5 0 0 1 2-5Z" />
          <path d="M12 18h11m-11 5h7m10-14 2-4m3 8 4-2" strokeLinecap="round" />
        </svg>
        <img src={config.portrait} alt="" width="44" height="44" />
        <h1><strong>{config.author}</strong> <span>· {config.name}</span></h1>
      </header>
      {!showArchive && <>
        <div className="newsletter-thread" ref={thread} tabIndex={0} aria-label="Newsletter conversation" role="region">
          <p className="newsletter-today">Newsletter · Today</p>
          {config.intro.slice(0, visibleMessages).map(message => <MessageBubble key={message}><TypedText text={message} /></MessageBubble>)}
          {latest && visibleMessages > config.intro.length && (
            <IssueLink url={latest.url} className="newsletter-issue-preview">
              {latest.cover && <img src={latest.cover.src} alt={latest.cover.alt} />}
              <div><strong>{latest.title}</strong><p>{latest.domain} · {latest.readingTime}</p></div>
            </IssueLink>
          )}
          {visibleMessages > config.intro.length && <MessageBubble><TypedText text={invitation} /></MessageBubble>}
          {visibleMessages > config.intro.length && config.posts?.map(post => (
            <a key={post.url} href={post.url} className="newsletter-issue-preview" target="_blank" rel="noopener noreferrer">
              <div><p>From my LinkedIn</p><strong>{post.title}</strong><p>{post.description}</p><p>Read on LinkedIn ↗</p></div>
            </a>
          ))}
        </div>
        {config.provider && <div className="newsletter-composer"><Signup provider={config.provider} /></div>}
      </>}
      <div className="newsletter-profile">
        <div className="newsletter-profile-heading">
          <img src={config.portrait} alt="" width="64" height="64" />
          <div><h2>{config.author}</h2><p>{config.name}{config.history && ` · ${config.history}`}</p></div>
        </div>
        {stats.length > 0 && <dl className="newsletter-stats">
          {stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>}
        <section aria-labelledby="newsletter-links">
          <div className="newsletter-links-heading">
            <h2 id="newsletter-links">{showArchive ? 'All issues' : 'Links'}</h2>
            {showArchive ? <Link to="/newsletter">Back to newsletter</Link> : (issues.length > 0 || config.archiveUrl) && <IssueLink url={archive}>Show all</IssueLink>}
          </div>
          {issues.length ? <IssueList issues={showArchive ? issues : issues.slice(0, 8)} /> : <p>No newsletter issues have been published yet.</p>}
          {!!config.posts?.length && <ul className="newsletter-issue-list">
            {config.posts.map(post => <li key={post.url}><a href={post.url} target="_blank" rel="noopener noreferrer"><strong>{post.title}</strong><span>LinkedIn ↗</span></a></li>)}
          </ul>}
        </section>
      </div>
    </article>
  )
}
