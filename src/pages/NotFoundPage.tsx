import { PageHeader } from '../components/ui/PageHeader'
import { ButtonLink } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page not found" description="This page does not exist." placeholder={false} />
      <ButtonLink to="/">Return home</ButtonLink>
    </>
  )
}
