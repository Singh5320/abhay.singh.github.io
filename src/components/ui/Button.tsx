import type { ComponentPropsWithoutRef } from 'react'
import { Link, type LinkProps } from 'react-router'

type Variant = 'primary' | 'secondary'

function buttonStyles(variant: Variant, className: string) {
  const variants = {
    primary: 'border-ink bg-ink text-surface hover:bg-muted',
    secondary: 'border-line bg-surface text-ink hover:bg-soft',
  }
  return `inline-flex min-h-11 items-center justify-center rounded-control border px-4 py-2 text-base font-medium transition-colors ${variants[variant]} ${className}`
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ComponentPropsWithoutRef<'button'> & { variant?: Variant }) {
  return <button type={type} className={`${buttonStyles(variant, className)} disabled:cursor-not-allowed disabled:opacity-50`} {...props} />
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: LinkProps & { variant?: Variant }) {
  return <Link className={buttonStyles(variant, className)} {...props} />
}
