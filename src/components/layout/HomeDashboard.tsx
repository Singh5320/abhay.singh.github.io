import steveJobsScanline from '../../assets/steve-jobs-scanline-preview.png'
import { MyInternetTile } from './MyInternetTile'
import { linkedInPosts, parseLinkedInFeed } from '../../config/linkedInPosts'
import { contact } from '../../config/homeCards'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { SearchTile } from './PortfolioSearch'
import { OfficeHoursTile } from './OfficeHoursTile'
import { experience } from '../../config/experience'
import { ExperienceTimeline } from './ExperienceTimeline'
import { MusicTile } from './MusicTile'
import { LocationTile } from './LocationTile'
import { DashboardGrid } from './DashboardGrid'
import { PhotoBooth } from './PhotoBooth'
import { PhotosTile } from './PhotosTile'
import { TechnologyNewsTile } from './TechnologyNewsTile'
import { ContactTile } from './ContactTile'
import '../../styles/home-cards.css'
import { BooksTile } from '../../pages/BooksPage'
import portrait from '../../assets/abhay-portrait.png'

function Lights() { return <span className="traffic-lights" aria-hidden="true"><i/><i/><i/></span> }

export function HomeDashboard() {
  const [mailbox, setMailbox] = useState<'inbox' | 'newsletter'>('inbox')
  const [posts, setPosts] = useState(linkedInPosts)

  useEffect(() => {
    const endpoint = import.meta.env.VITE_LINKEDIN_FEED_URL?.trim()
    if (!endpoint) return
    const controller = new AbortController()
    const timeout = AbortSignal.timeout(8000)
    const signal = AbortSignal.any([controller.signal, timeout])
    void fetch(endpoint, { signal, cache: 'no-store', credentials: 'omit' })
      .then(response => {
        if (!response.ok) throw new Error('LinkedIn feed unavailable')
        return response.json()
      })
      .then(payload => {
        if (!signal.aborted) setPosts(parseLinkedInFeed(payload))
      })
      .catch(() => { /* Keep the saved snapshot when the live feed is unavailable. */ })
    return () => controller.abort()
  }, [])

  const linkedin = contact.linkedin
  const activity = linkedin ? new URL('recent-activity/all/', linkedin).href : undefined
  return <><h1 className="sr-only">Home</h1><DashboardGrid>
    <section className="reference-tile intro-tile">
      <h2>Hi, <span lang="hi">नमस्ते</span></h2>
      <p>Myself Abhay Singh, a product builder.</p>
      <div className="intro-divider"/>
      <p>Welcome to my personal website.</p>
      <p className="text-muted">Mech engineer still figuring things out, with a PM brain that won't shut up. Learning something new every day and loving it.</p>
      <p className="text-muted">Built this Apple bento box from scratch with a lil help from AI. Still learning, so if something's broken, I'll fix it 😅</p>
      <p className="text-muted">Obsessed with Steve Jobs since I was a kid. He taught me great products are about knowing what to cut, and I'm still learning how to say no 😌</p>
      <figure className="mt-6 border-l-2 border-line pl-4">
        <blockquote className="text-muted italic">“People think focus means saying yes to the thing you've got to focus on. But that's not what it means at all. It means saying no to the hundred other good ideas that there are.”</blockquote>
        <figcaption className="mt-2 text-sm text-muted">— Steve Jobs</figcaption>
      </figure>
      {contact.resume && (
        <a className="home-contact-resume intro-resume" href={contact.resume} download="Abhay-Singh-Resume.pdf">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" />
          </svg>
          Download résumé
        </a>
      )}
    </section>
    <Link to="/about" className="reference-tile portrait-tile" aria-label="About Abhay Singh">
      <img src={portrait} alt="Portrait of Abhay Singh" width="1254" height="1254" className="absolute inset-0 size-full object-cover object-center max-[480px]:object-[50%_30%]" />
      <span className="portrait-orb" aria-hidden="true" />
    </Link>
    <OfficeHoursTile />
    <MyInternetTile />
    <section aria-labelledby="home-inbox-title" className="reference-tile newsletter-tile home-inbox">
      <aside className="reference-mail-sidebar">
        <div className="mail-lights"><Lights /></div>
        <p className="mb-2 text-xs font-semibold text-muted">Favourites</p>
        <div className="home-mail-folders" role="group" aria-label="Mailbox folders">
          <button type="button" aria-pressed={mailbox === 'inbox'} onClick={() => setMailbox('inbox')}>
            <span aria-hidden="true" className="text-[#279aff]">▣</span> Inbox
          </button>
          <button type="button" aria-pressed={mailbox === 'newsletter'} onClick={() => setMailbox('newsletter')}>
            <span aria-hidden="true" className="text-[#ffad32]">☆</span> Newsletter
          </button>
        </div>
      </aside>
      <div className="reference-mail-content">
        <header>
          <div><h2 id="home-inbox-title">{mailbox === 'inbox' ? 'Inbox' : 'Newsletter'}</h2>{mailbox === 'inbox' && <p>Posts by Abhay Singh</p>}</div>
          {linkedin && <a href={linkedin} className="blue-pill font-semibold hover:bg-[#087de0]">Follow on LinkedIn</a>}
        </header>
        <ul key={mailbox} className="inbox-messages" aria-label={mailbox === 'inbox' ? 'Inbox messages' : 'Newsletter messages'} tabIndex={0}>
          {mailbox === 'newsletter' ? (
          <li>
            <Link to="/newsletter" className="inbox-message">
              <span aria-hidden="true" className="inbox-dot bg-[#008bff]" />
              <span className="inbox-message-copy">
                <span className="flex justify-between gap-2"><strong>Newsletter</strong><span className="text-xs text-muted">Pinned</span></span>
                <span className="block text-sm text-muted">A newsletter is in the works.</span>
              </span>
            </Link>
          </li>
          ) : <>
          {posts.map(post => (
            <li key={post.url}>
              <a className="inbox-message" href={post.url}>
                <span aria-hidden="true" className="inbox-dot" />
                <span className="inbox-message-copy">
                  <span className="flex flex-wrap justify-between gap-x-2"><strong>{contact.name}</strong>{post.date && <time className="text-xs text-muted" dateTime={post.date}>{post.date}</time>}</span>
                  <span className="block">{post.title}</span>
                  {post.excerpt && <span className="block text-sm text-muted">{post.excerpt}</span>}
                </span>
              </a>
            </li>
          ))}
          {!posts.length && activity && <li>
            <a className="inbox-message" href={activity}>
              <span aria-hidden="true" className="inbox-dot" />
              <span className="inbox-message-copy">
                <strong>Read my posts on LinkedIn</strong>
                <span className="block text-sm text-muted">Browse my recent activity.</span>
              </span>
            </a>
          </li>}
          </>}
        </ul>
      </div>
    </section>
    <section className="reference-tile freeform-tile">
      <header className="reference-toolbar"><Lights/><span>Experience</span><Link to="/experience" aria-label="Open experience board">⤢</Link></header>
      <div className="dotted-board h-full">
        <ExperienceTimeline compact />
        <Link to="/experience" className="text-link mx-5 mb-5">View all {experience.length} roles</Link>
      </div>
    </section>
    <PhotoBooth />
    <PhotosTile />
    <MusicTile />
    <LocationTile />
    <ContactTile />
    <section className="reference-tile project-feature">
      <Link to="/products" className="project-feature-copy">
        <span className="small-label">PRODUCTS &amp; EXPERIMENTS</span>
        <h2>A place for what’s next.</h2>
        <p>Projects coming soon</p>
      </Link>
      <figure className="project-feature-portrait">
        <img src={steveJobsScanline} width="1680" height="1260" loading="lazy" decoding="async"
          alt="Warm monochrome scanline rendering of Steve Jobs presenting the original iPhone onstage" />
        <figcaption>
          Scanline adaptation of <a href="https://commons.wikimedia.org/wiki/File:Steve_Jobs_presents_iPhone_(cropped).jpg">Blake Patterson’s photo</a>
          {' · '}<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>
        </figcaption>
      </figure>
    </section>
    <BooksTile />
    <SearchTile />
    <TechnologyNewsTile />
  </DashboardGrid></>
}
