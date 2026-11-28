import type { ReactNode } from 'react'

/** Static presentation only; this is not an interactive chat widget. */
export function MessageBubble({ children }: { children: ReactNode }) {
  return (
    <div className="w-fit max-w-reading rounded-3xl rounded-bl-lg bg-soft px-5 py-4 text-base leading-relaxed text-ink">
      {children}
    </div>
  )
}
