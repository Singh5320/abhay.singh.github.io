import { Link } from 'react-router'
import { navigation } from '../../config/navigation'
import { Badge } from '../ui/Badge'
import { MessageBubble } from '../ui/MessageBubble'

export function IntroductionPanel() {
  return (
    <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] md:gap-16">
      <section aria-labelledby="introduction-title" className="phone-shell mx-auto w-full max-w-100">
        <div className="phone-screen">
          <div aria-hidden="true" className="flex h-14 items-center justify-between px-7 text-sm font-semibold">
            <span>9:41</span><span className="phone-island" /><span>••• ▰</span>
          </div>
          <header className="border-b border-line bg-soft/70 px-5 pb-4 text-center">
            <div aria-hidden="true" className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-neutral-300 text-lg font-medium text-neutral-700">AS</div>
            <h2 id="introduction-title" className="text-sm font-semibold">Abhay Singh</h2>
            <p className="mt-1 text-sm text-muted">Product management portfolio</p>
          </header>
          <div className="flex min-h-88 flex-col items-start gap-3 px-4 py-6 sm:px-5">
            <p className="mb-4 self-center text-sm text-muted">Introduction · Preview</p>
            <MessageBubble>Personal introduction coming soon.</MessageBubble>
            <MessageBubble>This space is reserved for a short introduction and portfolio overview.</MessageBubble>
            <p className="mt-1 text-sm text-muted">Placeholder content</p>
            <Link to="/case-studies" className="mt-6 max-w-full self-end rounded-3xl rounded-br-lg bg-message px-5 py-3 text-base font-medium text-white hover:bg-message-hover">Explore case studies</Link>
          </div>
          <div className="px-4 pb-3 pt-6">
            <div className="rounded-full border border-line px-4 py-3 text-sm text-muted">Introduction preview · No chat input</div>
          </div>
          <div aria-hidden="true" className="mx-auto mb-2 mt-3 h-1.5 w-28 rounded-full bg-ink" />
        </div>
      </section>
      <aside aria-labelledby="portfolio-sections-title" className="min-w-0 px-2 py-4">
        <Badge>Portfolio in progress</Badge>
        <h2 id="portfolio-sections-title" className="mt-6 text-3xl font-semibold tracking-tight">Explore the portfolio</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">Case studies, products, experience, and writing. Content will be added one section at a time.</p>
        <ul className="mt-8 divide-y divide-line">
          {navigation.filter(({ path }) => path !== '/').map(({ path, label }) => (
            <li key={path}>
              <Link to={path} className="group -mx-3 flex min-h-16 flex-wrap items-center justify-between gap-2 rounded-control px-3 py-4 hover:bg-surface">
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
