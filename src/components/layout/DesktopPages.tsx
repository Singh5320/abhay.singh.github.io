import { SteveJobsScanline } from '../ui/SteveJobsScanline'
import { useState } from 'react'
import { Link } from 'react-router'
import { AppWindow } from '../ui/AppWindow'
import { ExperienceTimeline } from './ExperienceTimeline'

const sections = [
  { title: 'Case Studies', path: '/case-studies', icon: '▣', color: 'blue', description: 'Problems, decisions, and outcomes' },
  { title: 'Products', path: '/products', icon: '◈', color: 'purple', description: 'Products and experiments' },
  { title: 'Experience', path: '/experience', icon: '⌘', color: 'orange', description: 'Professional journey' },
  { title: 'Writing', path: '/writing', icon: '≡', color: 'yellow', description: 'Ideas and observations' },
  { title: 'About', path: '/about', icon: '◎', color: 'green', description: 'Background and interests' },
] as const

export function DesktopHome() {
  return <>
    <h1 className="sr-only">Home</h1>
    <div className="desktop-grid">
      <AppWindow title="Welcome" className="welcome-window">
        <div className="welcome-copy">
          <span className="small-label">PERSONAL WEBSITE · IN PROGRESS</span>
          <h2>Hi, I’m Abhay<span className="accent-yellow">.</span></h2>
          <p>A space for my product management portfolio.</p>
          <p className="text-muted">Personal introduction, case studies, and project details are coming soon.</p>
          <Link to="/about" className="text-link">About me</Link>
        </div>
      </AppWindow>
      <AppWindow title="Portfolio" className="launcher-window">
        <div className="launcher-preview"><span className="small-label">EXPLORE</span><h2>A little of<br />everything.</h2><p>Choose a section to open.</p></div>
        <nav aria-label="Portfolio applications" className="app-dock">
          {sections.map(item=><Link key={item.path} to={item.path} className="dock-item"><span aria-hidden="true" className={`app-icon ${item.color}`}>{item.icon}</span><span>{item.title}</span></Link>)}
        </nav>
      </AppWindow>
      <AppWindow title="Inbox" toolbar={<Link to="/writing" className="toolbar-link">Open writing</Link>}>
        <div className="mini-mail">
          <div className="mini-sidebar"><span className="small-label">FAVOURITES</span><span className="selected-row">▤ &nbsp; Writing</span><span>◇ &nbsp; Drafts</span></div>
          <div className="mail-items">
            <Link to="/writing"><strong>Writing</strong><span>Articles and reflections</span><small>Content coming soon</small></Link>
            <Link to="/case-studies"><strong>Case Studies</strong><span>Product thinking, in practice</span><small>Content coming soon</small></Link>
            <Link to="/products"><strong>Products</strong><span>Projects and experiments</span><small>Content coming soon</small></Link>
          </div>
        </div>
      </AppWindow>
      <AppWindow title="Experience board" toolbar={<Link to="/experience" className="toolbar-link">Open board</Link>}>
        <div className="mini-board dotted-board"><span className="board-label">PROFESSIONAL JOURNEY</span><div className="board-placeholder"><span className="app-icon orange" aria-hidden="true">⌘</span><div><strong>Experience</strong><p>Roles and milestones coming soon</p></div></div><div className="timeline-line" /><Link to="/experience" className="text-link">View experience</Link></div>
      </AppWindow>
      <AppWindow title="Profile" className="profile-widget"><div className="profile-content"><span className="profile-avatar" aria-hidden="true">AS</span><h2>Abhay Singh</h2><p>Photo and biography coming soon.</p><Link to="/about" className="text-link">Open About</Link></div></AppWindow>
      <AppWindow title="Projects" className="projects-widget"><div className="project-folders">{sections.slice(0,2).map(item=><Link key={item.path} to={item.path}><span className="folder-icon" aria-hidden="true" /><strong>{item.title}</strong><span>Coming soon</span></Link>)}</div></AppWindow>
    </div>
  </>
}

export function ProjectBrowser({kind}: {kind:'Case Studies'|'Products'}) {
  const [view,setView]=useState<'grid'|'list'>('grid')
  const [filter,setFilter]=useState('All')
  const categories=kind==='Products'?['All','Products','Experiments']:['All','Research','Strategy','Outcomes']
  const showScanline = kind === 'Products' && filter !== 'Products'
  return <><h1 className="sr-only">{kind}</h1><AppWindow title={kind} className="full-window" toolbar={<div className="view-switch"><button type="button" aria-label="Grid view" aria-pressed={view==='grid'} onClick={()=>setView('grid')}>▦</button><button type="button" aria-label="List view" aria-pressed={view==='list'} onClick={()=>setView('list')}>☰</button></div>}>
    <div className="browser-layout"><aside className="app-sidebar"><span className="small-label">FAVOURITES</span>{categories.map(category=><button type="button" key={category} aria-pressed={filter===category} className={filter===category?'selected-row':'sidebar-button'} onClick={()=>setFilter(category)}>▱ &nbsp; {category}</button>)}<span className="sidebar-bottom">{showScanline ? "1 item" : "0 items"}</span></aside>
    <div className="browser-content"><div className="browser-path">Portfolio / {kind} / {filter}</div>{showScanline ? (
      <section className={view === 'grid' ? 'mx-auto max-w-3xl p-5 sm:p-8' : 'max-w-lg p-5 sm:p-8'}>
        <h2 className="mb-4 text-xl font-semibold">{filter === 'All' ? kind : filter}</h2>
        <h3 className="mb-3 font-medium">Steve Jobs scanline experiment</h3>
        <SteveJobsScanline />
      </section>
    ) : <div className={`finder-empty ${view}`}><span className="folder-icon" aria-hidden="true" /><div><h2>{filter==='All'?kind:filter}</h2><p>No {kind.toLowerCase()} added yet.</p><span className="text-muted">Content coming soon.</span></div></div>}</div></div>
  </AppWindow></>
}

export function WritingInbox() {
  const [folder,setFolder]=useState('All writing')
  return <><h1 className="sr-only">Writing</h1><AppWindow title="Writing" className="full-window"><div className="notes-layout">
    <aside className="app-sidebar"><span className="small-label">MAILBOXES</span>{['All writing','Articles','Notes'].map(item=><button type="button" key={item} onClick={()=>setFolder(item)} aria-pressed={folder===item} className={folder===item?'selected-row':'sidebar-button'}>▤ &nbsp; {item}</button>)}</aside>
    <div className="notes-list"><h2>{folder}</h2><p className="p-4 text-sm text-muted">No published writing yet.</p></div>
    <article className="note-content writing-empty"><span aria-hidden="true" className="empty-symbol">✉</span><h2>Writing coming soon</h2><p>Articles and notes will appear here when they are ready.</p></article>
  </div></AppWindow></>
}

export function ExperienceBoard() {
  const [zoom,setZoom]=useState(100)
  return <AppWindow title="Experience" className="full-window" toolbar={<div className="zoom-controls"><button type="button" aria-label="Zoom out" disabled={zoom<=75} onClick={()=>setZoom(zoom-25)}>−</button><span>{zoom}%</span><button type="button" aria-label="Zoom in" disabled={zoom>=150} onClick={()=>setZoom(zoom+25)}>+</button></div>}>
    <div className="dotted-board">
      <h1 className="px-6 pt-6 text-3xl font-semibold tracking-tight">Experience</h1>
      <ExperienceTimeline zoom={zoom} />
    </div>
  </AppWindow>
}
