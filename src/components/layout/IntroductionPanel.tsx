import { Link } from 'react-router'
import { navigation } from '../../config/navigation'
import { MessageBubble } from '../ui/MessageBubble'

function Avatar({ large = false }: { large?: boolean }) {
  return <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center rounded-full bg-soft font-medium text-ink ${large ? 'size-20 text-2xl' : 'size-9 text-sm'}`}>AS</span>
}

export function IntroductionPanel() {
  return (
    <div className="grid overflow-hidden rounded-[1.25rem] border border-line bg-surface shadow-shell lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="introduction-title" className="flex min-w-0 flex-col">
        <header className="relative flex min-h-22 flex-col items-center justify-center gap-1 border-b border-line px-6 py-3">
          <div aria-hidden="true" className="absolute top-5 left-5 hidden gap-2 sm:flex"><span className="size-3 rounded-full bg-red-400" /><span className="size-3 rounded-full bg-amber-400" /><span className="size-3 rounded-full bg-green-500" /></div>
          <Avatar />
          <h2 id="introduction-title" className="text-center text-sm"><span className="font-semibold">Abhay Singh</span><span className="text-muted"> · Product portfolio</span></h2>
        </header>
        <div className="flex min-h-[32rem] flex-1 flex-col bg-conversation sm:min-h-[36rem]">
          <p className="py-5 text-center text-sm text-muted">iMessage · Preview</p>
          <div className="flex flex-col items-start gap-1.5 px-5 pt-6 sm:px-7">
            <MessageBubble>Introduction coming soon.</MessageBubble>
            <MessageBubble>This is the space for your personal introduction and product management story.</MessageBubble>
            <MessageBubble>Portfolio content will be added here.</MessageBubble>
            <Link to="/case-studies" className="mt-3 block w-full max-w-[28rem] overflow-hidden rounded-2xl border border-line bg-surface hover:bg-soft">
              <span className="block border-b border-line bg-soft/40 px-4 py-7 text-lg font-medium">Case Studies</span>
              <span className="block px-4 py-3 text-sm text-muted">View section · Content coming soon</span>
            </Link>
          </div>
          <div className="mt-auto px-5 pt-12 pb-5">
            <div className="rounded-full border border-line px-4 py-3 text-base text-muted">Introduction coming soon</div>
            <p className="mt-3 text-center text-sm text-muted">Placeholder preview. Messaging is not enabled.</p>
          </div>
        </div>
      </section>
      <aside aria-labelledby="portfolio-sections-title" className="min-w-0 border-t border-line p-5 lg:border-t-0 lg:border-l">
        <div className="pt-2 text-center">
          <Avatar large />
          <h2 className="mt-3 text-lg font-semibold">Abhay Singh</h2>
          <p className="mt-1 text-sm text-muted">Product management portfolio</p>
        </div>
        <div className="mt-6 rounded-xl bg-soft/30 p-4 text-center text-sm text-muted">Personal details coming soon</div>
        <h2 id="portfolio-sections-title" className="mt-7 mb-3 text-sm font-semibold">Links</h2>
        <ul className="overflow-hidden rounded-xl bg-soft/30 divide-y divide-line">
          {navigation.filter(({ path }) => path !== '/').map(({ path, label }) => (
            <li key={path}>
              <Link to={path} className="flex min-h-18 items-center gap-3 p-3 hover:bg-soft">
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-sm text-muted">{label.slice(0,1)}</span>
                <span><span className="block text-sm font-medium">{label}</span><span className="mt-1 block text-sm text-muted">Coming soon</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
