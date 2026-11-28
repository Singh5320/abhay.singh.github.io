import type { ComponentPropsWithoutRef } from 'react'

export function Badge({ className = '', ...props }: ComponentPropsWithoutRef<'span'>) {
  return <span className={`inline-flex rounded-full border border-line px-3 py-1 text-sm text-muted ${className}`} {...props} />
}
