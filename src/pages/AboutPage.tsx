import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { AppWindow } from '../components/ui/AppWindow'
import portrait from '../assets/abhay-portrait.png'

const skills = [
  'Product management', 'Product strategy', 'Idea validation', 'No-code',
  'Building with AI', 'Consulting', 'Content & SEO', 'Rebuilding this website (again)',
]

const notes = [
  {
    id: 'about-me', title: 'A little about me.', preview: 'Product, business, and the curiosity that connects them.',
    body: <>
      <p><strong>Hey, I’m Abhay Singh. A <span className="about-keyword">future product builder</span>, <span className="about-keyword">engineering student</span>, and naturally curious human based out of <span className="about-keyword">dil waalo ki dilli</span> (Delhi).</strong></p>
      <p>Engineered to build. Curious about business. Happiest when an idea becomes something real.</p>
      <p>I study engineering, but my curiosity rarely stays within the syllabus. I’m equally interested in why people buy things, how businesses grow, why products fail, and what makes an idea worth building in the first place.</p>
      <p>That curiosity has taken me into <span className="about-keyword">product strategy, growth, founder’s office</span>, partnerships, and event production. Different worlds, but usually the same obsession: <strong>figuring out what could work better.</strong></p>
      <p>I’ve explored products across healthcare, skincare, and education. From understanding <span className="about-keyword">customer behaviour</span> and managing <span className="about-keyword">product lifecycles</span> to researching markets and figuring out where users get stuck, I enjoy connecting the dots between what people want and what businesses need.</p>
      <p>My approach? Ask better questions, challenge assumptions, and build something that actually makes sense.</p>
    </>,
  },
  {
    id: 'beyond-product', title: 'Beyond product.', preview: 'Sponsorships, partnerships, and building student events.',
    body: <>
      <p>Some of my biggest lessons came from places that had nothing to do with a traditional product role.</p>
      <p>I’ve led sponsorship teams, negotiated <span className="about-keyword">brand partnerships</span>, and helped bring large student events to life. Turns out, getting people to believe in an idea is just as important as having one.</p>
      <p>I also started an <span className="about-keyword">event production and brand management</span> venture because experiencing college life wasn't enough. I wanted to create a part of it.</p>
    </>,
  },
  {
    id: 'engineering', title: 'The engineer in me never really left.', preview: 'A <span className="about-keyword">payload drone</span>, hands-on engineering, and community work.',
    body: <>
      <p>I've worked on a payload drone, figuring out electronics, power distribution, and motor control with my team. There’s something satisfying about building things that have to work outside a presentation deck.</p>
      <p>I've also contributed to <span className="about-keyword">community education</span> initiatives, coordinated volunteers, and worked on outreach programs.</p>
    </>,
  },
  {
    id: 'always-building', title: 'Still figuring things out. Always building.', preview: 'What I’m exploring and what I’d like to build next.',
    body: <>
      <p>Right now, I’m exploring the intersection of product, business, technology, and <span className="about-keyword">human behaviour</span>.</p>
      <div>
        <p className="mb-3">Right now I’m into:</p>
        <ul className="flex flex-wrap gap-2" aria-label="Current interests">
          <li className="rounded-control bg-[#243b55] px-3 py-1.5 text-sm font-medium text-[#d8ebff]">product strategy &amp; positioning</li>
          <li className="rounded-control bg-[#513754] px-3 py-1.5 text-sm font-medium text-[#f8e0fa]">customer research &amp; idea validation</li>
          <li className="rounded-control bg-[#294a36] px-3 py-1.5 text-sm font-medium text-[#d9f8df]">market research &amp; competitive analysis</li>
          <li className="rounded-control bg-[#56461d] px-3 py-1.5 text-sm font-medium text-[#ffedb9]">growth &amp; partnerships</li>
        </ul>
      </div>
      <p>I don’t have everything figured out, and that’s part of the fun. I like working with curious people, taking on unfamiliar problems, and turning random ideas into something tangible.</p>
    </>,
  },
  {
    id: 'skills', title: 'Skills', preview: 'Product, design, and building for the web.',
    body: <ul className="grid gap-4 sm:grid-cols-2">
      {skills.map(skill => <li key={skill} className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--notes-selected)] font-semibold text-[var(--notes-selected-ink)]">✓</span>
        <span>{skill}</span>
      </li>)}
    </ul>,
  },
]

export function AboutPage() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const selected = notes.find(note => `#${note.id}` === hash) ?? notes[0]

  useEffect(() => {
    if (!hash) return
    const frame = requestAnimationFrame(() => {
      const section = document.getElementById(selected.id)
      section?.scrollIntoView?.({ block: 'start', behavior: 'instant' })
      section?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, selected.id])

  return <AppWindow title="Notes" className="full-window about-window">
    <div className="about-notebook">
      <aside className="about-notebook-rail" aria-label="Notebooks">
        <p className="small-label mb-3">Notebook</p>
        <p className="selected-row note-selected">About Abhay</p>
      </aside>
      <nav className="about-notebook-list" aria-label="About notes">
        <div className="about-list-heading"><h2>About Abhay</h2><span>{notes.length} notes</span></div>
        {notes.map(note => <Link key={note.id} to={{ pathname: '/about', hash: note.id }} aria-current={selected.id === note.id ? 'location' : undefined} className={`note-row ${selected.id === note.id ? 'active' : ''}`}>
          <strong>{note.title}</strong><span>{note.preview}</span>
        </Link>)}
      </nav>
      <div className="about-notebook-picker">
        <label htmlFor="about-note-picker" className="mb-2 block text-sm font-semibold">Browse notes</label>
        <select id="about-note-picker" value={selected.id} onChange={event => navigate({ pathname: '/about', hash: event.target.value })} className="min-h-11 w-full rounded-control border border-line bg-surface px-3 text-sm">
          {notes.map(note => <option key={note.id} value={note.id}>{note.title}</option>)}
        </select>
      </div>
      <article className="about-notebook-reader" aria-label="About Abhay Singh">
        {notes.map((note, index) => <section key={note.id} id={note.id} tabIndex={-1} className="about-notebook-entry">
          {index === 0 ? <div className="mb-6 flex flex-wrap items-center gap-4">
            <img src={portrait} alt="Abhay Singh" width="80" height="80" className="size-20 rounded-2xl object-cover" />
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{note.title}</h1>
          </div> : <h2 className="mb-4 text-2xl font-semibold tracking-tight">{note.title}</h2>}
          <div className="space-y-4 leading-relaxed">{note.body}</div>
        </section>)}
        <p className="border-t border-line pt-6 font-semibold">Got an interesting problem, an ambitious idea, or something cool to build? <a className="text-link" href="https://www.linkedin.com/in/abhay-singh-b48317224/">Let’s talk.</a></p>
      </article>
    </div>
  </AppWindow>
}
