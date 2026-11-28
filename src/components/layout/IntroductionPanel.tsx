import { Link } from 'react-router'
import { navigation } from '../../config/navigation'
import { Badge } from '../ui/Badge'
import { MessageBubble } from '../ui/MessageBubble'

export function IntroductionPanel() {
  return (
    <div className="grid overflow-hidden rounded-shell border border-line lg:grid-cols-[minmax(0,1fr)_17rem]">
      <section aria-labelledby="introduction-title" className="flex min-w-0 flex-col">
        <header className="border-b border-line px-5 py-5 sm:px-7">
          <h2 id="introduction-title" className="text-lg font-semibold">Introduction</h2>
          <p className="mt-1 text-sm text-muted">Content coming soon</p>
        </header>
        <div className="flex flex-1 flex-col items-start gap-3 px-5 py-8 sm:px-7 lg:min-h-80">
          <Badge className="mb-3 self-center">Placeholder content</Badge>
          <MessageBubble>Personal introduction will appear here.</MessageBubble>
          <MessageBubble>A short overview of the portfolio will follow.</MessageBubble>
        </div>
        <p className="px-5 pb-6 text-sm leading-relaxed text-muted sm:px-7">Introduction coming soon.</p>
      </section>
      <aside aria-labelledby="portfolio-sections-title" className="min-w-0 border-t border-line bg-soft/40 p-5 sm:p-7 lg:border-t-0 lg:border-l">
        <h2 id="portfolio-sections-title" className="text-lg font-semibold">Explore the portfolio</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">Each section is awaiting content.</p>
        <ul className="mt-6 divide-y divide-line">
          {navigation.filter(({ path }) => path !== '/').map(({ path, label }) => (
            <li key={path}>
              <Link to={path} className="group -mx-2 flex min-h-16 flex-col justify-center gap-1 rounded-control px-2 py-3 hover:bg-surface">
                <span className="font-medium group-hover:underline group-hover:underline-offset-4">{label}</span>
                <span className="text-sm text-muted">Coming soon</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
