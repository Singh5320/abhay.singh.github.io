import { Link } from 'react-router'
import { PageHeader } from '../components/ui/PageHeader'
import { EmptyState } from '../components/ui/EmptyState'
import { navigation } from '../config/navigation'

export function HomePage() {
  return (
    <>
      <PageHeader title="Home" description="A product management portfolio, in progress." />
      <EmptyState title="Introduction coming soon" description="Personal introduction and portfolio content will be added here." />
      <section aria-labelledby="explore-title" className="mt-12">
        <h2 id="explore-title" className="mb-5 text-xl font-medium">Explore the portfolio</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {navigation.filter(({ path }) => path !== '/').map(({ path, label }) => (
            <li key={path}>
              <Link to={path} className="flex min-h-20 flex-wrap items-center justify-between gap-3 rounded-panel border border-line bg-surface p-5 hover:bg-soft">
                <span className="font-medium">{label}</span>
                <span className="text-sm text-muted">Coming soon</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
