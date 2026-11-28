import { PageHeader } from '../components/ui/PageHeader'
import { IntroductionPanel } from '../components/layout/IntroductionPanel'

export function HomePage() {
  return (
    <>
      <PageHeader title="Home" description="A product management portfolio, in progress." />
      <IntroductionPanel />
    </>
  )
}
