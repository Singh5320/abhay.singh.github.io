import { Link } from 'react-router'
import { AppWindow } from '../components/ui/AppWindow'
import { IntroductionPanel } from '../components/layout/IntroductionPanel'
import { navigation } from '../config/navigation'

export function ProjectsPage() {
  const sections = navigation.filter(({ path }) => ['/case-studies', '/products', '/experience'].includes(path))
  return <AppWindow title="Projects">
    <h1 className="sr-only">Projects</h1>
    <ul className="project-folders">
      {sections.map(({ path, label }) => <li key={path}>
        <Link to={path} className="rounded-control p-4 hover:bg-soft">
          <span className="folder-icon" aria-hidden="true" />
          <strong>{label}</strong>
        </Link>
      </li>)}
    </ul>
  </AppWindow>
}

export function NewsletterPage() {
  return <>
    <h1 className="sr-only">Newsletter</h1>
    <IntroductionPanel />
  </>
}
