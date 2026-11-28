import { Card } from './Card'

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <h2 className="text-xl font-medium">{title}</h2>
      <p className="mt-3 max-w-reading leading-relaxed text-muted">{description}</p>
    </Card>
  )
}
