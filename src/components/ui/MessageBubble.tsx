import type { ReactNode } from 'react'

/** Static presentation only; this is not an interactive chat widget. */
export function MessageBubble({ children }: { children: ReactNode }) {
  return (
    <div className="w-fit max-w-[28rem] rounded-2xl bg-soft px-4 py-2 text-base leading-snug text-ink">
      {children}
    </div>
  )
}
