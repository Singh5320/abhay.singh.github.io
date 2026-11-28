import { Badge } from './Badge'

interface PageHeaderProps {
  title: string
  description: string
  placeholder?: boolean
}

export function PageHeader({ title, description, placeholder = true }: PageHeaderProps) {
  return (
    <header className="mb-10 max-w-reading sm:mb-12">
      {placeholder && <Badge className="mb-5">Placeholder</Badge>}
      <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>
    </header>
  )
}
