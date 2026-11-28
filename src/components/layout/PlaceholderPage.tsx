import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'

export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <EmptyState title="Coming soon" description="Content has not been added yet." />
    </>
  )
}
