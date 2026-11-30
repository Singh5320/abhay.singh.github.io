import { useState } from 'react'
import { Link } from 'react-router'
import { navigation } from '../../config/navigation'

const apps = [
  { name:'Case Studies', icon:'▣', color:'blue', path:'/case-studies', subtitle:'Problems, decisions, and outcomes' },
  { name:'Products', icon:'◈', color:'purple', path:'/products', subtitle:'Products and experiments' },
  { name:'Writing', icon:'≡', color:'orange', path:'/writing', subtitle:'Articles and reflections' },
  { name:'About', icon:'◎', color:'green', path:'/about', subtitle:'Background and interests' },
]

function Lights() { return <span className="traffic-lights" aria-hidden="true"><i/><i/><i/></span> }

export function HomeDashboard() {
  const [app,setApp]=useState(0)
  const [query,setQuery]=useState('')
  const today=new Date()
  const day=new Intl.DateTimeFormat('en',{weekday:'long',timeZone:'Asia/Kolkata'}).format(today)
  const date=new Intl.DateTimeFormat('en',{day:'numeric',timeZone:'Asia/Kolkata'}).format(today)
  const matches=navigation.filter(item=>item.label.toLowerCase().includes(query.toLowerCase()))
  return <><h1 className="sr-only">Home</h1><div className="reference-grid">
    <section className="reference-tile intro-tile">
      <h2><strong>Abhay Singh</strong><br/><span>Product management portfolio</span></h2>
      <div className="intro-divider"/>
      <p>Welcome to my personal website.</p>
      <p className="text-muted">My introduction and background will be added here.</p>
      <p className="text-muted">Explore the windows below for case studies, products, writing, and experience. Portfolio content is coming soon.</p>
    </section>
    <Link to="/about" className="reference-tile portrait-tile" aria-label="About Abhay Singh"><span className="portrait-initials">AS</span><span className="portrait-label">Portrait coming soon</span><span className="portrait-orb" aria-hidden="true"/></Link>
    <section className="reference-tile calendar-tile"><p className="calendar-day">{day}</p><p className="calendar-date">{date}</p><div className="calendar-items"><div><strong>Contact details</strong><span>Coming soon</span></div><div><strong>Office hours</strong><span>Not configured</span></div></div><p className="tile-footnote">Availability has not been added.</p></section>
    <section className="reference-tile switcher-tile"><div className="switcher-title"><span className={`mini-app ${apps[app].color}`} aria-hidden="true">{apps[app].icon}</span>{apps[app].name}</div><Link to={apps[app].path} className="switcher-card"><strong>{apps[app].subtitle}</strong><span>Open {apps[app].name.toLowerCase()} · Content coming soon</span></Link><div className="switcher-dock" aria-label="Choose a portfolio app">{apps.map((item,i)=><button key={item.name} type="button" aria-label={`Show ${item.name}`} aria-pressed={app===i} onClick={()=>setApp(i)} className={app===i?'dock-choice active':'dock-choice'}><span className={`app-icon ${item.color}`} aria-hidden="true">{item.icon}</span></button>)}</div></section>
    <section className="reference-tile newsletter-tile"><div className="reference-mail-sidebar"><div className="mail-lights"><Lights/></div><span className="small-label">Favourites</span><Link to="/writing" className="selected-row">▤ &nbsp; Inbox</Link><Link to="/case-studies">☆ &nbsp; Case studies</Link><Link to="/products">◇ &nbsp; Products</Link></div><div className="reference-mail-content"><header><div><h2>Inbox</h2><p>Writing &amp; product thinking</p></div><Link to="/writing" className="blue-pill">Open</Link></header><div className="mail-items">{apps.slice(0,3).map(item=><Link key={item.path} to={item.path}><strong>{item.name}</strong><span>{item.subtitle}</span><small>Content coming soon</small></Link>)}</div></div></section>
    <section className="reference-tile freeform-tile"><header className="reference-toolbar"><Lights/><span>▢ &nbsp; ◇ &nbsp; ▧ &nbsp; ✎</span><Link to="/experience" aria-label="Open experience board">⤢</Link></header><div className="dotted-board reference-board"><span className="small-label">PROFESSIONAL JOURNEY</span><Link to="/experience" className="career-note"><span className="mini-app orange" aria-hidden="true">⌘</span><div><strong>Experience</strong><p>Roles and milestones<br/>coming soon</p></div></Link><div className="career-track">Experience timeline</div><div className="career-axis"/><p className="tile-footnote">Career details have not been added.</p></div></section>
    <Link to="/about" className="reference-tile photobooth-tile"><span className="widget-title">▣ &nbsp; Profile</span><span className="photo-icon" aria-hidden="true">▧</span><span className="tile-footnote">View profile</span></Link>
    <section className="reference-tile gallery-tile"><span className="widget-title">Photos</span><div className="photo-stack" aria-hidden="true"><i/><i/><i/></div><span className="tile-footnote">Your photos coming soon</span></section>
    <section className="reference-tile music-tile"><div className="music-banner"><span className="widget-title">● &nbsp; Personal playlists</span><div className="music-heading"><span className="album-placeholder" aria-hidden="true">♫</span><div><span className="small-label">PLAYLIST</span><h2>Music &amp;<br/>inspiration</h2><p>Playlist not connected</p></div></div></div><div className="music-empty"><span className="small-label">TITLE</span><div className="empty-music-row">Your favourite tracks will appear here.</div><p className="tile-footnote">No music service connected.</p></div></section>
    <section className="reference-tile map-tile"><span className="widget-title">◎ &nbsp; Location</span><div className="map-grid" aria-hidden="true"><span>?</span></div><span className="tile-footnote">Location not provided</span></section>
    <Link to="/about" className="reference-tile contact-tile"><span className="contact-avatar" aria-hidden="true">AS</span><h2>Abhay Singh</h2><p>Contact details coming soon</p><span className="contact-chip">About me</span></Link>
    <Link to="/products" className="reference-tile project-feature"><span className="small-label">PRODUCTS &amp; EXPERIMENTS</span><span aria-hidden="true" className="project-art">◈</span><h2>A place for<br/>what’s next.</h2><p>Projects coming soon</p></Link>
    <Link to="/writing" className="reference-tile reading-tile"><span className="widget-title">Reading &amp; writing</span><div className="book-stack" aria-hidden="true"><i/><i/><i/></div><p>Reading list coming soon</p></Link>
    <section className="reference-tile search-tile"><label htmlFor="portfolio-search">Search the portfolio</label><input id="portfolio-search" type="search" placeholder="Find a section…" value={query} onChange={e=>setQuery(e.target.value)}/><div className="search-results" aria-live="polite">{query ? matches.length ? matches.map(item=><Link to={item.path} key={item.path}>{item.label}</Link>) : <p>No sections found.</p> : <span className="tile-footnote">Home, case studies, products, experience, writing, about</span>}</div></section>
  </div></>
}
