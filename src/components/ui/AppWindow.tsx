import type { ReactNode } from 'react'

export function AppWindow({ title, children, className = '', toolbar }: { title: string; children: ReactNode; className?: string; toolbar?: ReactNode }) {
  return <section className={`app-window ${className}`}>
    <header className="window-bar">
      <span className="traffic-lights" aria-hidden="true"><i /><i /><i /></span>
      <span className="window-title">{title}</span>
      <span className="window-tools">{toolbar}</span>
    </header>
    {children}
  </section>
}
