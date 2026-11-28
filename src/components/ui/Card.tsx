import type { ComponentPropsWithoutRef } from 'react'

export function Card({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`rounded-panel border border-line bg-surface p-6 sm:p-8 ${className}`} {...props} />
}
